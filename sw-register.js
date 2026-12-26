(function(){
  if(!('serviceWorker' in navigator))return;
  var h=location.hostname;
  if(location.protocol!=='https:'&&h!=='localhost'&&h!=='127.0.0.1')return;

  window.addEventListener('load',function(){
    navigator.serviceWorker.register('sw.js').catch(function(){});
  });
})();

/* زر تثبيت التطبيق */
(function(){
  if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)return;
  var ev=null,ua=navigator.userAgent,ios=/iphone|ipad|ipod/i.test(ua);
  var b=document.createElement('button');
  b.type='button';b.textContent='ثبّت التطبيق';
  b.style.cssText='position:fixed;left:16px;bottom:calc(88px + env(safe-area-inset-bottom,0px));z-index:9999;padding:12px 18px;border:1px solid #c9a24b;border-radius:999px;background:#2B1A12;color:#FAF6EE;font:700 14px Cairo,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.35)';
  function show(){if(document.body&&!b.parentNode)document.body.appendChild(b);}
  addEventListener('beforeinstallprompt',function(e){e.preventDefault();ev=e;show();});
  addEventListener('appinstalled',function(){b.remove();});
  if(ios)addEventListener('load',show);
  b.onclick=function(){
    if(ev){ev.prompt();ev=null;b.remove();}
    else alert('من Safari اضغط زر المشاركة، وبعدين "إضافة إلى الشاشة الرئيسية"');
  };
})();
