(function(){
 'use strict';
 var checkbox=document.getElementById('keep-awake'),status=document.getElementById('wake-status');
 var wanted=false,lock=null,pending=false,revision=0;
 try{wanted=localStorage.getItem('keepAwake')==='true'}catch(e){}
 checkbox.checked=wanted;
 var supported=window.isSecureContext&&navigator.wakeLock&&typeof navigator.wakeLock.request==='function';
 function message(text){status.textContent=text}
 function unavailable(){message(window.isSecureContext?'이 브라우저는 화면 꺼짐 방지를 지원하지 않습니다. Android 설정에서 화면 자동 꺼짐 시간을 조정해주세요.':'화면 꺼짐 방지는 HTTPS 또는 localhost 접속이 필요합니다.')}
 async function acquire(){
  if(!supported){unavailable();return}
  if(!wanted){message('화면 꺼짐 방지 꺼짐');return}
  if(document.visibilityState!=='visible'){message('앱으로 돌아오면 화면 꺼짐 방지를 다시 요청합니다.');return}
  if(pending||lock)return;
  pending=true;var requested=revision;
  message('화면 꺼짐 방지 요청 중');
  try{
   var acquired=await navigator.wakeLock.request('screen');
   if(!wanted||requested!==revision||document.visibilityState!=='visible'){await acquired.release();return}
   lock=acquired;
   acquired.addEventListener('release',function(){
    if(lock!==acquired)return;lock=null;
    message(!wanted?'화면 꺼짐 방지 꺼짐':document.visibilityState==='visible'?'기기에서 화면 유지가 해제되었습니다. 화면을 탭하면 다시 시도합니다.':'앱으로 돌아오면 화면 꺼짐 방지를 다시 요청합니다.');
   });
   message('화면 꺼짐 방지 작동 중');
  }catch(e){if(requested===revision&&wanted)message('화면 유지 요청이 거절되었습니다. 절전 모드·배터리 상태를 확인하고 화면을 탭해 재시도해주세요.')}
  finally{pending=false;if(requested!==revision&&wanted)acquire()}
 }
 checkbox.addEventListener('change',function(){
  wanted=checkbox.checked;revision++;
  try{localStorage.setItem('keepAwake',String(wanted))}catch(e){}
  if(!wanted){var previous=lock;lock=null;if(previous)previous.release().catch(function(){});message('화면 꺼짐 방지 꺼짐')}else acquire();
 });
 document.addEventListener('visibilitychange',function(){if(wanted)acquire()});
 document.addEventListener('click',function(){if(wanted&&!lock&&!pending)acquire()});
 if(!supported){checkbox.disabled=true;unavailable()}else if(wanted)acquire();else message('화면 꺼짐 방지 꺼짐');
})();
