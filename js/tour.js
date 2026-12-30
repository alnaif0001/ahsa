/* جواز الأحساء: passport, missions, stamps, badges. Progress stays in this browser (localStorage). */
(function(){
'use strict';
var d=document,dataEl=d.getElementById('tour-data');if(!dataEl)return;
var D=JSON.parse(dataEl.textContent),ST=D.st,byId={};ST.forEach(function(s){byId[s.id]=s});
var TOTAL=ST.length+1,KEY='ahsa-tour-v1',RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,r){return (r||d).querySelector(s)}function $$(s,r){return [].slice.call((r||d).querySelectorAll(s))}

/* ---------- state ---------- */
var S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
S=S&&typeof S==='object'?S:{};['stamps','field','tries'].forEach(function(k){if(!S[k]||typeof S[k]!=='object')S[k]={}});
if(!Array.isArray(S.days))S.days=[];if(!Array.isArray(S.seen))S.seen=[];
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function today(){var t=new Date();return t.getFullYear()+'-'+(t.getMonth()+1)+'-'+t.getDate()}
function touch(){var t=today();if(S.days.indexOf(t)<0)S.days.push(t)}

/* ---------- words ---------- */
var MON=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function dstr(iso){var t=new Date(iso);if(isNaN(t))t=new Date();return t.getDate()+' '+MON[t.getMonth()]+' '+t.getFullYear()}
function nStamps(n){return n===1?'ختم واحد':n===2?'ختمين':n<=10?n+' أختام':n+' ختمًا'}

/* ---------- drawing ---------- */
var IC={
 fort:'M4 36V16h6v-6h6v6h8v-6h6v6h6v20zM16 36v-9a4 4 0 0 1 8 0v9',
 dome:'M6 36V22h28v14M10 22a10 10 0 0 1 20 0M20 12V6M17 8.5h6M3 36h34',
 arches:'M3 34h34M5 34V21a5 5 0 0 1 10 0v13M15 34V21a5 5 0 0 1 10 0v13M25 34V21a5 5 0 0 1 10 0v13M3 13h34',
 house:'M5 36V16l15-9 15 9v20zM15 36V25h10v11M10 18h20',
 gate:'M5 36V13q15-9 30 0v23M13 36V23a7 7 0 0 1 14 0v13M5 19h30',
 mountain:'M2 34l10-16 6 7 8-14 12 23zM16 34a4 4 0 0 1 8 0',
 jar:'M14 6h12M16 6c0 5-8 6-8 15 0 8 5 13 12 13s12-5 12-13c0-9-8-10-8-15M9 19h22',
 palm:'M20 36V16M20 16c-4-5-10-6-15-4M20 16c4-5 10-6 15-4M20 16c-5-1-10 2-12 7M20 16c5-1 10 2 12 7M20 16c0-5-3-9-6-11M14 36h12',
 spring:'M5 29c4-3 8-3 12 0s8 3 12 0 4-2 6-1M5 35c4-3 8-3 12 0s8 3 12 0 4-2 6-1M20 22V7M14 12l6-6 6 6',
 tree:'M20 36V24M20 24c-8 0-12-5-12-10a8 8 0 0 1 12-7 8 8 0 0 1 12 7c0 5-4 10-12 10zM14 36h12',
 star:'M20 4l4.6 10 10.4 1.2-7.8 7.2 2.2 10.6-9.4-5.4-9.4 5.4 2.2-10.6L5 15.2 15.4 14z',
 target:'M20 4a16 16 0 1 0 0 32 16 16 0 0 0 0-32zM20 11a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM20 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4z'
};
var INK=['#8e1c1c','#0f3d2e','#16958f','#8a5d3b'];
function hash(s){var h=7;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%9973;return h}
function frame(shape,r){
 if(shape==='oct'){var p=[];for(var i=0;i<8;i++){var a=Math.PI/8+i*Math.PI/4;p.push((60+r*Math.cos(a)).toFixed(1)+','+(60+r*Math.sin(a)).toFixed(1))}return '<polygon points="'+p.join(' ')+'"/>'}
 if(shape==='rect'){var o=60-r;return '<rect x="'+o+'" y="'+(o+6)+'" width="'+(2*r)+'" height="'+(2*r-12)+'" rx="'+(r/5)+'"/>'}
 return '<circle cx="60" cy="60" r="'+r+'"/>'}
function stampSVG(id,name,icon,shape,date){
 var h=hash(id),ink=INK[h%INK.length],fs=name.length>13?11:name.length>9?13:15.5;
 return '<svg class="stamp" viewBox="0 0 120 120" role="img" aria-label="ختم '+name+'"><g transform="rotate('+((h%25)-12)+' 60 60)"><g filter="url(#ink)" fill="none" stroke="'+ink+'" stroke-linejoin="round" stroke-linecap="round">'+
  '<g stroke-width="4">'+frame(shape,54)+'</g><g stroke-width="1.4" stroke-dasharray="'+(h%2?'3 3':'1 0')+'">'+frame(shape,47)+'</g>'+
  '<text x="60" y="'+(shape==='rect'?27:24)+'" text-anchor="middle" font-size="9.5" fill="'+ink+'" stroke="none">جواز الأحساء</text>'+
  '<g transform="translate(43 30) scale(.85)" stroke-width="2.6">'+'<path d="'+(IC[icon]||IC.star)+'"/></g>'+
  '<text x="60" y="'+(shape==='rect'?84:82)+'" text-anchor="middle" font-size="'+fs+'" fill="'+ink+'" stroke="none">'+name+'</text>'+
  (date?'<text class="sd" x="60" y="'+(shape==='rect'?97:96)+'" text-anchor="middle" font-size="8" fill="'+ink+'" stroke="none">'+date+'</text>':'')+
 '</g></g></svg>'}
function badgeSVG(icon,c){
 var p=[];for(var i=0;i<6;i++){var a=-Math.PI/2+i*Math.PI/3;p.push((50+42*Math.cos(a)).toFixed(1)+','+(50+42*Math.sin(a)).toFixed(1))}
 return '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M30 78l-8 18 12-4 6 10 6-20M70 78l8 18-12-4-6 10-6-20" fill="'+c+'" opacity=".85"/><polygon points="'+p.join(' ')+'" fill="#f0c75e" stroke="'+c+'" stroke-width="5"/><polygon points="'+p.join(' ')+'" fill="none" stroke="#fff8ea" stroke-width="1.5" transform="translate(50 50) scale(.8) translate(-50 -50)"/><g transform="translate(30 30)" fill="none" stroke="'+c+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="'+IC[icon]+'"/></g></svg>'}

/* ---------- counts ---------- */
function count(){var n=S.stamps.welcome?1:0;ST.forEach(function(s){if(S.stamps[s.id])n++});return n}
function routeLeft(r){return ST.filter(function(s){return s.r===r&&!S.stamps[s.id]}).length}
function routeName(r){for(var i=0;i<D.routes.length;i++)if(D.routes[i].id===r)return D.routes[i];return {}}
function firsts(){var n=0;ST.forEach(function(s){if(S.stamps[s.id]&&S.stamps[s.id].mission)n++});return n}
function palms(){var n=0;ST.forEach(function(s){if(S.field[s.id])n++});return n}
function level(n){var t='ما بدأت بعد';D.levels.forEach(function(l){if(n>=l[0])t=l[1]});return t}
function nextLevel(n){for(var i=0;i<D.levels.length;i++)if(n<D.levels[i][0])return D.levels[i];return null}

/* ---------- render ---------- */
var pass=$('[data-pass]'),ring=$('[data-ring]');
function slotFill(id,press){var li=$('[data-slot="'+id+'"]');if(!li)return;var st=id==='welcome'?{name:'الوصول',icon:'star',shape:'circle'}:byId[id];
 var e=li.querySelector('.sl-e'),old=e.querySelector('svg');if(old)old.remove();
 e.insertAdjacentHTML('beforeend',stampSVG(id,st.name,st.icon,st.shape,dstr(S.stamps[id].d)));li.classList.add('on');
 if(press&&!RM){li.classList.remove('press');void li.offsetWidth;li.classList.add('press')}}
function nextLine(){
 var n=count();if(!S.stamps.welcome)return 'افتح الجواز وخذ أول ختم.';
 if(n>=TOTAL)return 'ختمت الجواز كامل. أنت حساوي فخري.';
 var cur=S.route||D.routes[0].id,best=null;
 D.routes.forEach(function(r){var l=routeLeft(r.id);if(l>0&&(best===null||(r.id===cur&&l<=best.l)||l<best.l))best={r:r,l:l}});
 var t='باقي لك '+nStamps(best.l)+' على '+best.r.badge+'.';
 var nl=nextLevel(n);if(nl&&nl[0]-n<=3&&nl[0]-n<best.l)t='باقي لك '+nStamps(nl[0]-n)+' على رتبة «'+nl[1]+'».';
 return t}
function ui(){
 var n=count();
 $('[data-cnt]').textContent=n;$('[data-lvl]').textContent=level(n);
 ring.style.strokeDashoffset=(326.7*(1-n/TOTAL)).toFixed(1);
 $('[data-next]').textContent=nextLine();
 $('[data-palms]').textContent=palms();$('[data-days]').textContent=S.days.length;$('[data-first]').textContent=firsts();
 pass.classList.toggle('opened',!!S.stamps.welcome);
 $$('[data-open-pass]').forEach(function(b){if(b.classList.contains('btn')&&b.tagName==='A')b.textContent=S.stamps.welcome?'كمّل جولتك':'افتح جوازك'});
 $$('.rt-tab').forEach(function(t){var r=t.getAttribute('data-route'),sts=ST.filter(function(s){return s.r===r}),got=sts.filter(function(s){return S.stamps[s.id]}).length;
  $$('.rt-dots i',t).forEach(function(i,k){i.classList.toggle('on',k<got)});t.querySelector('.rt-st').textContent=got+' من '+sts.length;t.classList.toggle('done',got===sts.length)});
 $$('.lvls li').forEach(function(li){var v=+li.getAttribute('data-lv');li.classList.toggle('on',n>=v);li.classList.remove('cur')});
 var on=$$('.lvls li.on');if(on.length)on[on.length-1].classList.add('cur');
 var B={kut:!routeLeft('kut'),qarah:!routeLeft('qarah'),north:!routeLeft('north'),first:firsts()>=5,field:palms()>=10};
 function rc(r){var t=ST.filter(function(s){return s.r===r}).length;return [t-routeLeft(r),t]}
 var P={kut:rc('kut'),qarah:rc('qarah'),north:rc('north'),first:[Math.min(firsts(),5),5],field:[Math.min(palms(),10),10]};
 $$('.bdg').forEach(function(b){var k=b.getAttribute('data-b'),ok=B[k];b.classList.toggle('on',ok);b.querySelector('.bdg-s').textContent=ok?'حصلت عليها':P[k][0]+' من '+P[k][1]});
 $$('.trail li').forEach(function(li){li.classList.toggle('on',!!S.stamps[li.getAttribute('data-tr')]);li.classList.remove('nx')});
 D.routes.forEach(function(r){var nx=ST.filter(function(s){return s.r===r.id&&!S.stamps[s.id]})[0];if(nx){var li=$('[data-tr="'+nx.id+'"]');if(li)li.classList.add('nx')}});
 tracker();
}
function cardDone(card,animate){var id=card.getAttribute('data-st'),st=byId[id],rec=S.stamps[id];card.classList.add('got');
 var b=card.querySelector('[data-do]');if(b){b.disabled=true;b.textContent='انختمت'}
 var f=card.querySelector('.ms-f');f.className='ms-f good';f.textContent='انختم يوم '+dstr(rec.d)+(rec.mission?'، من الأحساء ثلاثي الأبعاد.':'.');
 var sp=card.querySelector('.st-stamp');sp.innerHTML=stampSVG(id,st.name,st.icon,st.shape,'');sp.style.setProperty('--rot',((hash(id)%17)-8)+'deg')}

/* next mission chip */
var tn=$('[data-tnext]');
function tracker(){if(!tn)return;var n=count();if(!S.stamps.welcome||n>=TOTAL){tn.hidden=true;return}
 var r=S.route&&routeLeft(S.route)?S.route:firstOpenRoute(),sts=ST.filter(function(s){return s.r===r}),nx=sts.filter(function(s){return !S.stamps[s.id]})[0];if(!nx){tn.hidden=true;return}
 tn.hidden=false;tn.setAttribute('href','#st-'+nx.id);$('[data-tn-name]',tn).textContent=nx.name;$('[data-tn-meta]',tn).textContent=routeName(r).name+' · '+(sts.indexOf(nx)+1)+' من '+sts.length}
if(tn)tn.addEventListener('click',function(e){var h=tn.getAttribute('href'),st=byId[h.slice(4)];if(!st)return;e.preventDefault();sel(st.r);$(h).scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})});

/* passport cover */
function cover(c){pass.setAttribute('data-cover',c);$$('button[data-cover]').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-cover')===c))})}
$$('button[data-cover]').forEach(function(b){b.addEventListener('click',function(){S.cover=b.getAttribute('data-cover');save();cover(S.cover)})});
cover(['palm','date','mud'].indexOf(S.cover)>-1?S.cover:'palm');

/* badge icons */
var BI={kut:['gate','#8e1c1c'],qarah:['mountain','#8a5d3b'],north:['spring','#16958f'],first:['target','#0f3d2e'],field:['palm','#4f8a5b']};
$$('.bdg').forEach(function(b){var k=b.getAttribute('data-b');b.querySelector('.bdg-i').innerHTML=badgeSVG(BI[k][0],BI[k][1])});

/* ---------- routes tabs ---------- */
var tabs=$$('.rt-tab');
function sel(r,focus){tabs.forEach(function(t){var on=t.getAttribute('data-route')===r;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;$('#rp-'+t.getAttribute('data-route')).hidden=!on;if(on&&focus)t.focus()});
 S.route=r;save();if(tn)tracker();
 $$('#rp-'+r+' .rv').forEach(function(el){el.classList.add('in')})}
tabs.forEach(function(t,k){t.addEventListener('click',function(){sel(t.getAttribute('data-route'))});
 t.addEventListener('keydown',function(e){var m={ArrowLeft:1,ArrowRight:-1}[e.key];if(m){e.preventDefault();var n=tabs[(k+m+tabs.length)%tabs.length];sel(n.getAttribute('data-route'),true)}})});
function firstOpenRoute(){for(var i=0;i<D.routes.length;i++)if(routeLeft(D.routes[i].id))return D.routes[i].id;return D.routes[0].id}
sel(S.route&&byId&&$('#rp-'+S.route)?S.route:firstOpenRoute());

/* ---------- passport open (welcome stamp: you start with one) ---------- */
function welcome(){if(S.stamps.welcome)return;S.stamps.welcome={d:new Date().toISOString(),first:true};touch();save();slotFill('welcome',true);ui()}
$$('[data-open-pass]').forEach(function(b){b.addEventListener('click',function(){setTimeout(welcome,b.tagName==='A'?450:0)})});

/* ---------- missions ---------- */
var dlg=$('#stampdlg'),cert=$('#certdlg'),lastId=null;
function pickFact(){var pool=[];D.facts.forEach(function(f,i){if(S.seen.indexOf(i)<0)pool.push(i)});if(!pool.length){S.seen=[];pool=D.facts.map(function(f,i){return i})}
 var i=pool[Math.floor(Math.random()*pool.length)];S.seen.push(i);return D.facts[i]}
function showStamp(id){
 var st=byId[id],n=count(),rDone=!routeLeft(st.r),rr=routeName(st.r);lastId=id;
 $('[data-sd-stamp]').innerHTML=stampSVG(id,st.name,st.icon,st.shape,dstr(S.stamps[id].d));
 $('[data-sd-k]').textContent=rDone?'انختم جوازك، وفزت بـ'+rr.badge:'انختم جوازك';
 $('[data-sd-t]').textContent=st.name;
 $('[data-sd-p]').textContent=n>=TOTAL?'هذا آخر ختم. جوازك كامل، وشهادتك جاهزة.':'صار عندك '+n+' من '+TOTAL+'. '+nextLine();
 var f=pickFact(),fb=$('[data-sd-fact]');$('[data-sd-ft]').textContent=f[0];$('[data-sd-fl]').setAttribute('href',f[1]);fb.hidden=false;save();
 $('[data-sd-next]').textContent=n>=TOTAL?'استلم شهادتك':(rDone?'المسار الجاي':'المحطة الجاية');
 if(dlg.showModal)dlg.showModal()}
function goNext(){
 dlg.close();if(count()>=TOTAL){openCert();return}
 var st=byId[lastId]||ST[0],r=routeLeft(st.r)?st.r:firstOpenRoute();sel(r);
 var nx=ST.filter(function(s){return s.r===r&&!S.stamps[s.id]})[0];if(nx){var el=$('#st-'+nx.id);el.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});setTimeout(function(){var b=el.querySelector('[data-do]:not(:disabled)');if(b)b.focus({preventScroll:true})},RM?0:600)}}
$('[data-sd-next]').addEventListener('click',goNext);
$$('.st').forEach(function(card){
 var id=card.getAttribute('data-st');
 if(S.stamps[id])cardDone(card);
 card.querySelector('[data-do]').addEventListener('click',function(){if(S.stamps[id])return;touch();
  if(!S.stamps.welcome){S.stamps.welcome={d:new Date().toISOString(),first:true};slotFill('welcome')}
  S.stamps[id]={d:new Date().toISOString(),first:true};S.field[id]=true;save();cardDone(card);slotFill(id,true);ui();showStamp(id)});
});

/* ---------- name, certificate, share ---------- */
var nm=$('[data-name]');nm.value=S.name||'';nm.addEventListener('input',function(){S.name=nm.value.trim().slice(0,30);save()});
function openCert(){$('[data-cd-n]').textContent=S.name||'';if(cert.showModal)cert.showModal()}
$('[data-share]').addEventListener('click',function(){
 var t=(S.name?S.name+' ':'')+'ختم جواز الأحساء كامل: '+TOTAL+' ختمًا بين الكوت والقارة وشمال الواحة. جرّب جوازك:',u=location.href.split('#')[0],ok=$('[data-share-ok]');
 function copy(){if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t+' '+u).then(function(){ok.textContent='نسخنا النص، الصقه وين ما تبي.'},function(){ok.textContent=t+' '+u})}else ok.textContent=t+' '+u}
 if(navigator.share){navigator.share({title:'جواز الأحساء',text:t,url:u}).catch(function(e){if(!e||e.name!=='AbortError')copy()})}else copy()});

/* ---------- reset (two taps) ---------- */
var rs=$('[data-reset]'),rsT=0;
rs.addEventListener('click',function(){if(!rsT){rs.textContent='متأكد؟ اضغط مرة ثانية';rsT=setTimeout(function(){rsT=0;rs.textContent='ابدأ من جديد'},4000);return}
 clearTimeout(rsT);rsT=0;try{localStorage.removeItem(KEY)}catch(e){}location.href=location.pathname+'#passport';location.reload()});

/* ---------- first paint ---------- */
Object.keys(S.stamps).forEach(function(id){if(id==='welcome'||byId[id])slotFill(id)});
ui();
if(count()>=TOTAL&&location.hash==='#cert')openCert();
})();
