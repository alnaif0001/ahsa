(function(){
'use strict';
var d=document,de=d.documentElement;de.classList.remove('no-js');
var RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function $$(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))}
function raf(f){var t=0;return function(){if(!t){t=requestAnimationFrame(function(){t=0;f()})}}}

/* header */
var top=d.querySelector('.top'),lastY=0;
function hdr(){var y=window.scrollY;if(!top)return;top.classList.toggle('solid',y>60||!d.querySelector('.hero,.phero'));
  top.classList.toggle('hide',y>lastY&&y>400&&!d.querySelector('dialog[open]'));lastY=y}
window.addEventListener('scroll',raf(hdr),{passive:true});hdr();

/* menu */
var menu=d.getElementById('menu');
$$('[data-open-menu]').forEach(function(b){b.addEventListener('click',function(){menu.showModal()})});
$$('[data-close]').forEach(function(b){b.addEventListener('click',function(){b.closest('dialog').close()})});
$$('dialog').forEach(function(dl){dl.addEventListener('click',function(e){if(e.target===dl)dl.close()})});

/* reveal */
if('IntersectionObserver' in window&&!RM){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
  $$('.rv,.bars').forEach(function(el){io.observe(el)});
}else{$$('.rv,.bars').forEach(function(el){el.classList.add('in')})}

/* hero slideshow */
var hero=d.querySelector('.hero');
if(hero){
  var sl=$$('.slides img',hero),dots=$$('.dots button',hero),cap=hero.querySelector('.cap'),i=0,tm;
  function show(n){sl[i].classList.remove('on');dots[i]&&dots[i].removeAttribute('aria-current');i=(n+sl.length)%sl.length;
    sl[i].classList.add('on');dots[i]&&dots[i].setAttribute('aria-current','true');if(cap)cap.innerHTML=sl[i].getAttribute('data-cap')}
  dots.forEach(function(b,n){b.addEventListener('click',function(){show(n);clearInterval(tm)})});
  if(!RM&&sl.length>1)tm=setInterval(function(){show(i+1)},6000);
}

/* flip */
$$('.flip').forEach(function(f){$$('button.face',f).forEach(function(b){b.addEventListener('click',function(){f.classList.toggle('on');
  var on=f.classList.contains('on');$$('button.face',f).forEach(function(x){x.setAttribute('aria-hidden',x.classList.contains('back')?String(!on):String(on));x.tabIndex=(x.classList.contains('back')===on)?0:-1});
  (on?f.querySelector('.back'):f.querySelector('.front')).focus({preventScroll:true})})})});

/* fact of the day */
$$('[data-daily]').forEach(function(el){var items=JSON.parse(el.getAttribute('data-daily'));var day=Math.floor(Date.now()/864e5);var it=items[day%items.length];
  el.querySelector('[data-f=big]').textContent=it[0];$$('[data-f=t]',el).forEach(function(x){x.textContent=it[1]});el.querySelector('[data-f=p]').textContent=it[2]});

/* horizontal pinned */
$$('.hpin').forEach(function(h){
  var tr=h.querySelector('.track'),bar=h.querySelector('.prog i');
  if(RM){h.classList.add('static');return}
  var dist=0;
  function size(){dist=Math.max(0,tr.scrollWidth-window.innerWidth);h.style.height=(window.innerHeight+dist)+'px'}
  function move(){var r=h.getBoundingClientRect();var p=Math.min(1,Math.max(0,-r.top/(dist||1)));tr.style.transform='translate3d('+(p*dist)+'px,0,0)';if(bar)bar.style.width=(p*100)+'%'}
  size();move();window.addEventListener('resize',function(){size();move()});window.addEventListener('scroll',raf(move),{passive:true});
  window.addEventListener('load',function(){size();move()});
});

/* scrollytelling steps -> data-s on target, and stacks */
$$('[data-scrolly]').forEach(function(sc){
  var tgt=sc.querySelector('[data-target]'),steps=$$('.step,.dish',sc),imgs=tgt?$$('img',tgt):[],cap=tgt&&tgt.querySelector('.cap');
  function set(n){steps.forEach(function(s,k){s.classList.toggle('act',k===n)});if(!tgt)return;tgt.setAttribute('data-s',n);
    if(imgs.length){var key=steps[n].getAttribute('data-img');imgs.forEach(function(im){im.classList.toggle('on',im.getAttribute('data-k')===key)});
      var on=imgs.filter(function(im){return im.classList.contains('on')})[0];if(cap&&on)cap.innerHTML=on.getAttribute('data-cap')||''}}
  set(0);
  if('IntersectionObserver' in window){var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)set(steps.indexOf(e.target))})},{rootMargin:'-45% 0px -45% 0px'});steps.forEach(function(s){o.observe(s)})}
});

/* filters (masonry / eat) */
$$('[data-filter]').forEach(function(box){
  var grid=d.getElementById(box.getAttribute('data-filter')),btns=$$('button',box),q=d.querySelector('[data-search="'+box.getAttribute('data-filter')+'"]'),cur='all',cnt=d.querySelector('[data-count="'+box.getAttribute('data-filter')+'"]');
  function apply(){var t=q?q.value.trim():'';var n=0;$$('[data-cat]',grid).forEach(function(c){var ok=(cur==='all'||c.getAttribute('data-cat').split(' ').indexOf(cur)>-1)&&(!t||c.textContent.indexOf(t)>-1);c.hidden=!ok;if(ok)n++});if(cnt)cnt.textContent=n}
  btns.forEach(function(b){b.addEventListener('click',function(){cur=b.getAttribute('data-v');btns.forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});apply()})});
  if(q)q.addEventListener('input',apply);apply();
});

/* panels from templates */
var panel=d.getElementById('panel');
if(panel){
  var body=panel.querySelector('.pin-body');
  function openP(k,push){var t=d.getElementById('t-'+k);if(!t)return;body.innerHTML='';body.appendChild(t.content.cloneNode(true));panel.showModal();panel.scrollTop=0;
    if(push!==false&&history.replaceState)history.replaceState(null,'','#'+k)}
  $$('[data-panel]').forEach(function(b){b.addEventListener('click',function(){openP(b.getAttribute('data-panel'))})});
  panel.addEventListener('close',function(){if(history.replaceState)history.replaceState(null,'',location.pathname+location.search)});
  if(location.hash){var k=location.hash.slice(1);if(d.getElementById('t-'+k))setTimeout(function(){openP(k,false)},300)}
}

/* tap reveal cards */
$$('.rcard,.dcard2').forEach(function(c){c.addEventListener('click',function(){c.setAttribute('aria-expanded',c.getAttribute('aria-expanded')==='true'?'false':'true')})});

/* deck */
$$('.deck').forEach(function(deck){
  var cards=$$('.dcard',deck),n=0,out=d.querySelector('[data-deck-out]'),prev=d.querySelector('[data-deck=prev]'),next=d.querySelector('[data-deck=next]');
  function lay(){cards.forEach(function(c,k){var o=k-n;c.style.zIndex=100-Math.abs(o);
    if(o<0){c.style.transform='translateX(120%) rotate(12deg)';c.style.opacity=0;c.setAttribute('aria-hidden','true')}
    else{c.style.transform='translateY('+(Math.min(o,3)*14)+'px) scale('+(1-Math.min(o,3)*.05)+') rotate('+(o?(o%2?-2:2):0)+'deg)';c.style.opacity=o>3?0:1;c.setAttribute('aria-hidden',o?'true':'false')}});
    if(out)out.textContent=(n+1)+' من '+cards.length}
  function go(k){n=Math.max(0,Math.min(cards.length-1,k));lay()}
  prev&&prev.addEventListener('click',function(){go(n-1)});next&&next.addEventListener('click',function(){go(n+1===cards.length?0:n+1)});
  var sx=0,dx=0,drag=false;
  deck.addEventListener('pointerdown',function(e){drag=true;sx=e.clientX;dx=0});
  window.addEventListener('pointermove',function(e){if(!drag)return;dx=e.clientX-sx;var c=cards[n];c.style.transition='none';c.style.transform='translateX('+dx+'px) rotate('+(dx/18)+'deg)'});
  window.addEventListener('pointerup',function(){if(!drag)return;drag=false;cards[n].style.transition='';if(Math.abs(dx)>80){go(n+1===cards.length?0:n+1)}else lay()});
  deck.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(n+1);if(e.key==='ArrowRight')go(n-1)});
  lay();
});

/* counters */
function fmt(v,dec,g){return v.toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec,useGrouping:g})}
$$('[data-count-to]').forEach(function(el){
  var to=parseFloat(el.getAttribute('data-count-to')),g=to>=10000,dec=(el.getAttribute('data-count-to').split('.')[1]||'').length,done=false;
  function run(){if(done)return;done=true;if(RM){el.textContent=fmt(to,dec,g);return}var t0=performance.now(),D=1600;
    (function st(t){var p=Math.min(1,(t-t0)/D);p=1-Math.pow(1-p,3);el.textContent=fmt(to*p,dec,g);if(p<1)requestAnimationFrame(st)})(t0)}
  if('IntersectionObserver' in window){var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){run();o.disconnect()}},{threshold:.4});o.observe(el)}else run();
});

/* routes map */
$$('[data-routes]').forEach(function(w){
  var tabs=$$('[role=tab]',w),panels=$$('[role=tabpanel]',w),paths=$$('.rt',w),pins=$$('.pin',w);
  paths.forEach(function(p){var L=p.getTotalLength?p.getTotalLength():1000;p.style.setProperty('--len',L)});
  function sel(k){tabs.forEach(function(t,j){t.setAttribute('aria-selected',String(j===k));t.tabIndex=j===k?0:-1});panels.forEach(function(p,j){p.hidden=j!==k});
    paths.forEach(function(p,j){p.classList.toggle('on',j===k)});var keep=(tabs[k].getAttribute('data-pins')||'').split(' ');
    pins.forEach(function(p){p.classList.toggle('dim',keep.indexOf(p.getAttribute('data-k'))<0)})}
  tabs.forEach(function(t,k){t.addEventListener('click',function(){sel(k)});t.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'||e.key==='ArrowRight'){var n=(k+(e.key==='ArrowLeft'?1:-1)+tabs.length)%tabs.length;tabs[n].focus();sel(n)}})});
  setTimeout(function(){sel(0)},400);
});

/* event status by today's date */
$$('[data-from]').forEach(function(el){
  var f=new Date(el.getAttribute('data-from')+'T00:00:00'),t=new Date((el.getAttribute('data-to')||el.getAttribute('data-from'))+'T23:59:59'),now=new Date(),s=el.querySelector('.status');
  if(!s)return;if(now<f){s.textContent='قادم';s.className='status soon'}else if(now>t){s.textContent='انتهى';s.className='status past'}else{s.textContent=el.hasAttribute('data-approx')?'في موسمه تقريبًا':'جارٍ الآن';s.className='status now'}
});

/* film strip drag */
$$('.film').forEach(function(f){var down=false,x=0,sl=0;
  f.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;x=e.clientX;sl=f.scrollLeft;f.style.scrollSnapType='none'});
  window.addEventListener('pointermove',function(e){if(down)f.scrollLeft=sl-(e.clientX-x)});
  window.addEventListener('pointerup',function(){if(down){down=false;f.style.scrollSnapType=''}})});
})();

/* navigation patterns (22 Dec 2026): bottom bar, back to top, chapter wheel, rails */
(function(){
var d=document,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function up(){window.scrollTo({top:0,behavior:rm?'auto':'smooth'})}
var P='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="',E='" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var page=(location.pathname.split('/').pop()||'index.html');
var bar=d.createElement('nav');bar.className='bbar';bar.setAttribute('aria-label','وصول سريع');
bar.innerHTML='<a href="routes.html">'+P+'M6 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6 17V9a3 3 0 0 1 3-3h7M18 7v8a3 3 0 0 1-3 3H9'+E+'المسارات</a>'+
 '<a href="eat.html">'+P+'M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9zM17 11h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3'+E+'وين تاكل</a>'+
 '<a href="products.html">'+P+'M5 8h14l-1.2 11.2A2 2 0 0 1 15.8 21H8.2a2 2 0 0 1-2-1.8zM9 8V6a3 3 0 0 1 6 0v2'+E+'منتجات</a>'+
 '<button type="button" class="totop" aria-label="للأعلى" tabindex="-1">'+P+'M12 19V5M6 11l6-6 6 6'+E+'</button>';
[].forEach.call(bar.querySelectorAll('a'),function(a){if(a.getAttribute('href')===page)a.setAttribute('aria-current','page')});
d.body.appendChild(bar);
var tt=bar.querySelector('.totop');tt.addEventListener('click',up);
function tog(){var s=window.scrollY>600;tt.classList.toggle('show',s);tt.tabIndex=s?0:-1}
window.addEventListener('scroll',tog,{passive:true});tog();
var fw=d.querySelector('.foot .wrap');if(fw){var fb=d.createElement('button');fb.type='button';fb.className='foot-top';fb.innerHTML=P+'M12 19V5M6 11l6-6 6 6'+E+'للأعلى';fb.addEventListener('click',up);var c=d.createElement('div');c.appendChild(fb);fw.appendChild(c)}

var wh=d.querySelector('.wheel');
if(wh){var bl=wh.closest('.wheel-block'),bs=[].slice.call(wh.querySelectorAll('.wb')),it=[].slice.call(bl.querySelectorAll('.wdata li')),dt=[].slice.call(bl.querySelectorAll('.wdots i')),n=bs.length,cur=0,turns=0;
 var $=function(s){return bl.querySelector(s)};
 function sel(i){var prev=cur;i=(i%n+n)%n;var step=i-prev;if(step>n/2)step-=n;if(step<-n/2)step+=n;turns+=step;cur=i;
  wh.style.setProperty('--rot',(turns*360/n)+'deg');
  bs.forEach(function(b,k){b.setAttribute('aria-pressed',k===i?'true':'false')});
  var li=it[i];$('[data-wn]').textContent=li.dataset.n;$('[data-wt]').textContent=li.dataset.t;$('[data-wcn]').textContent=li.dataset.n;$('[data-wct]').textContent=li.dataset.t;$('[data-wcd]').textContent=li.textContent;
  var a=$('[data-wcl]');a.setAttribute('href',li.dataset.h);
  dt.forEach(function(x,k){x.className=k===i?'on':(k<i?'past':'')})}
 bs.forEach(function(b,k){b.addEventListener('click',function(){sel(k)});b.addEventListener('keydown',function(e){var m={ArrowLeft:1,ArrowDown:1,ArrowRight:-1,ArrowUp:-1}[e.key];if(m){e.preventDefault();sel(cur+m);bs[cur].focus()}})});
 [].forEach.call(bl.querySelectorAll('[data-wstep]'),function(b){b.addEventListener('click',function(){sel(cur+(+b.dataset.wstep))})});
 sel(0)}

[].forEach.call(d.querySelectorAll('[data-rail]'),function(b){var r=d.getElementById(b.dataset.rail);if(!r)return;
 b.addEventListener('click',function(){var w=(r.firstElementChild?r.firstElementChild.getBoundingClientRect().width:260)+14;r.scrollBy({left:-(+b.dataset.dir)*w,behavior:rm?'auto':'smooth'})})});
[].forEach.call(d.querySelectorAll('.nv-rail'),function(r){r.addEventListener('keydown',function(e){if(e.target!==r)return;var m={ArrowLeft:1,ArrowRight:-1}[e.key];if(m){e.preventDefault();var w=(r.firstElementChild?r.firstElementChild.getBoundingClientRect().width:260)+14;r.scrollBy({left:-m*w,behavior:rm?'auto':'smooth'})}})});
})();

/* صُنع في الأحساء (24 Dec 2026): links on pages whose static menu predates the chapter, and the festival countdown */
(function(){
var d=document,N='صُنع في الأحساء';
if(!d.querySelector('.menu a[href="products.html"]')){
 var ab=d.querySelector('.menu ol a[href="about.html"]');
 if(ab){var li=ab.parentNode,nl=d.createElement('li');nl.style.setProperty('--i','13');
  nl.innerHTML='<a href="products.html"><span>13</span>'+N+'<small>منتجات بفكرة جديدة</small></a>';
  li.parentNode.insertBefore(nl,li);li.style.setProperty('--i','14');var sp=ab.querySelector('span');if(sp)sp.textContent='14'}}
if(!d.querySelector('.foot a[href="products.html"]')){
 var fa=d.querySelector('.foot ul a[href="about.html"]');
 if(fa){var fl=d.createElement('li');fl.innerHTML='<a href="products.html">'+N+'</a>';fa.parentNode.parentNode.insertBefore(fl,fa.parentNode)}}
if(!d.querySelector('.top nav a[href="products.html"]')){
 var ea=d.querySelector('.top nav a[href="eat.html"]');
 if(ea){var na=d.createElement('a');na.href='products.html';na.textContent=N;ea.parentNode.insertBefore(na,ea.nextSibling)}}
var f=d.querySelector('[data-fest]');
if(f){var t=Date.parse(f.dataset.fest),now=Date.now(),day=864e5;
 if(!isNaN(t)){var left=Math.ceil((t-now)/day);
  if(left>10)f.textContent='يفتح للزوار 28 ديسمبر، باقي '+left+' يومًا';else if(left>2)f.textContent='يفتح للزوار 28 ديسمبر، باقي '+left+' أيام';
  else if(left===2)f.textContent='يفتح للزوار 28 ديسمبر، باقي يومين';
  else if(left===1)f.textContent='يفتح للزوار بكرة، 28 ديسمبر';
  else if(now-t<42*day)f.textContent='المهرجان قائم الحين في قرية النخيل';
  else f.textContent='دورة 2027 انتهت، وتابع موعد الدورة الجاية';}}
})();

/* >>> رحلتك (trip.html): روابط في كل الصفحات، والوصول لبطاقة المكان، وزر «يناسب رحلتي» في فلاتر المعالم ووين تاكل */
(function(){
var d=document,N='رحلتك',page=(location.pathname.split('/').pop()||'index.html');
/* رابط مشارك يفتح على الرئيسية: حوّله لصفحة الرحلة */
function fwd(){if(/^#trip(-|$)/.test(location.hash)&&!d.getElementById('picker'))location.replace('trip.html'+location.hash)}
fwd();window.addEventListener('hashchange',fwd);
var ol=d.querySelector('.menu ol');
if(ol&&!ol.querySelector('a[href="trip.html"]')){var li=d.createElement('li');li.className='m-tour';li.style.setProperty('--i','1');li.innerHTML='<a href="trip.html"'+(page==='trip.html'?' aria-current="page"':'')+'><span>✦</span>'+N+'<small>فصّل زيارتك على مزاجك</small></a>';ol.insertBefore(li,ol.children[1]||null)}
var fu=d.querySelector('.foot ul');if(fu&&!fu.querySelector('a[href="trip.html"]')){var fl=d.createElement('li');fl.innerHTML='<a href="trip.html">'+N+'</a>';fu.insertBefore(fl,fu.children[1]||null)}
var nav=d.querySelector('.top nav');if(nav&&!nav.querySelector('a[href="trip.html"]')){var na=d.createElement('a');na.href='trip.html';na.className='n-trip';na.textContent=N;if(page==='trip.html')na.setAttribute('aria-current','page');nav.insertBefore(na,nav.firstChild)}
var bb=d.querySelector('.bbar');if(bb&&!bb.querySelector('a[href="trip.html"]')){var ba=d.createElement('a');ba.href='trip.html';if(page==='trip.html')ba.setAttribute('aria-current','page');
 ba.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'+N;bb.insertBefore(ba,bb.firstChild)}
/* #n… يوصل لبطاقة ما لها معرّف، من اسمها */
function nh(t){t=t.replace(/\s+/g,' ').trim();var h=5381;for(var i=0;i<t.length;i++)h=(Math.imul(h,33)^t.charCodeAt(i))>>>0;return'n'+h.toString(36)}
function jump(){var k=location.hash.slice(1);if(!/^n[0-9a-z]{4,7}$/.test(k)||d.getElementById(k))return;
 var e=[].filter.call(d.querySelectorAll('main h2,main h3,main b,main .kick'),function(x){return nh(x.textContent)===k})[0];if(!e)return;
 var c=e.closest('article,.rcard,.step,section')||e;if(c.classList.contains('rcard'))c.setAttribute('aria-expanded','true');c.classList.add('in');
 setTimeout(function(){c.scrollIntoView({block:c.offsetHeight>innerHeight*.8?'start':'center'});c.classList.add('hit')},120)}
jump();window.addEventListener('hashchange',jump);
/* زر الفلتر */
var boxes=d.querySelectorAll('[data-filter]');
if(boxes.length&&!d.getElementById('picker')){var sv='';try{sv=localStorage.getItem('ahsa-trip')||''}catch(e){}
 var has=/^trip-/.test(sv);
 [].forEach.call(boxes,function(box){var id=box.getAttribute('data-filter'),grid=d.getElementById(id),all=box.querySelector('[data-v=all]');if(!grid||!all)return;
  if(!has){var a=d.createElement('a');a.className='f-trip';a.href='trip.html';a.textContent='✦ فلترها على مزاجك';box.appendChild(a);return}
  var b=d.createElement('button');b.type='button';b.className='f-trip';b.textContent='✦ يناسب رحلتي';b.setAttribute('aria-pressed','false');all.insertAdjacentElement('afterend',b);
  var msg=d.createElement('p');msg.className='f-msg';msg.hidden=true;box.insertAdjacentElement('afterend',msg);
  function off(){b.setAttribute('aria-pressed','false');msg.hidden=true}
  box.addEventListener('click',function(e){var t=e.target.closest('button');if(t&&t!==b)off()});
  var q=d.querySelector('[data-search="'+id+'"]');if(q)q.addEventListener('input',off);
  b.addEventListener('click',function(){load(function(A){var s=A.saved();if(!s)return;s.at=[];all.click();var r=A.match(s),ok={},n=0;if(!r.off.length)r.list.forEach(function(p){if(p.key)ok[p.key]=1});
   [].forEach.call(grid.querySelectorAll('[data-cat]'),function(c){var h=c.querySelector('h3'),k=c.getAttribute('data-panel')?'p:'+c.getAttribute('data-panel'):'h:'+(h?h.textContent.replace(/\s+/g,' ').trim():''),y=!!ok[k];c.hidden=!y;if(y)n++});
   [].forEach.call(box.querySelectorAll('button'),function(x){x.setAttribute('aria-pressed',String(x===b))});
   var cn=d.querySelector('[data-count="'+id+'"]');if(cn)cn.textContent=n;
   msg.hidden=false;msg.innerHTML=(n?'هذي اللي تناسب اختياراتك.':'ما فيه شي هنا يناسب اختياراتك.')+' <a href="trip.html">غيّر اختياراتك</a>'})})});
 var wait;function load(f){if(window.AHSA&&AHSA.match)return f(AHSA);if(wait)return wait.push(f);wait=[f];var x=d.createElement('script');x.src='js/trip-data.js';x.onload=function(){wait.forEach(function(g){g(AHSA)});wait=null};x.onerror=function(){wait=null};d.head.appendChild(x)}}
})();
/* <<< رحلتك */
