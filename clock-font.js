(function(){
 'use strict';
 var select=document.getElementById('clock-font'),font='pretendard';
 try{var saved=localStorage.getItem('clockFont');if(saved==='digital'||saved==='bebas')font=saved}catch(e){}
 function apply(){
  document.body.classList.toggle('digital-clock',font==='digital');
  document.body.classList.toggle('bebas-clock',font==='bebas');
  if((font==='digital'||font==='bebas')&&document.fonts&&document.fonts.load){
   document.fonts.load(font==='bebas'?'400 100px "Bebas Neue"':'400 100px DSEG7','0123456789:').then(function(){document.dispatchEvent(new Event('clockfontloaded'))}).catch(function(){});
  }
 }
 select.value=font;apply();
 select.addEventListener('change',function(){font=['digital','bebas'].indexOf(select.value)!==-1?select.value:'pretendard';try{localStorage.setItem('clockFont',font)}catch(e){}apply()});
})();
