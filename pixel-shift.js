/* Small, infrequent shifts avoid moving controls or rebuilding the clock/calendar. */
(function(){
 'use strict';
 var setting=document.getElementById('pixel-shift'),screen=document.querySelector('main');
 var enabled=true,timer=null,index=0;
 // Include intermediate positions on every edge; a full cycle takes 18 minutes.
 var positions=[[0,0],[2,0],[4,0],[4,2],[4,4],[2,4],[0,4],[-2,4],[-4,4],[-4,2],[-4,0],[-4,-2],[-4,-4],[-2,-4],[0,-4],[2,-4],[4,-4],[4,-2]];
 try{enabled=localStorage.getItem('pixelShift')!=='false'}catch(e){}
 setting.checked=enabled;
 function move(){var point=positions[index];screen.style.transform='translate('+point[0]+'px,'+point[1]+'px)';index=(index+1)%positions.length}
 function schedule(){
  if(timer!==null){clearInterval(timer);timer=null}
  if(enabled&&document.visibilityState==='visible')timer=setInterval(move,60000);
 }
 setting.addEventListener('change',function(){
  enabled=setting.checked;
  try{localStorage.setItem('pixelShift',String(enabled))}catch(e){}
  if(!enabled){screen.style.transform='';index=0}
  schedule();
 });
 document.addEventListener('visibilitychange',schedule);
 window.addEventListener('pagehide',function(){if(timer!==null){clearInterval(timer);timer=null}});
 window.addEventListener('pageshow',schedule);
 schedule();
})();

