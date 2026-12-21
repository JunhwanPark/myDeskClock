(function(){
 'use strict';
 var label=document.getElementById('battery-status'),setting=document.getElementById('keep-awake');
 var battery=null,pending=false;
 function render(){
  var level=battery&&battery.level;
  label.hidden=!setting.checked||!battery||typeof level!=='number'||!Number.isFinite(level)||level<0||level>1;
  if(label.hidden)return;
  var percent=Math.round(level*100),charging=battery.charging;
  label.textContent=(charging?'⚡ ':'')+percent+'%';
  label.setAttribute('aria-label','Battery '+percent+'%'+(charging?' · Charging':''));
  label.title='Battery '+percent+'%'+(charging?' · Charging':'');
  label.classList.toggle('low',!charging&&percent<=20);
 }
 async function refresh(){
  render();if(!setting.checked||battery||pending||typeof navigator.getBattery!=='function')return;
  pending=true;
  try{battery=await navigator.getBattery();battery.addEventListener('levelchange',render);battery.addEventListener('chargingchange',render);render()}catch(e){label.hidden=true}finally{pending=false}
 }
 setting.addEventListener('change',refresh);
 document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')refresh()});
 document.addEventListener('click',refresh);
 refresh();
})();
