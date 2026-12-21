/* Decorative daily approximation using the mean synodic month.
   Reference new moon: 2000-01-06 18:14 UTC; cycle: 29.530588853 days.
   Evaluate each selected-city calendar date at nominal UTC noon for a stable daily icon.
   This is not a precise astronomical event or moonrise calculation. */
function moonPhaseForDate(year,month,day){
 var cycle=29.530588853,elapsed=(Date.UTC(year,month-1,day,12)-Date.UTC(2000,0,6,18,14))/86400000;
 var phase=((elapsed%cycle)+cycle)%cycle/cycle,index=Math.floor(phase*8+.5)%8;
 var names=['New moon','Waxing crescent','First quarter','Waxing gibbous','Full moon','Waning gibbous','Last quarter','Waning crescent'];
 var icons=['🌑','🌒','🌓','🌔','🌕','🌖','🌗','🌘'];
 return {icon:icons[index],name:names[index],index:index};
}
function updateMoonPhase(year,month,day){
 var element=document.getElementById('moon-phase'),phase=moonPhaseForDate(year,month,day);
 if(!element)return;
 element.textContent=phase.icon;
 element.title=phase.name+' · Approximate phase for today';
 element.setAttribute('aria-label',element.title);
}
