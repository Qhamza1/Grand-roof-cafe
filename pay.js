(function(){
  var NUM='01004199390',sheet=document.getElementById('pay');
  if(!sheet)return;
  var amt=document.getElementById('payAmt'),voda=document.getElementById('payVoda'),toast;
  function lang(){return document.documentElement.lang==='en'?'en':'ar'}
  function say(ar,en){
    if(!toast){toast=document.createElement('div');toast.className='toast';document.body.appendChild(toast)}
    toast.textContent=lang()==='ar'?ar:en;toast.classList.add('on');
    clearTimeout(say.t);say.t=setTimeout(function(){toast.classList.remove('on')},3200);
  }
  function value(){var v=parseInt(amt.value,10);return v>0?v:0}
  function open(e){if(e)e.preventDefault();sheet.hidden=false;document.body.style.overflow='hidden';setTimeout(function(){amt.focus()},50)}
  function close(){sheet.hidden=true;document.body.style.overflow=''}
  function link(){voda.setAttribute('href','tel:*9*7*'+NUM+'*'+(value()||'')+'%23')}
  function copy(t){
    if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(t);
    return new Promise(function(ok,no){
      var a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';
      document.body.appendChild(a);a.select();
      try{document.execCommand('copy')?ok():no()}catch(x){no()}document.body.removeChild(a);
    });
  }
  document.querySelectorAll('[data-open-pay]').forEach(function(b){b.addEventListener('click',open)});
  document.querySelectorAll('[data-pay-close]').forEach(function(b){b.addEventListener('click',close)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!sheet.hidden)close()});
  function chips(){document.querySelectorAll('[data-amt]').forEach(function(c){c.classList.toggle('on',String(value())===c.dataset.amt)})}
  amt.addEventListener('input',function(){link();chips()});link();
  document.querySelectorAll('[data-amt]').forEach(function(c){c.addEventListener('click',function(){amt.value=c.dataset.amt;link();chips()})});
  document.querySelectorAll('[data-pay-copy]').forEach(function(b){
    b.addEventListener('click',function(){
      var v=value();
      copy(b.dataset.payCopy).then(function(){
        say('تم نسخ الرقم'+(v?'، حوّل '+v+' ج.م':''),'Number copied'+(v?', send EGP '+v:''));
      },function(){say('انسخ الرقم يدوياً: 01004199390','Copy the number manually: 01004199390')});
    });
  });
  voda.addEventListener('click',function(e){
    var v=value();
    if(v<1){e.preventDefault();amt.focus();say('اكتب المبلغ الأول','Enter the amount first')}
  });
})();
