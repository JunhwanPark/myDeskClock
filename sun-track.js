/* A shallow daylight arc; the dot indicates progress, not actual solar altitude. */
function daylightPosition(weather,p){
 var date=p.year+'-'+p.month+'-'+p.day,daily=weather&&weather.daily,i=daily&&Array.isArray(daily.time)?daily.time.indexOf(date):-1;
 if(i<0)return null;
 var rise=daily.sunrise&&daily.sunrise[i],set=daily.sunset&&daily.sunset[i];
 function minute(value){if(typeof value!=='string'||value.slice(0,10)!==date||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(value))return NaN;return Number(value.slice(11,13))*60+Number(value.slice(14,16))}
 var a=minute(rise),b=minute(set),now=Number(p.hour)*60+Number(p.minute);
 if(!Number.isFinite(a)||!Number.isFinite(b)||b<=a)return null;
 var t=Math.max(0,Math.min(1,(now-a)/(b-a))),night=now<a||now>=b;
 return{x:12+216*t,y:20-48*t*(1-t),night:night,label:now<a?'Before sunrise':now>=b?'After sunset':'Daylight',description:'Sunrise '+rise.slice(11,16)+' · Sunset '+set.slice(11,16)+' · '+(night?'Night':'Daylight')};
}
var lastSunTrack='';
function updateSunTrack(weather,p){
 var state=daylightPosition(weather,p),key=JSON.stringify(state);if(key===lastSunTrack)return;lastSunTrack=key;
 var figure=document.getElementById('sun-track');figure.hidden=!state;if(!state)return;
 figure.classList.toggle('night',state.night);figure.title=state.description;
 document.getElementById('sun-dot').setAttribute('transform','translate('+state.x.toFixed(2)+' '+state.y.toFixed(2)+')');
 document.getElementById('sun-state').textContent=state.label;document.getElementById('sun-description').textContent=state.description;
}
