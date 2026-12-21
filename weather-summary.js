// Only use the forecast matching the selected city's current calendar date.
function weatherSummary(weather,date){
 var daily=weather&&weather.daily,index=daily&&Array.isArray(daily.time)?daily.time.indexOf(date):-1;
 function value(field,suffix){var n=index>=0&&daily[field]?daily[field][index]:null;return typeof n==='number'&&Number.isFinite(n)?Math.round(n)+suffix:'--'+suffix}
 return 'Low '+value('temperature_2m_min','°')+' · High '+value('temperature_2m_max','°')+' · Rain '+value('precipitation_probability_max','%');
}
