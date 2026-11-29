/*
 * Direct-surface Android entrance: deliberately NOT used by regular chat,
 * voice interactions, or exit confirmations.
 * The 3D avatar HTML now runs as the top WebView document, not in an iframe.
 * This allows its WebGL alpha pixels to compose directly over Android wallpaper.
 */
(() => {
 'use strict';
 if(window.__pocketNativeEntranceLoaded)return;
 window.__pocketNativeEntranceLoaded=true;
 const doc=document;
 const root=doc.documentElement;
 const body=doc.body;
 if(!body)return;
 root.style.setProperty('background','transparent','important');
 root.style.setProperty('background-color','transparent','important');
 body.style.setProperty('background','transparent','important');
 body.style.setProperty('background-color','transparent','important');
 body.style.setProperty('margin','0','important');
 body.style.setProperty('overflow','hidden','important');
 const style=doc.createElement('style');style.id='pocket-native-enter-alpha';
 style.textContent=[
  'html,body{background:transparent!important;background-color:transparent!important;background-image:none!important;}',
  'html::before,html::after,body::before,body::after{background:transparent!important;background-image:none!important;}',
  'body > div:not(#pocket-native-mist){background-color:transparent!important;background-image:none!important;}',
  // The 3D renderer starts hidden at the CSS level so it can never flash for
  // the fraction of a second before the first configureRenderer() call —
  // that flash read as a first short avatar appearance. The reveal sets an
  // inline opacity 1 !important, which overrides this rule exactly once.
  'canvas:not(#pocket-native-mist){opacity:0!important;}',
  '#pocket-native-mist{position:fixed!important;inset:0!important;width:100%!important;height:100%!important;background:transparent!important;pointer-events:none!important;z-index:2147483000!important;}'
 ].join('');
 (doc.head||root).append(style);
 const mist=doc.createElement('canvas');
 mist.id='pocket-native-mist';mist.setAttribute('aria-hidden','true');
 body.appendChild(mist);
 const ctx=mist.getContext('2d',{alpha:true});
 const startedAt=performance.now();
 // Soft vapor mist (ceață/fum), ported from public/avatar-v4.html: pre-rendered
 // irregular fog stamps with grain and soft falloff. No bright radial-gradient
 // cores, no small bubbles — only large low-alpha drifting vapor sprites.
 let seed=5139;
 const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
 const mistNormal=()=>(rand()+rand()+rand()-1.5)/1.5;
 function makeVaporStamp(stampSeed){
  const n=56,c=doc.createElement('canvas');c.width=c.height=n;
  const sctx=c.getContext('2d',{alpha:true}),img=sctx.createImageData(n,n),data=img.data;
  const seedFactor=stampSeed*1.37;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const nx=(x+.5-n/2)/(n*.5),ny=(y+.5-n/2)/(n*.5);
   const angle=Math.atan2(ny,nx),r=Math.hypot(nx,ny);
   const deformed=r*(1+.13*Math.sin(5*angle+seedFactor)+.095*Math.sin(8*angle-seedFactor));
   const cutoff=Math.max(0,1-deformed),falloff=Math.pow(cutoff,1.35)*Math.exp(-deformed*deformed*1.25);
   const grain=.69+.17*Math.sin(x*.48+y*.25+seedFactor)+.14*Math.cos(x*.27-y*.39+2*seedFactor)
    +.09*Math.sin(x*.88-y*.67+seedFactor*2.1);
   const i=(y*n+x)*4;
   data[i]=stampSeed%2?38:29;data[i+1]=stampSeed%2?179:153;data[i+2]=stampSeed%2?244:224;
   data[i+3]=Math.round(234*Math.max(0,grain)*falloff);
  }
  sctx.putImageData(img,0,0);return c;
 }
 const vaporStamps=[makeVaporStamp(1),makeVaporStamp(2),makeVaporStamp(3),makeVaporStamp(4)];
 const particles=[];
 {
  // The vapor halo must COVER the avatar before it dissolves: a symmetric
  // vertical band around the face center (head top to chin) and a horizontal
  // span about as wide as the avatar itself. The 2026-11-29 build clustered
  // all offsets BELOW the center (y .12…+.45) and scaled them by the screen
  // HEIGHT, so on portrait phones the fog landed at the neck and drifted down
  // as a narrow streak instead of enveloping the head.
  const clusters=[];
  for(let c=0;c<16;c++){
   const x=Math.max(-.44,Math.min(.44,mistNormal()*.30));
   clusters.push({x,y:-.04+mistNormal()*.14+.05*Math.abs(x),sx:.09+.06*rand(),sy:.055+.04*rand()});
  }
  for(let i=0;i<240;i++){
   const cluster=clusters[Math.floor(rand()*clusters.length)];
   let ox=cluster.x+mistNormal()*cluster.sx;
   let oy=cluster.y+mistNormal()*cluster.sy;
   if(i%7===0){ox=(rand()<.5?-1:1)*(.26+.24*rand());oy=(rand()-.5)*.30;}
   ox=Math.max(-.53,Math.min(.53,ox));
   const dispersion=Math.max(0,1-Math.pow(Math.abs(ox)/.62,1.7));
   const s=rand();
   particles.push({ox,oy,r:s<.11?(.8+rand()*2):s<.64?(4+rand()*9):(13+rand()*15),
    a:(.22+.26*rand())*dispersion,speed:.28+.83*rand(),phase:rand()*6.28,
    cycle:rand(),drift:.5+rand()*.8,stamp:(i+Math.floor(rand()*4))%4});
  }
 }
 let ratio=1,width=0,height=0,ready=false,readyAt=0,finished=false,surface=null;
 function resize(){
  ratio=Math.min(window.devicePixelRatio||1,2);
  width=window.innerWidth;height=window.innerHeight;
  mist.width=Math.max(1,Math.round(width*ratio));
  mist.height=Math.max(1,Math.round(height*ratio));
  if(ctx)ctx.setTransform(ratio,0,0,ratio,0,0);
 }
 resize();window.addEventListener('resize',resize);
 const styles=["background","background-color","background-image"];
 function transparentParentChain(canvas){
  let el=canvas;
  while(el && el.nodeType===1){
   for(const key of styles){
    el.style.setProperty(key,key==='background-image'?'none':'transparent','important');
   }
   el=el.parentElement;
  }
 }
 function findRenderer(){
  return [...doc.querySelectorAll('canvas')].filter(c=>c!==mist)
   .sort((a,b)=>(b.width*b.height)-(a.width*a.height))[0]||null;
 }
 function configureRenderer(){
  const candidate=findRenderer();
  if(!candidate)return false;
  if(surface!==candidate){
   surface=candidate;
   transparentParentChain(surface);
   // The opaque iframe was the rectangular compositor layer. Hide this
   // direct WebGL surface until the mist has begun and the model is ready.
   surface.style.setProperty('opacity','0','important');
   surface.style.setProperty('filter','blur(15px) brightness(.7)','important');
   surface.style.setProperty('transform','translateY(20px) scale(.94)','important');
   surface.style.setProperty('transition','opacity 1.75s ease,filter 1.9s ease,transform 2s ease','important');
   surface.style.setProperty('will-change','opacity,filter,transform','important');
   surface.style.setProperty('transform-origin','center center','important');
   surface.style.setProperty('background','transparent','important');
  }
  return true;
 }
 function message(kind){try{window.PocketAvatarLaunch?.postMessage?.(kind)}catch(_){}}
 function animation(now){
  if(finished||!ctx)return;
  ctx.clearRect(0,0,width,height);
  const t=ready?Math.max(0,(now-readyAt)/1000):0;
  const spread=ready?Math.min(1,t/1.6):.05;
  // Sequenced entrance: the mist alone fills the area first, the avatar
  // materializes FROM inside the mist after ~0.9s, then the vapor dissipates.
  const cloud=ready?(t<1.1?1:Math.max(0,1-(t-1.1)/2.4)):.9;
  // Move the mist ring onto the avatar's HEAD: ~44% of the screen height
  // matches the face center on portrait phones (measured 2026-11-29).
  const cx=width*.5,cy=height*.44;
  const scale=width/375;
  const ringScale=1.0+.55*spread;
  for(const p of particles){
   const life=(t*p.speed*.33+p.cycle)%1;
   const fadeLife=.40+.60*Math.sin(Math.PI*life);
   const density=Math.max(0,1-Math.abs(p.ox)/.62);
   const x=cx+p.ox*width*ringScale+Math.sin(t*p.drift+p.phase)*width*.008;
   const y=cy+p.oy*height*ringScale-life*.034*height+Math.cos(t*.65+p.phase)*height*.004;
   const radius=p.r*(.82+life*.48)*scale*(1+spread*.35);
   if(radius<.35)continue;
   ctx.globalAlpha=Math.min(.72,p.a*density*fadeLife*cloud);
   ctx.drawImage(vaporStamps[p.stamp],x-radius,y-radius,radius*2,radius*2);
  }
  ctx.globalAlpha=1;
  requestAnimationFrame(animation);
 }
 requestAnimationFrame(animation);
 function begin(){
  if(ready||!configureRenderer()||!window.PocketAvatarAPI)return false;
  ready=true;readyAt=performance.now();
  try{window.PocketAvatarAPI.setVisible(true)}catch(_){}
  // The renderer stays hidden while the mist plays alone; it then fades in
  // from inside the vapor (blur + rise) while the mist dissipates.
  // Reveal exactly once: stacked timeouts or a re-run of begin() must never
  // replay the fade (the user saw the avatar appear twice during launch).
  if(revealed||revealPending)return;
  revealPending=setTimeout(()=>{
   revealPending=null;
   if(finished)return;
   requestAnimationFrame(()=>{
    requestAnimationFrame(()=>{
     if(surface&&!revealed){
      revealed=true;
      surface.style.setProperty('opacity','1','important');
      surface.style.setProperty('filter','blur(0) brightness(1)','important');
      surface.style.setProperty('transform','translateY(0) scale(1)','important');
     }
    });
   });
  },900);
  message('ready');
  return true;
 }
 // Top-level 3D document, so no nested iframe compositor or square backdrop.
 let attempts=0;
 const poll=setInterval(()=>{
  if(finished||begin()||++attempts>65)clearInterval(poll);
 },100);
 let spokenSequence=0;
 let revealPending=null,revealed=false;
 let lipLimitTimer=null;
 window.pocketLaunchSpeak=(speaking,text)=>{
  if(finished)return;
  clearTimeout(lipLimitTimer);lipLimitTimer=null;
  const version=++spokenSequence;
  try{
   if(speaking){
    window.PocketAvatarAPI?.setVisible?.(true);
    window.PocketAvatarAPI?.start?.(text||'Salut!');
    // A one-word greeting must not generate a second pair of mouth
    // movements while Android is still finalising its TTS callbacks.
    // This is launch-only; normal conversation speech is unaffected.
    const words=String(text||'Salut!').trim().split(/\s+/);
    if(words.length===1){
     const cap=Math.min(720,Math.max(530,words[0].length*85));
     lipLimitTimer=setTimeout(()=>{
      if(finished||version!==spokenSequence)return;
      try{window.PocketAvatarAPI?.stop?.()}catch(_){}
     },cap);
    }
   }else window.PocketAvatarAPI?.stop?.();
  }catch(_){}
 };
 // This event is sent only when the FINAL TTS sentence has completed.
 // Let the closed-mouth morph settle, then freeze the lip animation so
 // late audio/boundary callbacks cannot restart articulation.
 // The model must stay VISIBLE here: hiding it while the launch activity is
 // still on screen read as a second entrance/glitch (off then on again).
 window.pocketLaunchEndGreeting=()=>{
  clearTimeout(lipLimitTimer);lipLimitTimer=null;
  const version=++spokenSequence;
  try{window.PocketAvatarAPI?.stop?.()}catch(_){}
  setTimeout(()=>{
   if(version!==spokenSequence||finished)return;
   try{window.PocketAvatarAPI?.stop?.()}catch(_){}
  },240);
 };
 window.pocketLaunchBoundary=(charIndex)=>{
  try{window.PocketAvatarAPI?.boundary?.(charIndex)}catch(_){}
 };
 window.pocketLaunchFinish=()=>{
  finished=true;spokenSequence++;clearTimeout(lipLimitTimer);lipLimitTimer=null;clearInterval(poll);
  try{window.PocketAvatarAPI?.stop?.();window.PocketAvatarAPI?.setVisible?.(false)}catch(_){}
  if(revealPending){clearTimeout(revealPending);revealPending=null}
  if(surface){surface.style.setProperty('opacity','0','important')}
  mist.style.opacity='0';
 };
})();