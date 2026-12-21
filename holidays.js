/* Holiday IO runs only on calendar/country changes, independently of the clock. */
var holidayRequest=0;
function holidayDates(data,country){
 if(!Array.isArray(data))throw Error('Invalid holiday data');
 var dates={};data.forEach(function(h){if(h.countryCode===country&&h.global===true&&Array.isArray(h.types)&&h.types.indexOf('Public')!==-1&&/^\d{4}-\d{2}-\d{2}$/.test(h.date)){dates[h.date]={name:h.name||'Public holiday',off:h.workday!==true}}});return dates;
}
function paintHolidays(year,month,dates){
 var rows=document.querySelectorAll('#calendar tr');
 Array.from(rows).slice(1).forEach(function(row){Array.from(row.children).slice(1).forEach(function(cell,column){var span=cell.querySelector('span');if(!span)return;var date=year+'-'+String(month).padStart(2,'0')+'-'+span.textContent.padStart(2,'0'),holiday=dates[date];span.classList.toggle('day-off',holiday?holiday.off:column===0);if(holiday)span.title=holiday.name+(holiday.off?'':' · Working day');else span.removeAttribute('title')})});
}
async function updateHolidays(city,year,month){
 var request=++holidayRequest,country=city&&String(city.country_code||'').toUpperCase(),status=document.getElementById('holiday-status');
 paintHolidays(year,month,{});
 if(!/^[A-Z]{2}$/.test(country||'')){status.textContent='Holidays: Country unknown. Detect by IP or select your city again.';return}
 var key='holidays:v1:'+country+':'+year,cached=read(key),dates;
 if(cached&&Array.isArray(cached.data)){try{dates=holidayDates(cached.data,country);paintHolidays(year,month,dates)}catch(e){cached=null}}
 if(cached&&Date.now()-cached.at<86400000){status.textContent='National holidays: '+country+' · Updated '+new Date(cached.at).toLocaleString('en-US');return}
 status.textContent='Holidays: '+country+' loading';
 try{
  var data;if(country==='CN'){var schedule=await json('https://raw.githubusercontent.com/NateScarlet/holiday-cn/master/'+year+'.json');if(schedule.year!==year||!Array.isArray(schedule.days))throw Error('Invalid schedule');data=schedule.days.map(function(d){return {countryCode:'CN',global:true,types:['Public'],date:d.date,name:'Public holiday',workday:!d.isOffDay}})}else{data=await json('https://date.nager.at/api/v3/PublicHolidays/'+year+'/'+country)}dates=holidayDates(data,country);save(key,{data:data,at:Date.now()});if(request!==holidayRequest)return;paintHolidays(year,month,dates);status.textContent='National holidays: '+country+' · Updated '+new Date().toLocaleString('en-US');
 }catch(e){if(request!==holidayRequest)return;status.textContent='Holidays: '+country+(cached?' · Using cached data ('+new Date(cached.at).toLocaleString('en-US')+')':' · Lookup failed or country not supported')}
}
