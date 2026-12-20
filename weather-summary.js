// Only use the forecast matching the selected city's current calendar date.
function weatherSummary(weather,date){
 var daily=weather&&weather.daily,index=daily&&Array.isArray(daily.time)?daily.time.indexOf(date):-1;
 function value(field,suffix){var n=index>=0&&daily[field]?daily[field][index]:null;return typeof n==='number'&&Number.isFinite(n)?Math.round(n)+suffix:'--'+suffix}
 return '최저 '+value('temperature_2m_min','°')+' · 최고 '+value('temperature_2m_max','°')+' · 강수 '+value('precipitation_probability_max','%');
}
