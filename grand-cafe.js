(function(){
  var $=function(s){return document.querySelector(s)};
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
  var flat=[],pad=function(n){return n<10?'0'+n:n};
  function price(it){return '<span class="pp">'+(it.m?'<em>M</em>':'')+'<strong>'+it.p+'</strong><small>EGP · ج.م</small></span>'}
  function card(it,c){
    var i=flat.length;flat.push({it:it,c:c});
    return '<button class="ci" data-i="'+i+'" aria-label="'+esc(it.en)+'"><span class="cph"><img src="gc-t-'+it.img+'.jpg" alt="'+esc(it.en)+'" loading="lazy" decoding="async" width="400" height="300"></span><span class="cb"><span class="pair"><span class="ar">'+esc(it.ar)+'</span><span class="en">'+esc(it.en)+'</span></span>'+price(it)+'</span></button>';
  }
  CATS=CATS.map(function(c){c.items=c.items.filter(function(it){return !it.hide});return c}).filter(function(c){return c.items.length});
  var menu=$('#menu'),listY=0,fromList=false,n=CATS.length;
  function img(src,i){return '<img src="'+src+'" alt="" loading="'+(i<4?'eager':'lazy')+'" decoding="async" width="400" height="300">'}
  var cats='<div class="cats">'+CATS.map(function(c,i){return '<a class="cat" href="#'+c.id+'"><span class="catph">'+img((i%5?'gc-t-':'gc-')+c.items[0].img+'.jpg',i)+'</span><span class="catb"><b>'+esc(c.ar)+'</b><small>'+esc(c.en)+'</small><i>'+c.items.length+' صنف</i></span></a>'}).join('')+'</div>';
  var out='';
  CATS.forEach(function(c){
    var start=flat.length;
    out+='<section id="s-'+c.id+'" hidden><a class="allc" href="#">→ كل الأقسام</a><div class="sh"><h2><span class="pair st"><span class="ar">'+esc(c.ar)+'</span><span class="en">'+esc(c.en)+'</span></span></h2><span class="cnt">'+pad(c.items.length)+'</span></div><div class="cgrid">'+c.items.map(function(it){return card(it,c)}).join('')+'</div></section>';
    for(var i=start;i<flat.length;i++){flat[i].start=start;flat[i].n=flat.length-start}
  });
  menu.innerHTML=cats+out;
  function route(){
    var id=location.hash.slice(1),sec=id&&document.getElementById('s-'+id);
    [].forEach.call(menu.querySelectorAll('section'),function(x){x.hidden=x!==sec});
    menu.querySelector('.cats').hidden=!!sec;
    document.body.classList.toggle('insec',!!sec);
    if(sec)[].slice.call(sec.querySelectorAll('img'),0,4).forEach(function(i){i.setAttribute('fetchpriority','high');i.loading='eager'});
    window.scrollTo({top:sec?0:listY,behavior:'instant'});
  }
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  function back(){if(fromList){history.back()}else{history.replaceState(null,'',location.pathname+location.search);route()}}
  menu.addEventListener('click',function(e){
    if(e.target.closest('.cat')){listY=window.scrollY;fromList=true}
    if(e.target.closest('.allc')){e.preventDefault();back()}
  });
  $('.top .back').addEventListener('click',function(e){if(document.body.classList.contains('insec')){e.preventDefault();back()}});
  window.addEventListener('hashchange',route);
  route();
  var M=$('#modal'),cur=0,opener=null;
  function show(i){
    var r=flat[cur]&&!M.hidden?flat[cur]:flat[i];cur=r.start+((i-r.start)%r.n+r.n)%r.n;var f=flat[cur],it=f.it;
    $('#mImg').src='gc-'+it.img+'.jpg';$('#mImg').alt=it.en;
    $('#mTitle').textContent=it.ar;$('#mEn').textContent=it.en;
    $('#mBadge').textContent=f.c.ar+' · '+f.c.tab;
    $('#mPrice').innerHTML=price(it);
    $('#mCount').textContent=(cur-f.start+1)+' / '+f.n;
  }
  function open(i,el){opener=el;show(i);M.hidden=false;document.body.classList.add('lock');requestAnimationFrame(function(){M.classList.add('on');$('.mclose').focus()})}
  function close(){M.classList.remove('on');document.body.classList.remove('lock');setTimeout(function(){M.hidden=true;if(opener)opener.focus()},200)}
  $('#menu').addEventListener('click',function(e){var p=e.target.closest('.ci');if(p)open(+p.dataset.i,p)});
  M.addEventListener('click',function(e){if(e.target.closest('[data-close]'))close()});
  $('#mPrev').onclick=function(){show(cur-1)};$('#mNext').onclick=function(){show(cur+1)};
  document.addEventListener('keydown',function(e){if(M.hidden)return;var rtl=document.documentElement.dir==='rtl';if(e.key==='Escape')close();if(e.key==='ArrowLeft')(rtl?$('#mNext'):$('#mPrev')).click();if(e.key==='ArrowRight')(rtl?$('#mPrev'):$('#mNext')).click()});
  var tx=0;M.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
  M.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>70)((d>0)===(document.documentElement.dir==='rtl')?$('#mNext'):$('#mPrev')).click()});
})();
