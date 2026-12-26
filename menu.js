(function(){
  var $=function(s){return document.querySelector(s)};
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
  function pair(ar,en,cls){return '<span class="pair '+(cls||'')+'"><span class="ar">'+esc(ar)+'</span><span class="en">'+esc(en)+'</span></span>'}
  function ingAr(a){return a.join(' + ')}
  function lc(s,i){return i&&!/^(Big Tasty|Boston|BBQ|Black Bear|Jalape)/.test(s)?s.charAt(0).toLowerCase()+s.slice(1):s}
  function ingEn(a){return a.map(function(k,i){return lc(ING[k]||k,i)}).join(', ')}
  var flat=[];
  function prices(it,big){
    if(it.p){return '<div class="prices">'+Object.keys(it.p).map(function(k){return '<div class="pc"><span class="pl">'+k+' · '+SIZES[k].ar+'</span><strong>'+it.p[k]+'</strong>'+(big?'<span class="cur">EGP · ج.م</span>':'')+'</div>'}).join('')+'</div>'}
    return '<div class="prices"><div class="pc"><span class="pl">EGP · ج.م</span><strong>'+it.price+'</strong></div></div>';
  }
  function card(it,s,first){
    var feat=first&&s.badge,i=flat.length;flat.push({it:it,s:s});
    var pic='<button class="pic" data-i="'+i+'" aria-label="'+esc(it.n)+'"><img src="bb-'+it.img+'.jpg" alt="'+esc(it.n)+'" loading="lazy" decoding="async" width="400" height="300">'+
      (feat?'<span class="num">01</span><span class="bdg">'+esc(s.badge.ar)+' · '+esc(s.badge.en)+'</span>':'')+(it.sp?'<span class="spicy">SPICY</span>':'')+'</button>';
    return '<article class="item'+(feat?' feat':'')+'">'+pic+'<div class="ib"><h3 class="nm">'+esc(it.a)+'</h3><p class="nm-en">'+esc(it.n)+'</p><p class="ia">'+esc(ingAr(it.ing))+'</p><p class="ie">'+esc(ingEn(it.ing))+'.</p>'+prices(it,feat)+'</div></article>';
  }
  function row(it){
    return '<li><div>'+pair(it.ar,it.en,'rn')+(it.ing?'<small class="ia">'+esc(ingAr(it.ing))+'</small>':'')+'</div><i></i><strong class="pr">'+it.price+'<small>LE</small></strong></li>';
  }
  var out='',pad=function(n){return n<10?'0'+n:n};
  MENU.forEach(function(s){
    var h='',n=0;
    if(s.list){(s.groups||[{items:s.items}]).forEach(function(g){n+=g.items.length;h+=(g.ar?'<h3 class="gsub">'+pair(g.ar,g.en)+'</h3>':'')+'<ul class="plist">'+g.items.map(row).join('')+'</ul>'})}
    else{n=s.items.length;h='<div class="grid2">'+s.items.map(function(it,i){return card(it,s,i===0)}).join('')+'</div>'}
    out+='<section id="s-'+s.id+'"><div class="sh"><h2>'+pair(s.ar,s.en,'st')+'</h2><span class="cnt">'+pad(n)+'</span></div>'+(s.note?'<p class="snote">'+esc(s.note.ar)+' · '+esc(s.note.en)+'</p>':'')+h+'</section>';
  });
  $('#menu').innerHTML=out;
  $('#tabs').innerHTML=MENU.map(function(s,i){return '<button class="tab'+(i?'':' on')+'" data-sec="s-'+s.id+'"><b>'+esc(s.ar)+'</b><small>'+esc(s.tab)+'</small></button>'}).join('');
  var tabs=[].slice.call(document.querySelectorAll('.tab')),lock=0;
  function mark(id){tabs.forEach(function(b){var on=b.dataset.sec===id;b.classList.toggle('on',on);if(on){var w=$('#tabs');w.scrollTo({left:b.offsetLeft-w.clientWidth/2+b.offsetWidth/2,behavior:'smooth'})}})}
  $('#tabs').onclick=function(e){var b=e.target.closest('.tab');if(!b)return;lock=Date.now();mark(b.dataset.sec);document.getElementById(b.dataset.sec).scrollIntoView({behavior:'smooth',block:'start'})};
  var secs=[].slice.call(document.querySelectorAll('.menu section'));
  var _raf=0;function onScroll(){
    if(Date.now()-lock<900)return;
    var cur=secs[0].id,y=window.innerHeight*0.3;
    secs.forEach(function(s){if(s.getBoundingClientRect().top<y)cur=s.id});
    var cb=$('.tab.on');if(!cb||cb.dataset.sec!==cur)mark(cur);
  }
  window.addEventListener('scroll',function(){if(!_raf)_raf=requestAnimationFrame(function(){_raf=0;onScroll()})},{passive:true});
  /* detail modal */
  var M=$('#modal'),cur=0,opener=null;
  function show(i){
    cur=(i+flat.length)%flat.length;var f=flat[cur],it=f.it,s=f.s;
    $('#mImg').src='bb-'+it.img+'.jpg';$('#mImg').alt=it.n;
    $('#mTitle').textContent=it.a;$('#mEn').textContent=it.n;
    $('#mSpicy').hidden=!it.sp;
    var b=$('#mBadge');b.hidden=!(s.badge&&flat.indexOf(f)===flat.findIndex(function(x){return x.s===s}));
    if(!b.hidden)b.textContent=s.badge.ar+' · '+s.badge.en;
    $('#mIng').innerHTML=it.ing.map(function(k){return '<li><span class="ar">'+esc(k)+'</span><span class="en">'+esc(ING[k]||k)+'</span></li>'}).join('');
    $('#mPrices').outerHTML=prices(it,1).replace('class="prices"','class="prices" id="mPrices"');
    $('#mCount').textContent=(cur+1)+' / '+flat.length;
  }
  function open(i,el){opener=el;show(i);M.hidden=false;document.body.classList.add('lock');requestAnimationFrame(function(){M.classList.add('on');$('.mclose').focus()})}
  function close(){M.classList.remove('on');document.body.classList.remove('lock');setTimeout(function(){M.hidden=true;if(opener)opener.focus()},200)}
  $('#menu').addEventListener('click',function(e){var p=e.target.closest('.pic');if(p)open(+p.dataset.i,p)});
  M.addEventListener('click',function(e){if(e.target.closest('[data-close]'))close()});
  $('#mPrev').onclick=function(){show(cur-1)};
  $('#mNext').onclick=function(){show(cur+1)};
  document.addEventListener('keydown',function(e){if(M.hidden)return;if(e.key==='Escape')close();var rtl=document.documentElement.dir==='rtl';if(e.key==='ArrowLeft')(rtl?$('#mNext'):$('#mPrev')).click();if(e.key==='ArrowRight')(rtl?$('#mPrev'):$('#mNext')).click()});
  var tx=0;M.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
  M.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>70)((d>0)===(document.documentElement.dir==='rtl')?$('#mNext'):$('#mPrev')).click()});
})();

;[].slice.call(document.querySelectorAll('img[loading=lazy]'),0,4).forEach(function(i){i.loading='eager'});
