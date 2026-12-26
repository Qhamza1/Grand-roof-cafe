(function(){
  var $=function(s){return document.querySelector(s)};
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
  function ingAr(a){return a.map(function(x){return x[0]}).join(' + ')}
  function ingEn(a){var s=a.map(function(x){return x[1]}).join(', ');return s.charAt(0).toUpperCase()+s.slice(1)}
  var flat=[];
  function prices(it,big){
    if(it.p){return '<div class="prices">'+['L','XL','F'].map(function(k,i){return '<div class="pc"><span class="pl">'+k+' · '+SIZES[k].ar+'</span><strong>'+it.p[i]+'</strong></div>'}).join('')+'</div>'}
    return '<div class="prices"><div class="pc"><strong>'+it.price+'</strong><span class="cur">EGP · ج.م</span></div></div>';
  }
  function pic(it,cls,cat){
    var i=flat.length;flat.push({it:it,c:cat});
    return '<button class="gpic '+cls+'" data-i="'+i+'" aria-label="'+esc(it.en)+'"><img src="gu-'+it.img+'.jpg" alt="'+esc(it.en)+'" loading="lazy" decoding="async" width="360" height="360"></button>';
  }
  function txt(it){return '<div class="gtxt"><h3 class="nm">'+esc(it.ar)+'</h3><p class="nm-en">'+esc(it.en)+'</p><p class="ia">'+esc(ingAr(it.ing))+'</p><p class="ie">'+esc(ingEn(it.ing))+'</p></div>'}
  var out='',pad=function(n){return n<10?'0'+n:n};
  CATS.forEach(function(c){
    var h='';
    if(c.list){
      h='<div class="gcat arows">'+c.items.map(function(it,i){return '<div class="gi'+(i?'':' first')+'"><span class="pair"><span class="ar">'+esc(it.ar)+'</span><span class="en">'+esc(it.en)+'</span></span>'+prices(it)+'</div>'}).join('')+'</div>';
    }else{
      h='<div class="gcat">'+c.items.map(function(it,i){
        if(i===0)return '<div class="gi first">'+pic(it,'sm',c)+txt(it)+prices(it)+'</div>';
        return '<div class="gi">'+pic(it,'sm',c)+txt(it)+prices(it)+'</div>';
      }).join('')+'</div>';
    }
    out+='<section id="s-'+c.id+'"><div class="sh"><h2><span class="pair st"><span class="ar">'+esc(c.ar)+'</span><span class="en">'+esc(c.en)+'</span></span></h2><span class="cnt">'+pad(c.items.length)+'</span></div>'+h+'</section>';
  });
  $('#menu').innerHTML=out;
  $('#tabs').innerHTML=CATS.map(function(s,i){return '<button class="tab'+(i?'':' on')+'" data-sec="s-'+s.id+'"><b>'+esc(s.ar)+'</b><small>'+esc(s.tab)+'</small></button>'}).join('');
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
  var M=$('#modal'),cur=0,opener=null;
  function show(i){
    cur=(i+flat.length)%flat.length;var f=flat[cur],it=f.it;
    $('#mImg').src='gu-'+it.img+'.jpg';$('#mImg').alt=it.en;
    $('#mTitle').textContent=it.ar;$('#mEn').textContent=it.en;
    $('#mBadge').hidden=false;$('#mBadge').textContent=f.c.ar+' · '+f.c.tab;
    $('#mIng').innerHTML=it.ing.map(function(x){return '<li><span class="ar">'+esc(x[0])+'</span><span class="en">'+esc(x[1].charAt(0).toUpperCase()+x[1].slice(1))+'</span></li>'}).join('');
    $('#mPrices').outerHTML=prices(it).replace('class="prices"','class="prices" id="mPrices"');
    $('#mCount').textContent=(cur+1)+' / '+flat.length;
  }
  function open(i,el){opener=el;show(i);M.hidden=false;document.body.classList.add('lock');requestAnimationFrame(function(){M.classList.add('on');$('.mclose').focus()})}
  function close(){M.classList.remove('on');document.body.classList.remove('lock');setTimeout(function(){M.hidden=true;if(opener)opener.focus()},200)}
  $('#menu').addEventListener('click',function(e){var p=e.target.closest('.gpic');if(p)open(+p.dataset.i,p)});
  M.addEventListener('click',function(e){if(e.target.closest('[data-close]'))close()});
  $('#mPrev').onclick=function(){show(cur-1)};$('#mNext').onclick=function(){show(cur+1)};
  document.addEventListener('keydown',function(e){if(M.hidden)return;var rtl=document.documentElement.dir==='rtl';if(e.key==='Escape')close();if(e.key==='ArrowLeft')(rtl?$('#mNext'):$('#mPrev')).click();if(e.key==='ArrowRight')(rtl?$('#mPrev'):$('#mNext')).click()});
  var tx=0;M.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
  M.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>70)((d>0)===(document.documentElement.dir==='rtl')?$('#mNext'):$('#mPrev')).click()});
})();

;[].slice.call(document.querySelectorAll('img[loading=lazy]'),0,4).forEach(function(i){i.loading='eager'});
