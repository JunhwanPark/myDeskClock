/* Fit both digit groups to their real available width, rather than viewport breakpoints. */
(function(){
 var clock=document.querySelector('.clock'),time=document.getElementById('time'),seconds=document.getElementById('seconds');
 var queued=false,lastWidth=-1;
 function fit(){
  queued=false;
  time.style.fontSize='100px';seconds.style.fontSize='17px';
  var width=clock.getBoundingClientRect().width;
  var margin=parseFloat(getComputedStyle(seconds).marginLeft)||0;
  var units=time.getBoundingClientRect().width+seconds.getBoundingClientRect().width;
  if(units<=0)return;
  var size=Math.max(1,(width-margin-2)/units*100);
  time.style.fontSize=size.toFixed(2)+'px';seconds.style.fontSize=(size*.17).toFixed(2)+'px';
 }
 function schedule(){if(!queued){queued=true;requestAnimationFrame(fit)}}
 window.addEventListener('resize',schedule);
 document.getElementById('clock-font').addEventListener('change',schedule);
 document.addEventListener('clockfontloaded',schedule);
 document.addEventListener('focuschange',schedule);
 if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',schedule);
 document.getElementById('clock-style').addEventListener('change',schedule);
 document.getElementById('hour-format').addEventListener('change',schedule);
 if(window.ResizeObserver)new ResizeObserver(function(entries){var width=entries[0].contentRect.width;if(Math.abs(width-lastWidth)>.1){lastWidth=width;schedule()}}).observe(clock);
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(schedule);
 schedule();
})();
