(function(){
 'use strict';
 var checkbox=document.getElementById('keep-awake'),status=document.getElementById('wake-status');
 var wanted=false,lock=null,pending=false,revision=0;
 try{wanted=localStorage.getItem('keepAwake')==='true'}catch(e){}
 checkbox.checked=wanted;
 var supported=window.isSecureContext&&navigator.wakeLock&&typeof navigator.wakeLock.request==='function';
 function message(text){status.textContent=text}
 function unavailable(){message(window.isSecureContext?'Screen wake lock is not supported. Adjust the screen timeout in Android settings.':'Screen wake lock requires HTTPS or localhost.')}
 async function acquire(){
  if(!supported){unavailable();return}
  if(!wanted){message('Screen wake lock off');return}
  if(document.visibilityState!=='visible'){message('Screen wake lock will be requested when you return to the app.');return}
  if(pending||lock)return;
  pending=true;var requested=revision;
  message('Requesting screen wake lock');
  try{
   var acquired=await navigator.wakeLock.request('screen');
   if(!wanted||requested!==revision||document.visibilityState!=='visible'){await acquired.release();return}
   lock=acquired;
   acquired.addEventListener('release',function(){
    if(lock!==acquired)return;lock=null;
    message(!wanted?'Screen wake lock off':document.visibilityState==='visible'?'The device released screen wake lock. Tap to retry.':'Screen wake lock will be requested when you return to the app.');
   });
   message('Screen wake lock active');
  }catch(e){if(requested===revision&&wanted)message('Screen wake lock was denied. Check battery saver and battery level, then tap to retry.')}
  finally{pending=false;if(requested!==revision&&wanted)acquire()}
 }
 checkbox.addEventListener('change',function(){
  wanted=checkbox.checked;revision++;
  try{localStorage.setItem('keepAwake',String(wanted))}catch(e){}
  if(!wanted){var previous=lock;lock=null;if(previous)previous.release().catch(function(){});message('Screen wake lock off')}else acquire();
 });
 document.addEventListener('visibilitychange',function(){if(wanted)acquire()});
 document.addEventListener('click',function(){if(wanted&&!lock&&!pending)acquire()});
 if(!supported){checkbox.disabled=true;unavailable()}else if(wanted)acquire();else message('Screen wake lock off');
})();
