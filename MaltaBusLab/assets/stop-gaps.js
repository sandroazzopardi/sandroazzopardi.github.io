'use strict';
window.stopGapSummary=function(stops){
 const located=s=>Number.isFinite(s?.lat)&&Number.isFinite(s?.lng);
 let max=null,missing=0;
 for(let i=1;i<stops.length;i++){
  const a=stops[i-1],b=stops[i];
  if(!located(a)||!located(b)){missing++;continue;}
  const rad=Math.PI/180,dlat=(b.lat-a.lat)*rad,dlng=(b.lng-a.lng)*rad;
  const h=Math.sin(dlat/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin(dlng/2)**2;
  const meters=6371008.8*2*Math.asin(Math.sqrt(Math.min(1,h)));
  if(!max||meters>max.meters)max={meters,from:a,to:b};
 }
 return {max,missing,pairs:Math.max(0,stops.length-1)};
};
window.renderStopGap=function(id,stops,label){
 const target=document.getElementById(id);if(!target)return;
 const {max,missing,pairs}=window.stopGapSummary(stops);target.replaceChildren();
 const strong=document.createElement('strong');
 strong.textContent=label+': '+(!pairs?'select at least two stops':!max?'unavailable':(max.meters<1000?Math.round(max.meters)+' m':(max.meters/1000).toFixed(2)+' km'))+(missing&&max?' (known gaps only)':'');target.append(strong);
 if(max){const names=document.createElement('span');names.textContent=max.from.name+' · '+max.from.id+' → '+max.to.name+' · '+max.to.id;target.append(names);}
 if(missing){const note=document.createElement('small');note.textContent=missing+' consecutive gap'+(missing===1?' cannot':'s cannot')+' be measured because stop coordinates are missing. The full maximum is unconfirmed.';target.append(note);}
};
