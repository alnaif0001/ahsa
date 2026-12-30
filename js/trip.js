/* صفحة «رحلتك» */
(function(){
'use strict';
var A=window.AHSA,d=document,$=function(s,r){return(r||d).querySelector(s)},$$=function(s,r){return[].slice.call((r||d).querySelectorAll(s))};
if(!A||!$('#picker'))return;
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,PAGE=8;
var s=A.blank(),cur=null,more=PAGE;
function esc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function ic(p,w){return'<svg viewBox="0 0 24 24" width="'+(w||18)+'" height="'+(w||18)+'" aria-hidden="true"><path d="'+p+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
var PIN='M12 21s7-6 7-11.5a7 7 0 1 0-14 0C5 15 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',SWAP='M4 9h13l-3-3M20 15H7l3 3',BOOK='M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM8 9h7M8 13h7';

/* ---- قراءة الاختيارات وعرضها ---- */
function sync(){
 $$('[data-w]').forEach(function(b){b.setAttribute('aria-pressed',String(s.w===b.dataset.w))});
 $$('[data-i]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.i==='k'?s.k:s.i.indexOf(b.dataset.i)>-1))});
 $$('[data-v2]').forEach(function(b){b.setAttribute('aria-pressed',String(s.v===b.dataset.v2))});
 $$('[data-d]').forEach(function(b){b.setAttribute('aria-pressed',String(!s.t&&s.d===b.dataset.d))});
 $$('[data-z]').forEach(function(b){b.setAttribute('aria-pressed',String(s.z.indexOf(b.dataset.z)>-1))});
 $$('[data-t]').forEach(function(b){b.setAttribute('aria-pressed',String(s.t===b.dataset.t))});
 $$('[data-io]').forEach(function(b){b.setAttribute('aria-pressed',String(s.io===b.dataset.io))});
 $$('[data-f]').forEach(function(b){b.setAttribute('aria-pressed',String(s[b.dataset.f]))});
 var n=s.z.length+(s.t?1:0)+(s.io?1:0)+(s.low?1:0)+(s.acc?1:0),c=$('#fcount');c.textContent=n||'';c.hidden=!n;$('#clearf').hidden=!n;$('#reset').hidden=!A.chosen(s);
}
function say(t){var e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(say.t);say.t=setTimeout(function(){e.classList.remove('on')},3600)}
var IN={t:'تراث',a:'أكل',q:'قهوة',s:'تسوق',n:'طبيعة',h:'حرف',c:'تصوير'},ZN={kut:'الكوت والقيصرية',hof:'باقي الهفوف',mub:'المبرز',east:'القارة وشرق الواحة',north:'شمال الواحة',sea:'العقير'};
var FN={v:'أول زيارة أو أعرفها',d:'فاتح الحين',t:'وقت اليوم',io:'داخلي أو في الهوا',low:'خفيف على الجيب',z:'المنطقة',i:'الاهتمامات'};
function list(a){return a.length<2?a.join(''):a.slice(0,-1).join('، ')+' و'+a[a.length-1]}
function title(){var t=s.t?{m:'صبح',l:'ظهر',a:'عصر',n:'ليلة'}[s.t]:{now:'مشوار الحين',half:'نص يوم',day:'يوم كامل',two:'يومين'}[s.d];
 return t+({s:' لوحدك',d:' لكم الاثنين',f:' مع العائلة',b:' مع أصحابك',p:' مع الوالدين'}[s.w]||' في الأحساء')}
function sub(){var q=cur.q;var i=q.i.map(function(x){return IN[x]}),o=i.length?list(i):(s.k?'':'شوي من كل شي');if(q.v)o+=(o?'، ':'')+(q.v==='n'?'لأول زيارة':'أماكن ما يعرفها كثير');if(s.k)o+=(o?'، و':'')+'كل محطة تناسب الأطفال';if(q.z.length)o+=(o?'، في ':'')+list(q.z.map(function(z){return ZN[z]}));return o}

/* ---- البطاقات ---- */
function badge(p){return p.il===1?'صورة توضيحية':p.il===2?'المعلم القريب':p.img.indexOf('art/')===0?'رسم':''}
function credit(p){if(!p.cr)return'';var l=p.cr[1].map(function(x){return'<a href="'+esc(x[1])+'">'+esc(x[0])+'</a>'}).join(' · ');return'<small class="tcr">'+(p.il?'الصورة: '+esc(p.alt)+'. ':'')+'تصوير '+esc(p.cr[0])+(l?' · '+l:'')+'</small>'}
function im(p){var b=badge(p);return'<img src="'+esc(p.img)+'" alt="'+esc(p.alt)+'" loading="lazy" decoding="async" width="600" height="450">'+(b?'<i>'+b+'</i>':'')}
function acts(p){return'<div class="ta"><a href="'+esc(p.href)+'">'+ic(BOOK)+'حكايته</a>'+(p.map?'<a href="'+esc(p.map)+'">'+ic(PIN)+'الخريطة</a>':'')+'</div>'}
function stop(o,dn,n){var p=o.p;return'<li class="stop" data-id="'+p.id+'"><div class="st-im">'+im(p)+'</div><div class="st-b"><div class="st-h"><span class="st-t">'+esc(o.slot.label)+'</span>'+(o.via?'<span class="st-v">على الطريق</span>':'')+'<button type="button" class="tsw" data-swap="'+dn+'-'+n+'" aria-label="بدّل '+esc(p.n)+'">'+ic(SWAP)+'بدّلها</button></div><h3>'+esc(p.n)+'</h3><span class="tar">'+esc(p.ar)+'</span><p class="twhy">'+esc(A.why(p,s,o.slot.t))+'</p>'+(p.w?'<p class="twn">'+esc(p.w)+'</p>':'')+
 acts(p)+credit(p)+'</div></li>'}
function card(p){return'<article class="tcard" data-id="'+p.id+'"><div class="tc-im">'+im(p)+'</div><div class="tc-b"><h3>'+esc(p.n)+'</h3><span class="tar">'+esc(p.ar)+'</span><p class="twhy">'+esc(A.why(p,s,s.t))+'</p>'+(p.w?'<p class="twn">'+esc(p.w)+'</p>':'')+acts(p)+credit(p)+'</div></article>'}

function ids(){var o=[];cur.days.forEach(function(x){x.forEach(function(y){o.push(y.p.id)})});return o}
function plan(){cur=A.plan(s);var n=ids().length;
 if(s.at.length===n){var k=0;cur.days.forEach(function(x){x.forEach(function(y){var q=A.by[s.at[k++]];if(q&&(!q.prod||A.prod())){y.p=q;y.via=cur.q.i.length>0&&!q.i.some(function(z){return cur.q.i.indexOf(z)>-1})}})})}else s.at=[]}
function render(){plan();var L=cur.res.list,off=cur.res.off,used=ids(),rest=L.filter(function(p){return used.indexOf(p.id)<0}),total=L.length;
 $('#ptitle').textContent=title();$('#psub').textContent=sub();
 var note=$('#near');
 if(!L.length){note.hidden=false;note.innerHTML='<b>ما لقينا مكان يجمع كل اختياراتك.</b> جرّبوا تشيلون فلتر أو اثنين.'}
 else if(off.length){note.hidden=false;note.innerHTML='<b>ما فيه مكان يجمع كل اختياراتك.</b> هذي أقرب النتائج بعد ما شلنا: '+esc(list(off.map(function(x){return FN[x]})))+'.'}
 else note.hidden=true;
 $('#days').innerHTML=cur.days.map(function(x,dn){return(cur.days.length>1&&x.length?'<h3 class="tday">'+(dn?'اليوم الثاني':'اليوم الأول')+'</h3>':'')+'<ol class="stops">'+x.map(function(o,n){return stop(o,dn,n)}).join('')+'</ol>'}).join('');
 $('#share').hidden=!used.length;
 $('#rtitle').textContent=rest.length?(used.length?'و':'')+A.num(rest.length,'مكان واحد غيرها','مكانين غيرها','أماكن غيرها','مكان غيرها')+(off.length?' قريبة من طلبك':' على مزاجك'):'';
 $('#more-sec').hidden=!rest.length;
 $('#grid').innerHTML=rest.slice(0,more).map(card).join('');
 var mb=$('#morebtn'),left=rest.length-more;mb.hidden=left<=0;mb.textContent='ورّني '+A.num(Math.min(left,PAGE),'مكان واحد زيادة','مكانين زيادة','أماكن زيادة','مكان زيادة');
 $('#famnote').hidden=s.w!=='f';$('#parnote').hidden=s.w!=='p';
 var nw=cur.q.d==='now',u=nw?A.unknown(s):0;$('#dayn').hidden=nw;$('#nown').hidden=!nw;
 if(nw)$('#nown').textContent='غالبًا فاتحة الحين حسب أوقاتها المنشورة. بعض المحلات توقف وقت الصلاة، فتأكد من الخريطة قبل ما تتحرك.'+(u?' وفيه '+A.num(u,'مكان واحد','مكانين','أماكن','مكان')+' ما نعرف وقتها فما عرضناها.':'');
 $('#gocount').textContent=off.length||!L.length?'أقرب النتائج':A.num(total,'مكان واحد','مكانين','أماكن','مكان');
 events();links();sync();
}
/* ---- الحين في الأحساء ---- */
function events(){var now=Date.now(),l=A.events.filter(function(e){return now>=Date.parse(e.from+'T00:00:00+03:00')&&now<=Date.parse(e.to+'T23:59:59+03:00')&&(!s.i.length||e.i.some(function(x){return s.i.indexOf(x)>-1}))}).slice(0,3);
 $('#now').hidden=!l.length;$('#nowlist').innerHTML=l.map(function(e){return'<li><a href="new.html"><b>'+esc(e.n)+'</b><span>'+esc(e.p)+'</span><small>'+esc(e.w)+'</small></a></li>'}).join('')}
/* ---- المشاركة ---- */
function url(){return A.site+'#'+A.hash(s,ids())}
function live(){return cur.q.d==='now'}
function text(){var k=1;return'رحلتنا في الأحساء: '+title()+'\n'+cur.days.map(function(x,n){return(cur.days.length>1?(n?'اليوم الثاني':'اليوم الأول')+'\n':'')+x.map(function(o){return(k++)+'. '+o.slot.label+': '+o.p.n}).join('\n')}).join('\n')+'\n'+url()}
function links(){$('#wa').href='https://wa.me/?text='+encodeURIComponent(text());$('#lnk').value=url()}
$('#copy').addEventListener('click',function(){var t=$('#lnk');function man(){t.hidden=false;t.focus();t.select();say('حدّد الرابط وانسخه')}
 try{navigator.clipboard.writeText(url()).then(function(){say('نسخنا الرابط، الصقه وين ما تبي')},man)}catch(e){man()}});

/* ---- الاختيار ---- */
function keep(){var h=A.hash(s,s.at);A.save(s);try{history.replaceState(null,'','#'+h)}catch(e){}}
function changed(){s.at=[];more=PAGE;keep();render()}
function tog(a,v){var n=a.indexOf(v);if(n<0)a.push(v);else a.splice(n,1)}
d.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var x=b.dataset;
 if(x.w){s.w=s.w===x.w?'':x.w;if(s.k&&s.w!=='f'){s.k=false;say('شلنا «أماكن لأطفالي» لأنك اخترت بدون العائلة')}changed()}
 else if(x.v2){s.v=s.v===x.v2?'':x.v2;changed()}
 else if(x.i){if(x.i==='k'){s.k=!s.k;if(s.k&&s.w!=='f'){s.w='f';say('حوّلناها «مع عائلتي» لأن معكم أطفال')}}else tog(s.i,x.i);changed()}
 else if(x.d){s.d=x.d;if(s.t){s.t='';say('شلنا وقت اليوم عشان نرتّب لك '+{now:'مشوار الحين',half:'نص يوم',day:'اليوم كامل',two:'اليومين'}[x.d])}changed()}
 else if(x.z){tog(s.z,x.z);changed()}
 else if(x.t){s.t=s.t===x.t?'':x.t;if(s.t&&s.d==='now')s.d='day';changed()}
 else if(x.io){s.io=s.io===x.io?'':x.io;changed()}
 else if(x.f){s[x.f]=!s[x.f];changed()}
 else if(x.swap)swap(x.swap);
 else if(b.id==='clearf'){s.z=[];s.t='';s.io='';s.low=s.acc=false;changed()}
 else if(b.id==='reset'){s=A.blank();changed();$('#picker').scrollIntoView({behavior:RM?'auto':'smooth'})}
 else if(b.id==='morebtn'){var f=more;more+=PAGE;render();var c=$$('#grid .tcard')[f];if(c){c.tabIndex=-1;c.focus({preventScroll:true})}}
});
function swap(k){var a=k.split('-'),dn=+a[0],n=+a[1],day=cur.days[dn],o=day[n],key=dn+'/'+n;swap.seen=swap.seen||{};var seen=swap.seen[key]=swap.seen[key]||[];seen.push(o.p.id);
 var side=day[n-1]||day[n+1],all=A.alts(s,o.slot,ids(),side?side.p.z:'',day[n-1]&&day[n-1].p),l=all.filter(function(p){return seen.indexOf(p.id)<0});
 if(!l.length){swap.seen[key]=[];l=all}
 if(!l.length){say('ما لقينا بديل بنفس اختياراتك لهذا الوقت');return}
 o.p=l[0];s.at=ids();keep();render();var li=$$('#days .stop')[s.at.indexOf(l[0].id)];if(li){li.classList.add('fresh');var b=$('[data-swap]',li);b&&b.focus({preventScroll:true})}say('بدّلناها بـ'+l[0].n)}

/* ---- الشريط السفلي ---- */
var go=$('#go'),pl=$('#plan');go.addEventListener('click',function(e){e.preventDefault();pl.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})});
function bar(){var r=pl.getBoundingClientRect(),on=r.top>window.innerHeight*.55;d.body.classList.toggle('picking',on)}
window.addEventListener('scroll',bar,{passive:true});window.addEventListener('resize',bar);

/* «الحين» يختفي في رمضان والعيدين، ولو صارت الأوقات اللي عندنا قديمة */
var NOW=A.fresh(A.clock());$('#nowb').hidden=!NOW;
(function(){var m=new Date(A.clock()+108e5).getUTCMonth()+1;$('#szn').textContent=m>=10||m<=3?'هالأشهر أحلى وقت للهوا الطلق':m>=5&&m<=9?'هالأشهر حر، خلّها تحت سقف':''})();
d.addEventListener('visibilitychange',function(){if(!d.hidden&&s.d==='now'){s.at=[];render()}});
function boot(){var h=A.parse(location.hash)||A.saved();if(h)s=h;if(!NOW&&s.d==='now')s.d='day';more=PAGE;if(s.z.length||s.t||s.io||s.low||s.acc)$('#fine').open=true;render();bar()}
window.addEventListener('hashchange',function(){if(/^#trip/.test(location.hash)&&location.hash!=='#'+A.hash(s,s.at)){boot()}});
boot();
})();
