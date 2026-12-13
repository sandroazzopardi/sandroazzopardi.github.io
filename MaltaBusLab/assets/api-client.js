'use strict';
window.BusAPI={
 async call(action,data={}){
  const base=(window.MALTA_BUS_API_BASE||'').replace(/\/$/,'');
  if(!base)throw Error('The route service is not connected yet. Please try again later.');
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),15000);
  try{const response=await fetch(base+'/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...data}),signal:controller.signal,credentials:'omit'});let result;try{result=await response.json()}catch{throw Error('The route service returned an invalid response.');}if(!response.ok)throw Error(result.error||'The route service could not complete this request.');return result;}
  catch(error){if(error.name==='AbortError')throw Error('The route service took too long. Please try again.');if(error instanceof TypeError)throw Error('Unable to reach the route service. Check your internet connection and try again.');throw error;}
  finally{clearTimeout(timeout);}
 },
 stops(items){return items.map(({id,name,locality,lat,lng})=>({id,name,locality,lat,lng}));},
 mobile:/Android|iPhone|iPad|iPod/i.test(navigator.userAgent),
 async busy(container,work){
  if(container.inert)return;container.inert=true;container.setAttribute('aria-busy','true');
  const status=document.getElementById('apiStatus');if(status){status.textContent='Updating route…';status.hidden=false;}
  try{const result=await work();if(status)status.hidden=true;return result;}
  catch(error){if(status){status.textContent=error.message+' ';const retry=document.createElement('button');retry.type='button';retry.textContent='Retry';retry.onclick=()=>this.busy(container,work);status.append(retry);status.hidden=false;}return null;}
  finally{container.inert=false;container.removeAttribute('aria-busy');if(this.nextFocus){const target=this.nextFocus;this.nextFocus=null;target.focus({preventScroll:true});}}
 }
};
