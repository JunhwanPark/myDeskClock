/* Only changed digits receive an animated flap; unchanged cards retain their DOM. */
function renderClockDigits(element,text,style){
 if(style!=='flip'){if(element.dataset.style!=='plain'||element.textContent!==text)element.textContent=text;element.dataset.style='plain';element.removeAttribute('aria-label');return}
 if(element.dataset.style!=='flip'||element.children.length!==text.length){
  element.textContent='';element.dataset.style='flip';
  Array.from(text).forEach(function(value){var card=document.createElement('span');card.setAttribute('aria-hidden','true');if(value===':'){card.className='flip-colon';card.textContent=':'}else{card.className='flip-digit';card.dataset.value=value;var face=document.createElement('span');face.className='face';face.textContent=value;card.appendChild(face)}element.appendChild(card)});
 }
 element.setAttribute('aria-label',text);
 Array.from(text).forEach(function(value,index){var card=element.children[index];if(value===':'||card.dataset.value===value)return;var old=card.dataset.value;card.dataset.value=value;card.querySelector('.face').textContent=value;var previous=card.querySelector('.flap');if(previous)previous.remove();var flap=document.createElement('span'),number=document.createElement('span');flap.className='flap';number.textContent=old;flap.appendChild(number);card.appendChild(flap);flap.addEventListener('animationend',function(){flap.remove()},{once:true});setTimeout(function(){flap.remove()},600)});
}
