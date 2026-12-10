// Navigation fixtures must distinguish automatic UI translation from routing.
// These share /api/chat; translations are explicitly offline, never sent to AI.
export async function mockOfflineUiTranslation(page){
 await page.route('**/api/chat',async route=>{
  const request=route.request();let body;
  if(request.method()==='POST')try{body=request.postDataJSON()}catch{}
  if(body?.module==='assistant'&&body.education_translate===true){
   return route.fulfill({status:503,contentType:'application/json',body:JSON.stringify({status:'error',error:'UI translation offline in navigation fixture'})});
  }
  return route.fallback();
 });
}
