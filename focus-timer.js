function focusProgressStage(remaining,total){var fraction=remaining/total;return fraction<=.1?'urgent':fraction<=.25?'late':'normal'}
/* Absolute deadlines keep long sessions accurate across sleeping tabs/reloads. */
var focusTimerDisplay=(function(){
 var state=null,form=document.getElementById('focus-form'),hours=document.getElementById('focus-hours'),minutes=document.getElementById('focus-minutes'),pause=document.getElementById('focus-pause'),status=document.getElementById('focus-status'),label=document.getElementById('focus-label'),progress=document.getElementById('focus-progress');
 try{var saved=JSON.parse(localStorage.getItem('focusTimer'));if(saved&&['running','paused','done'].indexOf(saved.mode)!==-1&&Number.isFinite(saved.total)&&saved.total>0&&saved.total<=359940000&&Number.isFinite(saved.remaining)&&saved.remaining>=0&&saved.remaining<=saved.total&&(saved.mode!=='running'||Number.isFinite(saved.end)))state=saved;var duration=Number(localStorage.getItem('focusDuration'));if(Number.isInteger(duration)&&duration>0&&duration<=5999){hours.value=Math.floor(duration/60);minutes.value=duration%60}}catch(e){}
 function save(){try{localStorage.setItem('focusTimer',JSON.stringify(state))}catch(e){}}
 function remaining(){return !state?0:state.mode==='running'?Math.max(0,state.end-Date.now()):state.remaining}
 function changed(){save();display();document.dispatchEvent(new Event('focuschange'))}
 form.addEventListener('submit',function(e){e.preventDefault();if(!form.reportValidity())return;var h=Number(hours.value),m=Number(minutes.value),duration=h*60+m;if(!Number.isInteger(h)||!Number.isInteger(m)||h<0||h>99||m<0||m>59||duration<=0){status.textContent='Choose a duration from 1 minute to 99 hours 59 minutes.';return}var total=duration*60000;state={mode:'running',total:total,remaining:total,end:Date.now()+total};try{localStorage.setItem('focusDuration',String(duration))}catch(e){}changed()});
 pause.addEventListener('click',function(){if(!state||state.mode==='done')return;var left=remaining();if(left<=0){state.mode='done';state.remaining=0}else if(state.mode==='running'){state.remaining=left;state.mode='paused'}else{state.end=Date.now()+left;state.mode='running'}changed()});
 document.getElementById('focus-clock').addEventListener('click',function(){state=null;changed()});
 function display(){
  label.hidden=progress.hidden=!state;pause.disabled=!state||state.mode==='done';pause.textContent=state&&state.mode==='paused'?'Resume':'Pause';
  if(!state){status.textContent='Set a duration, then start.';return null}
  var left=remaining();if(left<=0&&state.mode!=='done'){state.mode='done';state.remaining=0;save();pause.disabled=true}
  var seconds=Math.ceil(left/1000),hh=Math.floor(seconds/3600),mm=Math.floor(seconds%3600/60),ss=seconds%60;
  var text=state.mode==='done'?'Focus complete':state.mode==='paused'?'Focus paused':'Focus';
  if(state.mode==='running'){var timezone=typeof city!=='undefined'&&city?city.timezone:undefined;text+=' · Ends '+new Intl.DateTimeFormat('en-GB',{timeZone:timezone,hour:'2-digit',minute:'2-digit',month:'short',day:'numeric'}).format(new Date(state.end))}
  label.textContent=text;status.textContent=text;progress.value=Math.max(0,Math.min(1,1-left/state.total));progress.setAttribute('data-stage',focusProgressStage(left,state.total));
  return{hm:String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0'),seconds:String(ss).padStart(2,'0')};
 }
 // Main clock invokes this once per second; calendar and weather stay independent.
 return display;
})();
