(function(){
  var $$=function(s){return document.querySelectorAll(s)};
  function setLang(l){
    var h=document.documentElement;h.lang=l;h.dir=l==='ar'?'rtl':'ltr';
    $$('[data-ar]').forEach(function(e){e.textContent=l==='ar'?e.dataset.ar:e.dataset.en});
    try{localStorage.setItem('gr-lang',l)}catch(e){}
  }
  var saved='ar';
  window.grLang=setLang;
  setLang(saved);
  var st=document.getElementById('status');
  if(st){
    var OPEN=[600,600,600,600,600,720,600],CLOSE=180;
    var f=new Intl.DateTimeFormat('en-US',{timeZone:'Africa/Cairo',weekday:'short',hour:'numeric',minute:'numeric',hour12:false});
    var tick=function(){
      var p={};f.formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});
      var d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday),m=(+p.hour%24)*60+(+p.minute);
      var isOpen=m<CLOSE||m>=OPEN[d],today=m<CLOSE?(d+6)%7:d;
      st.className='status '+(isOpen?'open':'closed');
      var s=document.getElementById('statusTxt');
      s.dataset.ar=isOpen?'مفتوح الآن، يغلق 3:00 ص':'مغلق الآن، يفتح '+(OPEN[d]===720?'12:00 ظهراً':'10:00 ص');
      s.dataset.en=isOpen?'Open now, closes 3:00 AM':'Closed now, opens '+(OPEN[d]===720?'12:00 PM':'10:00 AM');
      document.querySelectorAll('#hours tr').forEach(function(r){r.classList.toggle('today',+r.dataset.day===today)});
      setLang(document.documentElement.lang);
    };
    tick();setInterval(tick,60000);
  }
  var lb=document.getElementById('langBtn');
  if(lb)lb.onclick=function(){setLang(document.documentElement.lang==='ar'?'en':'ar')};
  $$('.card[data-photo]').forEach(function(c){
    var i=new Image(),u=''+c.dataset.photo;
    i.onload=function(){c.querySelector('.photo').style.backgroundImage='url('+u+')'};i.src=u;
  });
  // scroll reveal for cards
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    $$('.home .card').forEach(function(c,i){c.style.transitionDelay=(i%2)*90+'ms';c.classList.add('rv');io.observe(c)});
  }
})();

// hide the bottom bar while the on-screen keyboard is open
(function(){
  var b=document.body,vv=window.visualViewport;
  function field(e){return e&&/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)}
  document.addEventListener('focusin',function(e){if(field(e.target))b.classList.add('kb')});
  document.addEventListener('focusout',function(){setTimeout(function(){if(!field(document.activeElement))b.classList.remove('kb')},60)});
  if(vv)vv.addEventListener('resize',function(){b.classList.toggle('kb',vv.height<window.innerHeight*.78&&field(document.activeElement))});
})();
