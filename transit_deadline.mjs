// Bound optional enrichment, including providers that ignore AbortSignal.
// Never start new work after cancellation; real adapters receive the signal too.
export async function beforeTransitAbort(work,signal,fallback,onError=fallback){
 if(signal.aborted)return fallback;
 let cancel;
 const stopped=new Promise(resolve=>{
  cancel=()=>resolve(fallback);signal.addEventListener('abort',cancel,{once:true});
 });
 try{return await Promise.race([
  Promise.resolve().then(()=>signal.aborted?fallback:work()),stopped
 ]);}catch{return onError;}
 finally{signal.removeEventListener('abort',cancel);}
}

// Workers at the pinned compatibility date do not necessarily implement the
// newer AbortSignal.any static method. Keep cancellation and timeout portable.
export function transportRequestSignal(parent,ms){
 return transportRequestSignals(parent,AbortSignal.timeout(ms));
}
export function transportRequestSignals(parent,timeout){
 if(!parent)return timeout;
 if(timeout.aborted)return timeout;
 const controller=new AbortController();
 const cleanup=()=>{parent.removeEventListener('abort',cancel);timeout.removeEventListener('abort',expire);};
 const cancel=()=>{cleanup();controller.abort(parent.reason);};
 const expire=()=>{cleanup();controller.abort(timeout.reason);};
 if(parent.aborted)cancel();
 else{parent.addEventListener('abort',cancel,{once:true});timeout.addEventListener('abort',expire,{once:true});}
 return controller.signal;
}
