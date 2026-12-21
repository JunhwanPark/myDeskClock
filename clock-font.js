(function(){
 'use strict';
 var select=document.getElementById('clock-font'),font='pretendard';
 try{if(localStorage.getItem('clockFont')==='digital')font='digital'}catch(e){}
 function apply(){
  document.body.classList.toggle('digital-clock',font==='digital');
  if(font==='digital'&&document.fonts&&document.fonts.load){
   document.fonts.load('400 100px DSEG7','0123456789:').then(function(){document.dispatchEvent(new Event('clockfontloaded'))}).catch(function(){});
  }
 }
 select.value=font;apply();
 select.addEventListener('change',function(){font=select.value==='digital'?'digital':'pretendard';try{localStorage.setItem('clockFont',font)}catch(e){}apply()});
})();
