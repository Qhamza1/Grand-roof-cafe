(function(){
  var NUM='01004199390',sheet=document.getElementById('pay');
  if(!sheet)return;
  var toast;
  function lang(){return document.documentElement.lang==='en'?'en':'ar'}
  function say(ar,en){
    if(!toast){toast=document.createElement('div');toast.className='toast';document.body.appendChild(toast)}
    toast.textContent=lang()==='ar'?ar:en;toast.classList.add('on');
    clearTimeout(say.t);say.t=setTimeout(function(){toast.classList.remove('on')},3200);
  }
  function copy(t){
    if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(t);
    return new Promise(function(ok,no){
      var a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';
      document.body.appendChild(a);a.select();
      try{document.execCommand('copy')?ok():no()}catch(x){no()}document.body.removeChild(a);
    });
  }
  document.querySelectorAll('[data-pay-copy]').forEach(function(b){
    b.addEventListener('click',function(){
      copy(b.dataset.payCopy).then(function(){say('تم نسخ الرقم','Number copied')},function(){say('انسخ الرقم يدوياً: '+NUM,'Copy the number manually: '+NUM)});
    });
  });
})();
