/* امشِ في الأحساء: old Hofuf at 1:1 from open map data, and Jabal Al-Qarah.
   Models and textures are made for this page; sounds are real CC0 recordings (SOUND-SOURCES.md). three.js (MIT). People: MakeHuman CC0 base.
   Stamps share storage with «جواز الأحساء» (ahsa-tour-v1). */
import * as T from './three.module.min.js';
const d=document,DATA=JSON.parse(d.getElementById('world-data').textContent),A='w3/';
const $=(s,r)=>(r||d).querySelector(s),$$=(s,r)=>[].slice.call((r||d).querySelectorAll(s));
const load=$('#w-load'),bar=$('[data-wbar]'),ltxt=$('[data-wtxt]'),T0=performance.now();
const stage=(p,t)=>{bar.style.width=p+'%';if(t)ltxt.textContent=t};
const fail=m=>{load.classList.add('fail');$('[data-wfail]').hidden=false;ltxt.textContent=m};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,PI=Math.PI,wrap=a=>((a+PI*3)%(PI*2)+PI*2)%(PI*2)-PI,sstep=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const rng=s=>()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296};

/* ---------- storage (shared with tour.html) ---------- */
const KEY='ahsa-tour-v1',WKEY='ahsa-world-v3';let S,W;
const rd=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
S=rd(KEY);S=S&&typeof S==='object'?S:{};['stamps','field','tries'].forEach(k=>{if(!S[k]||typeof S[k]!=='object')S[k]={}});if(!Array.isArray(S.days))S.days=[];
W=rd(WKEY);W=W&&typeof W==='object'?W:{};['disc'].forEach(k=>{if(!W[k]||typeof W[k]!=='object')W[k]={}});
function touch(){const t=new Date(),q=t.getFullYear()+'-'+(t.getMonth()+1)+'-'+t.getDate();if(S.days.indexOf(q)<0)S.days.push(q)}
const save=()=>{wr(KEY,S);wr(WKEY,W)};

/* ---------- renderer ---------- */
const EXP=.80;
/* soft shoulder, open shadows: keeps the plaster creamy and the shade readable */
T.ShaderChunk.tonemapping_pars_fragment=T.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',`vec3 CustomToneMapping(vec3 x){x*=toneMappingExposure;float l=dot(x,vec3(.2126,.7152,.0722));x=max(mix(vec3(l),x,.96),0.);
 const float P=1.,a=1.06,m=.24,l0=.34,c=1.22,b=.0;float S0=m+l0,L0=((P-m)*l0)/a,S1=m+a*L0;S0=m+L0;float C2=(a*P)/(P-S1),CP=-C2/P;vec3 w0=vec3(1.)-smoothstep(vec3(0.),vec3(m),x),w2=step(vec3(m+L0),x),w1=vec3(1.)-w0-w2;vec3 T0=m*pow(x/m,vec3(c))+b,S2=vec3(P)-(P-S1)*exp(CP*(x-S0)),Li=vec3(m)+a*(x-m);return T0*w0+Li*w1+S2*w2;}`);
const view=$('#w-view'),COARSE=matchMedia('(pointer:coarse)').matches;let R;
try{R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})}catch(e){fail('جهازك أو متصفحك ما يشغّل الرسوم ثلاثية الأبعاد. تقدر تلعب الجولة نفسها في جواز الأحساء.');throw e}
let PR=Math.min(devicePixelRatio||1,COARSE?2:1.75);R.setPixelRatio(PR);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.toneMapping=T.CustomToneMapping;R.toneMappingExposure=EXP;view.appendChild(R.domElement);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.12,1400);
const AZ=238*PI/180,EL=24*PI/180,SUN=new T.Vector3(Math.sin(AZ)*Math.cos(EL),Math.sin(EL),-Math.cos(AZ)*Math.cos(EL)).normalize();
const SUNC=new T.Color(1,.85,.66),SUNI=PI*1.72,SR=40,SM=COARSE?2048:3072;
const sun=new T.DirectionalLight(SUNC,SUNI);sun.castShadow=true;sun.shadow.mapSize.set(SM,SM);const sc=sun.shadow.camera;sc.left=-SR;sc.right=SR;sc.top=SR;sc.bottom=-SR;sc.near=1;sc.far=220;sun.shadow.bias=-.0005;sun.shadow.normalBias=.035;sun.shadow.radius=2.2;scene.add(sun,sun.target);
const AMB=1.32,FOGC=new T.Color(.80,.70,.60);

/* ---------- loading ---------- */
let done=0,total=1;const tick=()=>{done++;stage(8+Math.min(80,done/total*80))};
async function bin(n){const r=await fetch(A+n.replace('.bin','.b.json'));if(!r.ok)throw new Error(n);let b;const st=atob(await r.json()),raw=new Uint8Array(st.length);for(let i=0;i<st.length;i++)raw[i]=st.charCodeAt(i);
 if(raw[0]===0x1f&&raw[1]===0x8b){b=await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}else b=raw.buffer;
 const n0=new Uint32Array(b,0,1)[0],h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n0))),o0=4+n0,K={i2:Int16Array,u2:Uint16Array,i1:Int8Array,u1:Uint8Array,u4:Uint32Array,f4:Float32Array};tick();
 return {h,get:a=>{if(!a[3])return new K[a[2]](b,o0+a[0],a[1]);const C=K[a[2]],B=C.BYTES_PER_ELEMENT,k=a[3],m=a[1]/k,q=new Uint8Array(b,o0+a[0],a[1]*B),out=new C(a[1]);for(let c=0;c<k;c++){let v=0;const o=c*m*B;if(B===1)for(let i=0;i<m;i++){v=v+q[o+i]|0;out[i*k+c]=v}else if(B===2)for(let i=0;i<m;i++){v=v+(q[o+i]|q[o+m+i]<<8)|0;out[i*k+c]=v}else for(let i=0;i<m;i++){v=v+(q[o+i]|q[o+m+i]<<8|q[o+2*m+i]<<16|q[o+3*m+i]<<24)|0;out[i*k+c]=v}}return out}}}
const TL=new T.TextureLoader(),ANI=Math.min(8,R.capabilities.getMaxAnisotropy());
const tex=(n,o={})=>new Promise((ok,no)=>TL.load(A+n,t=>{t.colorSpace=o.data?T.NoColorSpace:T.SRGBColorSpace;if(o.rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(o.rep,o.rep)}t.anisotropy=o.ani||1;if(o.ch)t.channel=o.ch;if(o.nomip){t.generateMipmaps=false;t.minFilter=T.LinearFilter}tick();ok(t)},undefined,()=>no(new Error(n))));
const img=n=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{tick();ok(i)};i.onerror=()=>no(new Error(n));i.src=A+n});

/* ---------- shader pieces ---------- */
const U={cen:{value:new T.Vector3()},amb:{value:null},ab:{value:new T.Vector4(0,0,1,1)},time:{value:0},fogC:{value:FOGC},sunD:{value:SUN}};
const VW='varying vec3 vWP;\n',VWS=`#include <project_vertex>
 {vec4 wq=vec4(transformed,1.);
 #ifdef USE_INSTANCING
  wq=instanceMatrix*wq;
 #endif
 vWP=(modelMatrix*wq).xyz;}`;
const FRC=`varying vec3 vWP;uniform vec3 uCen;uniform sampler2D uAmb;uniform vec4 uAB;uniform vec3 uSunD;
vec2 ambUV(vec3 p){vec2 q=vec2((p.x-uAB.x)/uAB.z,1.-(p.z-uAB.y)/uAB.w);return clamp(q,vec2(.004),vec2(.996));}
vec3 ambAt(vec3 p){vec2 q=ambUV(p);vec3 a=texture2D(uAmb,vec2(q.x*.5,q.y)).rgb;return a*a*4.;}
float sunAt(vec3 p){vec2 q=ambUV(p);return texture2D(uAmb,vec2(.5+q.x*.5,q.y)).r;}
float farK(){return smoothstep(${(SR*.66).toFixed(1)},${(SR*.9).toFixed(1)},distance(vWP.xz,uCen.xz));}
`;
const LFB=T.ShaderChunk.lights_fragment_begin;
const FOGF=`#ifdef USE_FOG
 {float fd=vFogDepth;float ff=1.-exp(-fd*fd*fogDensity*fogDensity);vec3 vd=normalize(vWP-cameraPosition);float sg=pow(max(dot(vd,uSunD),0.),6.);
 gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(fogColor,vec3(1.05,.80,.52),sg*.55),ff);}
#endif`;
/* kind: 'lm' static with lightmap, 'dyn' lit from the ground map */
function patch(m,kind,extra){m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uCen:U.cen,uAmb:U.amb,uAB:U.ab,uSunD:U.sunD,uTime:U.time});
 s.vertexShader=VW+(extra&&extra.vd||'')+'\n'+s.vertexShader.replace('#include <project_vertex>',VWS);if(extra&&extra.v)s.vertexShader=extra.v(s.vertexShader);
 let L=LFB;
 if(kind==='lm')L=L.replace('getDirectionalLightInfo( directionalLight, directLight );','getDirectionalLightInfo( directionalLight, directLight );\n directLight.color*=mix(1.,texture2D(uSunM,vLightMapUv).r,farK());');
 else L=L.replace('getDirectionalLightInfo( directionalLight, directLight );','getDirectionalLightInfo( directionalLight, directLight );\n directLight.color*=mix(1.,'+(extra&&extra.sun||'sunAt(vWP)')+',farK());')
  .replace('vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );','vec3 wN=inverseTransformDirection(geometryNormal,viewMatrix);vec3 ag='+(extra&&extra.amb||'ambAt(vWP)')+'*PI*'+AMB.toFixed(2)+';vec3 irradiance=ag*mix(vec3(.50,.43,.36),vec3(1.),clamp(wN.y*.5+.62,0.,1.));');
 let f=FRC+(kind==='lm'?'uniform sampler2D uSunM;uniform sampler2D uLmB;\n':'')+(extra&&extra.fd||'')+'\n'+s.fragmentShader;if(kind==='lm'){s.uniforms.uSunM=m.userData.sunM;s.uniforms.uLmB=m.userData.lmB}
 f=f.replace('#include <lights_fragment_begin>',L).replace('#include <lights_fragment_maps>',T.ShaderChunk.lights_fragment_maps.replace('vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );','vec4 lightMapTexel = vColor.a>.5?texture2D(lightMap,vLightMapUv):texture2D(uLmB,vLightMapUv);').replace('lightMapTexel.rgb * lightMapIntensity','lightMapTexel.rgb*lightMapTexel.rgb*4.*lightMapIntensity')).replace('#include <fog_fragment>',FOGF);
 if(extra&&extra.f)f=extra.f(f);s.fragmentShader=f};
 m.customProgramCacheKey=()=>kind+(extra&&extra.key||'');return m}

/* ---------- geometry from packed arrays ---------- */
function geo(P,r,o={}){const g=new T.BufferGeometry(),p=P.get(r.p);g.setAttribute('position',new T.BufferAttribute(p,4,true));g.setAttribute('normal',new T.BufferAttribute(P.get(r.n),4,true));
 if(r.u){const u=P.get(r.u);g.setAttribute('uv',new T.BufferAttribute(u,2,true))}if(r.l)g.setAttribute('uv1',new T.BufferAttribute(P.get(r.l),2,true));if(r.c)g.setAttribute('color',new T.BufferAttribute(P.get(r.c),4,true));if(r.k)g.setAttribute('ak',new T.BufferAttribute(P.get(r.k),4,true));if(r.b)g.setAttribute('bk',new T.BufferAttribute(P.get(r.b),4,true));
 if(r.j)g.setAttribute('skinIndex',new T.BufferAttribute(P.get(r.j),4,false));if(r.w)g.setAttribute('skinWeight',new T.BufferAttribute(P.get(r.w),4,true));
 g.setIndex(new T.BufferAttribute(P.get(r.i),1));if(!o.skin){g.computeBoundingBox();g.computeBoundingSphere()}return g}
/* vertex colours are stored sRGB-encoded so eight bits are enough */
const DECV=v=>v.replace('#include <color_vertex>',`#if defined(USE_COLOR_ALPHA)||defined(USE_COLOR)
 vColor=vec4(1.);vColor.a=color.a;vColor.rgb=mix(color.rgb/12.92,pow((color.rgb+.055)/1.055,vec3(2.4)),step(.04045,color.rgb))*CM;
 #ifdef USE_INSTANCING_COLOR
  vColor.rgb*=INSTC;
 #endif
#endif`);
const dec=(cm,inst)=>v=>DECV(v).replace('CM',cm.toFixed(3)).replace('INSTC',inst||'instanceColor.xyz');

/* ---------- world state ---------- */
const Z={};let zone='kut';const pos=new T.Vector3(),keys={},joy={x:0,y:0};let heading=0,camYaw=0,camPitch=.03,camDist=5.4,camD=5.4,jy=0,jv=0,paused=false,goTo=null,near=null,first=true,speedNow=0,driving=null;
const WD={};

(async()=>{
 stage(5,'نجيب خريطة الكوت');total=60;
 WD.data=await(await fetch(A+'w3-data.json')).json();const DD=WD.data;tick();
 const DS=DATA.disc.map(q=>{const c=DD.disc.filter(w=>w[0]===q.id)[0];return Object.assign({},q,{zone:c[1],x:c[2],z:c[3],r:c[4]})}),ST=DS.filter(q=>q.kind==='p');
 if(d.fonts&&d.fonts.load)d.fonts.load('32px Lalezar').catch(()=>{});
 const TILE=['plaster','mud','asphalt','paver','stone','sand','wood'];
 const need={};const J=[];const q=(k,p)=>J.push(p.then(v=>{need[k]=v}));
 q('kut',bin('w3-kut.bin'));q('people',bin('w3-people.bin'));q('props',bin('w3-props.bin'));
 for(const m of TILE){q(m,tex('w3-'+m+'.webp',{rep:32767/600,ani:ANI}));q(m+'N',tex('w3-'+m+'-n.webp',{rep:32767/600,ani:m==='paver'||m==='asphalt'||m==='stone'?ANI:2,data:1}))}
 q('atlas',tex('w3-atlas.webp',{ani:4}));q('atlasN',tex('w3-atlas-n.webp',{data:1}));q('signs',tex('w3-signs.webp',{ani:4}));q('frond',tex('w3-frond.webp',{ani:2}));q('palm',tex('w3-palm.webp'));q('car',tex('w3-car.webp',{ani:4}));
 for(const z of['kut'])zoneTex(z,q);
 function zoneTex(z,q){q('lm'+z,tex('w3-lm-'+z+'.webp',{data:1,ch:1,nomip:1}));q('lmb'+z,tex('w3-lmb-'+z+'.webp',{data:1,nomip:1}));q('sm'+z,tex('w3-sun-'+z+'.webp',{data:1,nomip:1}));q('amb'+z,tex('w3-amb-'+z+'.webp',{data:1,nomip:1}));q('nav'+z,img('w3-nav-'+z+'.png'));q('map'+z,img('w3-map-'+z+'.png'))}
 const CH=['player','man2','man3','elder','bisht','seller','woman1','woman2','boy','girl'];for(const c of CH){q('p_'+c,tex('w3-p-'+c+'.webp',{ani:2}));q('p_'+c+'N',tex('w3-p-'+c+'-n.webp',{data:1}))}
 total=J.length+1;stage(10,'نرصّ المباني على خريطتها الحقيقية');
 await Promise.all(J);stage(90,'ننوّر الشارع');

/* ---------- sky ---------- */
 const skyM=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{sd:{value:SUN}},vertexShader:'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 vD;uniform vec3 sd;
  float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
  void main(){vec3 v=normalize(vD);float y=max(v.y,0.);float sm=max(dot(v,sd),0.);
   vec3 zen=vec3(.115,.26,.56),mid=vec3(.30,.50,.80),hor=vec3(.93,.77,.60);
   vec3 c=mix(mid,zen,smoothstep(.12,.75,y));c=mix(hor,c,smoothstep(-.02,.30,y));c+=vec3(1.,.55,.22)*pow(sm,5.)*.22*(1.-smoothstep(0.,.6,y));
   vec2 p=v.xz/(y+.16);float cl=fb(p*vec2(.75,1.5)+vec2(3.1,1.7)+fb(p*1.3)*.6);float w=smoothstep(.50,.86,cl)*smoothstep(.03,.22,y)*.75;
   vec3 cc=mix(vec3(.96,.88,.80),vec3(1.12,.95,.76),pow(sm,2.));cc*=mix(.86,1.04,smoothstep(.5,.95,fb(p*2.6+7.)));c=mix(c,cc,w);
   c+=vec3(1.,.78,.48)*(pow(sm,60.)*.55+pow(sm,900.)*6.);gl_FragColor=vec4(c,1.);}`});
 const cubeRT=new T.WebGLCubeRenderTarget(COARSE?768:1024,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),skyS=new T.Scene(),ground=new T.Mesh(new T.CircleGeometry(50,24),new T.MeshBasicMaterial({color:0x8a7152,toneMapped:false}));ground.rotation.x=-PI/2;ground.position.y=-6;
 skyS.add(new T.Mesh(new T.SphereGeometry(60,48,32),skyM));const cc=new T.CubeCamera(1,100,cubeRT);R.toneMapping=T.NoToneMapping;cc.update(R,skyS);scene.background=cubeRT.texture;skyS.add(ground);const pm=new T.PMREMGenerator(R),ENV=pm.fromScene(skyS,.0,.5,100).texture;R.toneMapping=T.CustomToneMapping;
 scene.fog=new T.FogExp2(FOGC,.0026);

/* ---------- static world ---------- */
 const mats={};
 function smat(m,z){const k=m+z;if(mats[k])return mats[k];const at=m==='detail',sg=m==='sign';
  const o=new T.MeshLambertMaterial({map:at?need.atlas:sg?need.signs:need[m],vertexColors:true,lightMap:need['lm'+z],lightMapIntensity:PI*AMB});if(!sg){const ns={asphalt:.35,sand:.6,paver:.8,stone:.9,plaster:.9,mud:.9}[m]||.9;o.normalMap=at?need.atlasN:need[m+'N'];o.normalScale.set(ns,ns)}
  if(!at&&!sg&&!o.map.userData.x){o.map.userData.x=1}
  o.userData.sunM={value:need['sm'+z]};o.userData.lmB={value:need['lmb'+z]};
  const big={sand:[.72,1.3],asphalt:[.72,1.3],stone:[.80,1.2],mud:[.80,1.2],plaster:[.90,1.10]}[m],fine=m==='plaster'||m==='mud';
  patch(o,'lm',{key:big?'v'+m:'',v:dec(1.3),f:big?f=>f.replace('#include <map_fragment>',`#include <map_fragment>
 {vec3 lo=texture2D(map,vWP.xz*.013+vWP.y*.021).rgb;float g=dot(lo,vec3(.333));float av=dot(texture2D(map,vec2(.5),9.).rgb,vec3(.333));diffuseColor.rgb*=clamp(g/max(av,.02),${big[0].toFixed(2)},${big[1].toFixed(2)});`+(fine?`float nd=smoothstep(9.,1.5,vViewPosition.z);if(nd>0.){float fg=dot(texture2D(map,vMapUv*5.3).rgb,vec3(.333))/max(av,.02);diffuseColor.rgb*=mix(1.,clamp(fg,.88,1.12),nd*.45);}`:'')+'}'):null});
  o.shadowSide=m==='wood'?T.DoubleSide:T.FrontSide;return mats[k]=o}
 function buildZone(z){const g=new T.Group(),P=need[z];for(const c of P.h.chunks){const m=new T.Mesh(geo(P,c),smat(c.m,z));m.position.fromArray(c.o);m.scale.setScalar(c.s);m.receiveShadow=true;m.castShadow=c.m!=='sand'&&c.m!=='asphalt'&&c.m!=='paver'&&c.m!=='stone'&&c.m!=='sign';m.updateMatrix();m.matrixAutoUpdate=false;g.add(m)}
  if(P.h.rock){const m=patch(new T.MeshLambertMaterial({}),'dyn',{key:'rock',vd:'attribute vec4 bk;varying vec4 vBK;varying vec3 vWN;',v:v=>v.replace('#include <begin_vertex>','#include <begin_vertex>\n vBK=bk;vWN=normal;'),fd:'varying vec4 vBK;varying vec3 vWN;uniform sampler2D uRk;\n',amb:'(vBK.rgb*vBK.rgb*4.)',sun:'vBK.a',
    f:f=>f.replace('#include <map_fragment>',`vec3 bw=pow(abs(normalize(vWN)),vec3(4.));bw/=bw.x+bw.y+bw.z;vec3 rp=vWP*.17;vec3 r1=texture2D(uRk,rp.zy).rgb*bw.x+texture2D(uRk,rp.xz).rgb*bw.y+texture2D(uRk,rp.xy).rgb*bw.z;vec3 rq=vWP*.71;vec3 r2=texture2D(uRk,rq.zy).rgb*bw.x+texture2D(uRk,rq.xz).rgb*bw.y+texture2D(uRk,rq.xy).rgb*bw.z;
     float st=.5+.5*sin(vWP.y*2.1+sin(vWP.x*.21)*1.7+sin(vWP.z*.17)*1.9+r1.g*3.);diffuseColor.rgb=r1*(.55+.9*r2.g/.55*.55)*mix(vec3(.90,.80,.70),vec3(1.10,1.03,.95),st);`)
     .replace('#include <normal_fragment_maps>',`{float hb=dot(r2,vec3(.4))+dot(r1,vec3(.5));vec3 dpx=dFdx(-vViewPosition),dpy=dFdy(-vViewPosition);vec2 dh=vec2(dFdx(hb),dFdy(hb))*.22*smoothstep(26.,5.,vViewPosition.z);vec3 r1x=cross(dpy,normal),r2x=cross(normal,dpx);float dt=dot(dpx,r1x);vec3 gr=sign(dt)*(dh.x*r1x+dh.y*r2x);normal=normalize(abs(dt)*normal-gr);}`)});
   const ob=m.onBeforeCompile;m.onBeforeCompile=s=>{s.uniforms.uRk={value:need.rock};ob(s)};
   for(const c of P.h.rock){const k=new T.Mesh(geo(P,c),m);k.position.fromArray(c.o);k.scale.setScalar(c.s);k.castShadow=k.receiveShadow=true;k.updateMatrix();k.matrixAutoUpdate=false;g.add(k)}}
  // nav
  const im=need['nav'+z],c=d.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const px=x.getImageData(0,0,im.width,im.height).data,D=DD.zones[z];
  const o={g,D,nav:px,nw:im.width,nh:im.height,dyn:new T.Group(),npc:[],cars:[],map:need['map'+z]};g.add(o.dyn);
  // the desert goes on past the built area
  const ex=new T.Mesh(new T.RingGeometry(1,900,48,6),patch(new T.MeshLambertMaterial({map:need.sand}),'dyn',{key:'far',f:f=>f.replace('#include <map_fragment>','diffuseColor.rgb*=texture2D(map,vWP.xz*.2).rgb*vec3(1.,.97,.92);')}));ex.rotation.x=-PI/2;ex.position.set(D.x0+D.w*.2,-.12,-(D.y1-D.h*.2));g.add(ex);
  Z[z]=o;scene.add(g);return o}

/* ---------- navigation ---------- */
 const cell=(x,z)=>{const o=Z[zone],i=Math.floor((x-o.D.x0)/.4),j=Math.floor((z+o.D.y1)/.4);return i<0||j<0||i>=o.nw||j>=o.nh?-1:(j*o.nw+i)*4};
 const DOOR=DD.door;
 const hAt=(x,z)=>{const k=cell(x,z);return k<0?25:Z[zone].nav[k]/10};
 const surf=(x,z)=>{const k=cell(x,z);return k<0?1:Z[zone].nav[k+1]};
 const gy=(x,z)=>{const k=cell(x,z);if(k<0)return .13;const s=Z[zone].nav[k+1];if(zone==='qarah'){const D=Z[zone].D,u=(x-D.x0)/.4-.5,v=(z+D.y1)/.4-.5,i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,n=Z[zone].nav,w=Z[zone].nw,f=(p,q)=>n[(clamp(q,0,Z[zone].nh-1)*w+clamp(p,0,w-1))*4+2]/10;const hh=(f(i,j)*(1-a)+f(i+1,j)*a)*(1-b)+(f(i,j+1)*(1-a)+f(i+1,j+1)*a)*b;if(hh>.05)return .13+hh}return s===2?0:s===1?.13:.15};
 const PRB=[[0,0],[.34,0],[-.34,0],[0,.34],[0,-.34]];
 const solid=(x,z,r=1)=>{for(const p of PRB)if(hAt(x+p[0]*r,z+p[1]*r)>.6)return true;return false};
 function hitCar(x,z,r,me){for(const c of Z[zone].cars){if(c===me)continue;const dx=x-c.x,dz=z-c.z;if(dx*dx+dz*dz>12)continue;const ca=Math.cos(c.a),sa=Math.sin(c.a),u=dx*ca-dz*sa,v=dx*sa+dz*ca;if(Math.abs(u)<2.45+r&&Math.abs(v)<.98+r)return true}return false}
 const OBS={stall_dates:[1.25,.75],stall_spice:[1.25,.75],stall_pots:[1.25,.75],stall_khoos:[1.2,.7],stall_nuts:[1.25,.75],cart:[1.,.6],bench:[1.,.4],barrier:[1.,.15],souqlamp:[.2,.2],streetlamp:[.2,.2],plant:[.45,.45],palm:[.35,.35]};
 function hitProp(x,z){for(const o of Z[zone].obs){const dx=x-o[0],dz=z-o[1];if(dx*dx+dz*dz>5)continue;const u=dx*o[4]-dz*o[5],v=dx*o[5]+dz*o[4];if(Math.abs(u)<o[2]+.25&&Math.abs(v)<o[3]+.25)return true}return false}
 function move(p,dx,dz){const ok=(x,z)=>!solid(x,z)&&!hitCar(x,z,.28)&&!hitProp(x,z);const stuck=!ok(p.x,p.z);if(stuck||ok(p.x+dx,p.z+dz)){if(stuck&&solid(p.x+dx,p.z+dz)&&!solid(p.x,p.z))return;p.x+=dx;p.z+=dz;return}if(ok(p.x+dx,p.z)){p.x+=dx;return}if(ok(p.x,p.z+dz))p.z+=dz}
 function unstick(p){if(!solid(p.x,p.z)&&!hitCar(p.x,p.z,.3)&&!hitProp(p.x,p.z))return;for(let r=.5;r<14;r+=.5)for(let a=0;a<12;a++){const x=p.x+Math.cos(a*PI/6)*r,z=p.z+Math.sin(a*PI/6)*r;if(!solid(x,z)&&!hitCar(x,z,.3)&&!hitProp(x,z)){p.x=x;p.z=z;return}}}

/* ---------- props, palms, cars (instanced, drawn by nearness) ---------- */
 const PP=need.props,PG={},pmat={};
 const propMat=cm=>{const k=cm.toFixed(2);return pmat[k]||(pmat[k]=patch(new T.MeshLambertMaterial({map:need.atlas,normalMap:need.atlasN,vertexColors:true}),'dyn',{key:'p'+k,v:dec(cm),f:f=>f.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=max(vColor.rgb-1.,0.)*1.3;')}))};
 for(const k in PP.h.props)PG[k]={g:geo(PP,PP.h.props[k]),m:propMat(PP.h.props[k].cm),r:PP.h.props[k]};
 const trunkM=patch(new T.MeshLambertMaterial({vertexColors:true}),'dyn',{key:'tr',v:dec(1),f:f=>f.replace('#include <map_fragment>','{float tq=sin(vWP.y*21.)*.5+.5;diffuseColor.rgb*=.75+.45*tq*fract(sin(floor(vWP.y*6.7)*12.9)*43758.);}')});
 const WIND='{float wk=clamp(position.y-.0,0.,1.);vec3 ip=instanceMatrix[3].xyz;transformed.x+=sin(uTime*1.3+ip.x*.7+position.z*5.)*.006*wk;transformed.z+=cos(uTime*1.1+ip.z*.6+position.x*5.)*.006*wk;}';
 const frondM=patch(new T.MeshLambertMaterial({map:need.frond,vertexColors:true,alphaTest:.42,side:T.DoubleSide}),'dyn',{key:'fr',fd:'',vd:'uniform float uTime;',v:v=>dec(1.0)(v).replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\n'+WIND+'\n#endif'),f:f=>f.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\n normal=normalize(vNormal);').replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n reflectedLight.directDiffuse+=directionalLights[0].color*BRDF_Lambert(diffuseColor.rgb)*vec3(.9,1.,.4)*.12;')});
 const frondD=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:need.frond,alphaTest:.42,side:T.DoubleSide});
 const cardM=patch(new T.MeshLambertMaterial({map:need.palm,alphaTest:.38,side:T.DoubleSide}),'dyn',{key:'cd',f:f=>f.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\n normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);').replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb*=1.25;')});
 const PLG={};for(const k in PP.h.palm)PLG[k]={g:geo(PP,PP.h.palm[k]),r:PP.h.palm[k]};
 const M4=new T.Matrix4(),Qn=new T.Quaternion(),V=new T.Vector3(),V2=new T.Vector3(),UP=new T.Vector3(0,1,0),OF=new T.Matrix4();
 const boxM=r=>new T.Matrix4().makeTranslation(r.o[0],r.o[1],r.o[2]).multiply(new T.Matrix4().makeScale(r.s,r.s,r.s));
 function place(x,y,z,a,s){return M4.compose(V.set(x,y,z),Qn.setFromAxisAngle(UP,a),V2.setScalar(s))}
 function inst(g,m,r,n,cast){const k=new T.InstancedMesh(g,m,n);k.count=0;k.frustumCulled=false;k.castShadow=!!cast;k.receiveShadow=true;k.userData.off=boxM(r);k.instanceMatrix.setUsage(T.DynamicDrawUsage);return k}
 function popZone(z){const o=Z[z],D=o.D;o.sets=[];o.obs=[];
  for(const t in D.inst){const L=D.inst[t];if(OBS[t])for(const p of L)o.obs.push([p[0],p[2],OBS[t][0],OBS[t][1],Math.cos(p[3]),Math.sin(p[3])]);
   if(t==='palm'){const mk=(k,m,n,c)=>{const i=inst(PLG[k].g,m,PLG[k].r,n,c);o.dyn.add(i);return i};const n=Math.min(L.length,60),a=mk('nearf',frondM,n,1);a.customDepthMaterial=frondD;const e=mk('midf',frondM,L.length,1);e.customDepthMaterial=frondD;
     const cg=new T.BufferGeometry(),cp=[],cu=[],ci=[];for(let k=0;k<2;k++){const c=Math.cos(k*PI/2+.4)*3.52,s=Math.sin(k*PI/2+.4)*3.52,b=k*4;cp.push(-c,-.15,-s,c,-.15,-s*-1,c,9.25,s,-c,9.25,-s);cu.push(0,0,1,0,1,1,0,1);ci.push(b,b+1,b+2,b,b+2,b+3)}cg.setAttribute('position',new T.Float32BufferAttribute(cp,3));cg.setAttribute('uv',new T.Float32BufferAttribute(cu,2));cg.setAttribute('normal',new T.Float32BufferAttribute(cp.map((v,i)=>i%3===1?1:0),3));cg.setIndex(ci);
     const sea=[];if(z==='qarah'){const r=rng(5);for(let i=0;i<(COARSE?2600:3800);i++){const x=-170+r()*720,zz=-330+r()*520,inA=x>-152&&x<211&&zz>-97&&zz<121;if(inA)continue;sea.push([x,-.05,zz,r()*6,.8+r()*.5])}}else{const r=rng(6);for(let i=0;i<260;i++){const a=r()*6.28,q=430+r()*220;sea.push([-80+Math.cos(a)*q,-.05,Math.sin(a)*q*.8,r()*6,.8+r()*.5])}}
     const card=inst(cg,cardM,{o:[0,0,0],s:1},L.length+sea.length,0);o.dyn.add(card);o.palm={L,sea,near:a,neart:mk('neart',trunkM,n,1),mid:e,midt:mk('midt',trunkM,L.length,1),card};continue}
   const G=PG[t];if(!G)continue;const k=inst(G.g,G.m,G.r,L.length,!/lamp|hang/.test(t)||t==='souqlamp'||t==='streetlamp');o.dyn.add(k);o.sets.push({k,L,far:/^g_|jar|walllamp|hanglamp|plant|barrier/.test(t)?48:/stall|bench|cart/.test(t)?85:170})}
  // cars
  const kinds={};for(const c of D.cars)(kinds[c[0]]=kinds[c[0]]||[]);['sedan','suv','pickup'].forEach(k=>{const G=PP.h.cars[k];const m=patch(new T.MeshStandardMaterial({map:need.car,vertexColors:true,envMap:ENV,envMapIntensity:1.,roughness:1,metalness:1}),'dyn',{key:'car',vd:'attribute vec4 ak;varying vec3 vAK;',v:v=>dec(1,'mix(vec3(1.),instanceColor.xyz,ak.x)')(v).replace('#include <begin_vertex>','#include <begin_vertex>\n vAK=ak.xyz;'),fd:'varying vec3 vAK;\n',f:f=>f.replace('#include <roughnessmap_fragment>','float roughnessFactor=max(vAK.z,.04);').replace('#include <metalnessmap_fragment>','float metalnessFactor=vAK.y;').replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\n #ifdef USE_CLEARCOAT\n #endif').replace('#include <envmap_physical_pars_fragment>',T.ShaderChunk.envmap_physical_pars_fragment)
     .replace('#include <lights_fragment_maps>','#include <lights_fragment_maps>\n {float ao=clamp(dot(ag,vec3(.333))/3.,.12,1.15);radiance*=ao;\n #ifdef USE_ENVMAP\n iblIrradiance*=0.;\n #endif\n if(vAK.x>.5){vec3 rd=getIBLRadiance(geometryViewDir,geometryNormal,.06);float fr=.05+.65*pow(1.-max(dot(geometryNormal,geometryViewDir),0.),4.);reflectedLight.indirectSpecular+=rd*fr*ao;}}')});
    const i=inst(geo(PP,G),m,G,60,1);i.instanceColor=new T.InstancedBufferAttribute(new Float32Array(180),3);o.dyn.add(i);(o.cm=o.cm||{})[k]=i});
  const COL=[[.86,.86,.84],[.80,.80,.78],[.12,.12,.13],[.42,.43,.44],[.055,.06,.075],[.60,.58,.53],[.20,.045,.04],[.055,.10,.17]];
  D.cars.forEach(c=>o.cars.push({k:c[0],x:c[1],z:c[2],a:c[3],col:COL[c[4]],v:0}));
  const rp=DD.ride[z];o.ride={k:'pickup',x:rp[0],z:rp[1],a:z==='kut'?PI/2:0,col:[.84,.82,.76],v:0,mine:1};o.cars.push(o.ride);
  if(z==='kut'){const S0=DD.street,L=[0];for(let i=1;i<S0.length;i++)L.push(L[i-1]+Math.hypot(S0[i][0]-S0[i-1][0],S0[i][1]-S0[i-1][1]));o.sl=L;const T1=L[L.length-1],KN=['sedan','suv','pickup','sedan','sedan','suv'];for(let i=0;i<7;i++)o.cars.push({k:KN[i%6],s:T1*(i+.4)/7,dir:i%2?1:-1,x:0,z:0,a:0,col:COL[(i*3+1)%8],v:7+i%3,mv:1,v0:7.5+(i%3)*.8})}}
 function along(o,s){const S0=DD.street,L=o.sl;let i=1;while(i<L.length-1&&L[i]<s)i++;const u=(s-L[i-1])/(L[i]-L[i-1]),x=S0[i-1][0]+(S0[i][0]-S0[i-1][0])*u,z=S0[i-1][1]+(S0[i][1]-S0[i-1][1])*u;return [x,z,Math.atan2(-(S0[i][1]-S0[i-1][1]),S0[i][0]-S0[i-1][0])]}
 function updCars(dt){const o=Z[zone];if(o.sl){const Lm=o.sl[o.sl.length-1];for(const c of o.cars){if(!c.mv)continue;let want=c.v0;const fx=Math.cos(c.a),fz=-Math.sin(c.a);const chk=(x,z,r)=>{const dx=x-c.x,dz=z-c.z,al=dx*fx+dz*fz,la=Math.abs(-dx*fz+dz*fx);if(al>0&&al<r&&la<1.7)want=Math.min(want,Math.max(0,(al-5.4)*1.1))};chk(pos.x,pos.z,13);for(const e of o.cars)if(e!==c&&(e.mv?e.dir===c.dir:e===driving))chk(e.x,e.z,14);for(const n of o.npc)if(n.path)chk(n.x,n.z,9);
   c.v+=(want-c.v)*Math.min(1,dt*(want<c.v?4:1));c.s+=c.v*c.dir*dt;if(c.s>Lm-2)c.s=2;if(c.s<2)c.s=Lm-2;const p=along(o,c.s),a=p[2],off=c.dir>0?2.5:-1.15;c.x=p[0]+Math.sin(a)*off;c.z=p[1]+Math.cos(a)*off;c.a=c.dir>0?a:a+PI}}
  const n={sedan:0,suv:0,pickup:0};for(const c of o.cars){const dd=Math.hypot(c.x-pos.x,c.z-pos.z);if(dd>230)continue;const i=o.cm[c.k];place(c.x,c.y===undefined?(gy(c.x,c.z)>.5?gy(c.x,c.z):Math.min(gy(c.x,c.z),.15)):c.y,c.z,c.a,1).multiply(i.userData.off);i.setMatrixAt(n[c.k],M4);i.instanceColor.setXYZ(n[c.k],c.col[0],c.col[1],c.col[2]);n[c.k]++}
  for(const k in n){o.cm[k].count=n[k];o.cm[k].instanceMatrix.needsUpdate=true;o.cm[k].instanceColor.needsUpdate=true}}
 const fwd=new T.Vector3();let cullT=0,cullX=1e9,cullZ=0,cullY=9;
 function cull(){const o=Z[zone];if(Math.hypot(cullX-pos.x,cullZ-pos.z)<1.2&&Math.abs(wrap(cullY-camYaw))<.12)return;cullX=pos.x;cullZ=pos.z;cullY=camYaw;const fx=-Math.sin(camYaw),fz=-Math.cos(camYaw),HF=Math.cos(Math.min(1.45,Math.atan(Math.tan(cam.fov*PI/360)*Math.max(cam.aspect,.5))+.42));
  const vis=(x,z,r)=>{const dx=x-cam.position.x,dz=z-cam.position.z,l=Math.hypot(dx,dz);return l<16||(dx*fx+dz*fz)/l>HF-r/l};
  for(const s of o.sets){let n=0;for(const p of s.L){const dd=Math.hypot(p[0]-pos.x,p[2]-pos.z);if(dd>s.far||!vis(p[0],p[2],4))continue;place(p[0],p[1],p[2],p[3],p[4]).multiply(s.k.userData.off);s.k.setMatrixAt(n++,M4)}s.k.count=n;s.k.instanceMatrix.needsUpdate=true}
  const P=o.palm;if(P){let a=0,b=0,c=0;const cap=P.near.instanceMatrix.count;for(const p of P.L){const dd=Math.hypot(p[0]-pos.x,p[2]-pos.z);if(!vis(p[0],p[2],6))continue;place(p[0],p[1],p[2],p[3],p[4]);const w=M4.clone();
     if(dd<34&&a<cap){P.near.setMatrixAt(a,OF.multiplyMatrices(w,P.near.userData.off));P.neart.setMatrixAt(a++,OF.multiplyMatrices(w,P.neart.userData.off))}else if(dd<78){P.mid.setMatrixAt(b,OF.multiplyMatrices(w,P.mid.userData.off));P.midt.setMatrixAt(b++,OF.multiplyMatrices(w,P.midt.userData.off))}else P.card.setMatrixAt(c++,w)}
    for(const p of P.sea){if(!vis(p[0],p[2],8))continue;P.card.setMatrixAt(c++,place(p[0],p[1],p[2],p[3],p[4]))}
    P.near.count=P.neart.count=a;P.mid.count=P.midt.count=b;P.card.count=c;[P.near,P.neart,P.mid,P.midt,P.card].forEach(i=>{i.instanceMatrix.needsUpdate=true})}}

/* ---------- people ---------- */
 const BN=['hips','spine','chest','neck','head','clavL','armL','foreL','handL','clavR','armR','foreR','handR','thighL','shinL','footL','thighR','shinR','footR'],BP=[-1,0,1,2,3,2,5,6,7,2,9,10,11,0,13,14,0,16,17];
 const HP=need.people,HG={};for(const c of CH){const r=HP.h.p[c],m=new T.MeshLambertMaterial({map:need['p_'+c],normalMap:need['p_'+c+'N']});m.normalScale.set(1.1,1.1);patch(m,'dyn',{key:'hum',fd:'vec3 hAmb(vec3 p){vec3 a=ambAt(p)*1.25;return mix(a,vec3(dot(a,vec3(.333))),.45)+vec3(.17,.16,.15);}\n',amb:'hAmb(vWP)'});HG[c]={hi:geo(HP,r,{skin:1}),lo:HP.h.p[c+'_lod']?geo(HP,HP.h.p[c+'_lod'],{skin:1}):null,r,rl:HP.h.p[c+'_lod'],m,J:r.J,off:boxM(r),offl:HP.h.p[c+'_lod']?boxM(HP.h.p[c+'_lod']):null}}
 function human(c,s){const h=HG[c],b=[],g=new T.Group();h.J.forEach((j,i)=>{const o=new T.Bone(),p=BP[i];if(p<0)o.position.set(j[0],j[1],j[2]);else{const q=h.J[p];o.position.set(j[0]-q[0],j[1]-q[1],j[2]-q[2]);b[p].add(o)}b.push(o)});
  const inv=h.J.map(j=>new T.Matrix4().makeTranslation(-j[0],-j[1],-j[2])),sk=new T.Skeleton(b,inv);const mk=(ge,off)=>{const m=new T.SkinnedMesh(ge,h.m);m.bind(sk,off);m.frustumCulled=false;m.castShadow=m.receiveShadow=true;m.matrixAutoUpdate=false;g.add(m);return m};
  g.add(b[0]);const hi=mk(h.hi,h.off),lo=h.lo?mk(h.lo,h.offl):null;if(lo)lo.visible=false;g.scale.setScalar(s||1);const B={};BN.forEach((n,i)=>{B[n]=b[i]});return {g,B,hi,lo,sk,ph:Math.random()*6,amt:0,hipY:h.J[0][1],kid:c==='boy'||c==='girl',fem:c==='woman1'||c==='woman2'}}
 const E=new T.Euler();const rot=(b,x,y,z)=>{b.quaternion.setFromEuler(E.set(x,y,z,'YXZ'))};
 function anim(p,v,dt,pose){const run=v>5.2;p.amt+=((v>.15?Math.min(1,.45+v/3.2):0)-p.amt)*Math.min(1,dt*7);const a=p.amt,st=run?2.55:1.55;p.ph+=dt*(v>.15?(PI*Math.max(v,.7)/ (run?1.55:.78)/(p.kid?.72:1)):0);p.t=(p.t||Math.random()*9)+dt;const s=Math.sin(p.ph),c=Math.cos(p.ph),B=p.B,br=Math.sin(p.t*1.5)*.012,sw=Math.sin(p.t*.7)*.018*(1-a);
  const L=(p.fem?.30:.38)*(run?1.35:1)*a;B.hips.position.y=p.hipY-(.018+.022*Math.abs(c))*a+Math.abs(s)*0;rot(B.hips,run?.10*a:.02*a,-s*.06*a,c*.018*a+sw*.5);
  rot(B.thighL,-s*L-.02*a,0,-sw*.5);rot(B.thighR,s*L-.02*a,0,-sw*.5);const kn=q=>Math.max(0,q);rot(B.shinL,(kn(-c)*.0+kn(Math.sin(p.ph-2.2))*(run?1.15:.72)+.06)*a,0,0);rot(B.shinR,(kn(Math.sin(p.ph+PI-2.2))*(run?1.15:.72)+.06)*a,0,0);rot(B.footL,(s*.16)*a,0,0);rot(B.footR,(-s*.16)*a,0,0);
  rot(B.spine,(run?.10:.015)*a+br,s*.05*a,0);rot(B.chest,br*.8,s*.07*a,-sw*.4);const lk=p.look||0;rot(B.neck,0,lk*.35,0);rot(B.head,(run?-.12*a:0)+Math.sin(p.t*.9)*.02+(p.nod||0),lk*.6+Math.sin(p.t*.43)*.10*(1-a),0);
  const ar=(run?.85:.42)*a,el=(run?1.25:.22)*a;let aLx=s*ar,aRx=-s*ar,fL=-el-.10,fR=-el-.10,aLz=.0,aRz=.0,fLy=0,fRy=0,fLz=0,fRz=0;
  if(a<.3&&pose){const k=1-a/.3,t=p.t;if(pose==='talk'){const w=Math.sin(t*2.1)*.5+Math.sin(t*3.3+1)*.5;aRx=-.42*k-.10*w*k;fR=(-1.25-.28*w)*k;fRy=-.25*k;aLx=-.10*k;fL=-.35*k}
   else if(pose==='behind'){aLx=.26*k;aRx=.26*k;aLz=.10*k;aRz=-.10*k;fL=.10*k;fR=.10*k;fLz=-1.02*k;fRz=1.08*k}
   else if(pose==='wave'){const w=Math.sin(t*7);const on=Math.sin(t*.8)>-.2?1:0;p.wv=(p.wv||0)+(on-(p.wv||0))*Math.min(1,dt*5);const q=p.wv*k;aRx=-.2*q;aRz=-2.15*q;fR=-.25*q;fRy=0;rot(B.handR,0,0,w*.35*q)}
   else{aLx=.02;aRx=.02;fL=-.14;fR=-.14}}
  rot(B.armL,aLx,0,aLz+.02);rot(B.armR,aRx,0,aRz-.02);rot(B.foreL,fL,fLy,fLz);rot(B.foreR,fR,fRy,fRz);if(pose!=='wave')rot(B.handR,0,0,0)}
 function popPeople(z){const o=Z[z];for(const n of o.D.npc){const h=human(n.c,n.s*(n.c==='boy'||n.c==='girl'?1:.97+((n.x*7.3+n.z)%1+1)%1*.06));h.g.rotation.y=n.h;h.g.position.set(n.x,n.y,n.z);o.dyn.add(h.g);const e={h,x:n.x,z:n.z,y:n.y,a:n.h,a0:n.h,pose:n.p,name:n.n,job:n.j,l:n.l,path:n.path,v:n.v||0,i:0,c:n.c,li:0};
   if(n.path){const k=Math.floor(((n.x+n.path[0][1])%7+7)%7/7*n.path.length)%n.path.length;const p=n.path[k],p2=n.path[(k+1)%n.path.length],u=.35;e.x=p[0]+(p2[0]-p[0])*u;e.z=p[1]+(p2[1]-p[1])*u;e.i=(k+1)%n.path.length}o.npc.push(e)}}
 function updPeople(dt){const o=Z[zone],fx=-Math.sin(camYaw),fz=-Math.cos(camYaw);for(const e of o.npc){const dx=pos.x-e.x,dz=pos.z-e.z,dd=Math.hypot(dx,dz);let v=0;
   if(e.path){const t=e.path[e.i],tx=t[0]-e.x,tz=t[1]-e.z,l=Math.hypot(tx,tz);if(l<.35)e.i=(e.i+1)%e.path.length;else{const stop=dd<1.3&&(-dx*tx-dz*tz)<0;if(!stop){v=e.v;e.x+=tx/l*v*dt;e.z+=tz/l*v*dt}e.a+=wrap(Math.atan2(tx,tz)-e.a)*Math.min(1,dt*4)}}
   const al=((e.x-cam.position.x)*fx+(e.z-cam.position.z)*fz),show=dd<95&&(al>-6||dd<12);e.h.g.visible=show;if(!show)continue;
   if(!e.path){const want=dd<3.4&&!e.busy?Math.atan2(dx,dz):e.a0,w=wrap(want-e.a);e.a+=clamp(w,-1.5,1.5)*Math.min(1,dt*2.2);e.h.look=(e.h.look||0)+(clamp(dd<7?wrap(Math.atan2(dx,dz)-e.a):0,-1.1,1.1)-(e.h.look||0))*Math.min(1,dt*3)}
   e.y=e.path?gy(e.x,e.z):e.y;e.h.g.position.set(e.x,e.y,e.z);e.h.g.rotation.y=e.a;const lo=dd>13&&e.h.lo;e.h.hi.visible=!lo;if(e.h.lo)e.h.lo.visible=!!lo;e.h.hi.castShadow=dd<34;if(e.h.lo)e.h.lo.castShadow=dd<34;
   e.sk=(e.sk||0)+1;if(dd<30||e.sk%3===0)anim(e.h,v,dd<30?dt:dt*3,e.pose)}}

/* ---------- build ---------- */
 let ME;const glowT=(()=>{const c=d.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,1,32,32,31);r.addColorStop(0,'rgba(255,255,255,.9)');r.addColorStop(.3,'rgba(255,255,255,.25)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
 function setZone(z){zone=z;for(const k in Z)Z[k].g.visible=k===z;const D=Z[z].D;U.amb.value=need['amb'+z];U.ab.value.set(D.x0,-D.y1,D.w*.4,D.h*.4);cullX=1e9;R.shadowMap.needsUpdate=true}
 buildZone('kut');popZone('kut');popPeople('kut');
 ME=human('player',1);scene.add(ME.g);
 let qReady=null;function loadQarah(){if(qReady)return qReady;const J2=[],q2=(k,p)=>J2.push(p.then(v=>{need[k]=v}));q2('qarah',bin('w3-qarah.bin'));zoneTex('qarah',q2);q2('rock',tex('w3-rock.webp',{ani:4}).then(t=>{t.wrapS=t.wrapT=T.RepeatWrapping;return t}));
  return qReady=Promise.all(J2).then(()=>{buildZone('qarah');popZone('qarah');popPeople('qarah');Z.qarah.g.visible=zone==='qarah';
   const r=rng(4);DD.cave.slice(12).forEach((p,i)=>{if(i%2)return;const s=new T.Group(),c=new T.Mesh(new T.SphereGeometry(.05,8,6),new T.MeshBasicMaterial({color:0xffdf9e,toneMapped:false})),h=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0xffa64a,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:.55,toneMapped:false}));h.scale.set(1.5,1.5,1);s.add(c,h);s.position.set(p[0]+1.1,2.9,p[1]);Z.qarah.g.add(s)})})}
 // fort door leaves
 const DG=new T.Group(),leaf=[];{const u=need.props.h,dm=patch(new T.MeshLambertMaterial({map:need.atlas}),'dyn',{key:'dr'});for(const s of[-1,1]){const g=new T.BoxGeometry(1.3,3.6,.12),a=g.attributes.uv,c=[.16845703,.388183594,.2783203,.56396484],m=(c[0]+c[2])/2;for(let i=0;i<a.count;i++)a.setXY(i,(s<0?c[0]:m)+(m-c[0])*a.getX(i),c[1]+(c[3]-c[1])*a.getY(i));g.translate(-s*.65,1.8,0);const k=new T.Mesh(g,dm),h=new T.Group();h.position.x=s*1.3;h.add(k);k.castShadow=k.receiveShadow=true;h.userData.s=s;DG.add(h);leaf.push(h)}DG.position.set(DOOR.p[0],.1,DOOR.p[1]);DG.rotation.y=DOOR.r;Z.kut.g.add(DG);leaf.forEach(h=>{h.rotation.y=h.userData.s*1.75})}

/* ---------- markers: a small glint where there is something you haven't seen yet ---------- */
 const ringG=new T.RingGeometry(.62,.80,40);ringG.rotateX(-PI/2);
 const starT=(()=>{const c=d.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,30);r.addColorStop(0,'rgba(255,236,190,.95)');r.addColorStop(.22,'rgba(255,205,110,.5)');r.addColorStop(1,'rgba(255,190,80,0)');g.fillStyle=r;g.fillRect(0,0,64,64);g.fillStyle='#fff6dc';g.beginPath();for(let i=0;i<8;i++){const a=i*PI/4,q=i%2?4.2:24;g[i?'lineTo':'moveTo'](32+Math.sin(a)*q,32-Math.cos(a)*q)}g.closePath();g.fill();return new T.CanvasTexture(c)})();
 const GL=[0,1,2,3,4,5].map(()=>{const k=new T.Sprite(new T.SpriteMaterial({map:starT,transparent:true,depthWrite:false,toneMapped:false,fog:false,opacity:0}));k.visible=false;scene.add(k);return k});
 const tapM=new T.Mesh(ringG,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false,toneMapped:false}));scene.add(tapM);let tapT=0;

/* ---------- input ---------- */
 addEventListener('keydown',e=>{const k=e.key.toLowerCase();keys[k]=1;if(k===' '){jump();e.preventDefault()}if((k==='m'||k==='ة')&&sheet.hidden)toggleMap();if((k==='e'||k==='ث')&&sheet.hidden)(!slip.hidden?openCard(slipD):doAct());if(k==='escape'){if(!sheet.hidden)closeSheet();if(!mapEl.hidden)toggleMap()}});addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=0});addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
 const cv=R.domElement,ray=new T.Raycaster(),ndc=new T.Vector2(),gp=new T.Plane(new T.Vector3(0,1,0),0),hit=new T.Vector3(),ptr=new Map();let drag=null,pinch=0;
 cv.addEventListener('pointerdown',e=>{ptr.set(e.pointerId,[e.clientX,e.clientY]);if(ptr.size===2){const p=[...ptr.values()];pinch=Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]);drag=null;return}drag={x:e.clientX,y:e.clientY,t:performance.now(),yaw:camYaw,pitch:camPitch,id:e.pointerId,moved:false};try{cv.setPointerCapture(e.pointerId)}catch(x){}});
 cv.addEventListener('pointermove',e=>{if(ptr.has(e.pointerId))ptr.set(e.pointerId,[e.clientX,e.clientY]);if(ptr.size===2&&pinch){const p=[...ptr.values()],l=Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]);camDist=clamp(camDist*pinch/l,2.2,14);pinch=l;return}if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>8)drag.moved=true;if(drag.moved){camYaw=drag.yaw-dx*.0062;camPitch=clamp(drag.pitch+dy*.0042,-.32,1.15)}});
 const pup=e=>{ptr.delete(e.pointerId);if(ptr.size<2)pinch=0;if(drag&&!drag.moved&&performance.now()-drag.t<400&&!paused&&!driving&&e.type==='pointerup'){const r=cv.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(ndc,cam);gp.constant=-pos.y;if(ray.ray.intersectPlane(gp,hit)&&hit.distanceTo(pos)<70){goTo=hit.clone();tapM.position.set(hit.x,gy(hit.x,hit.z)+.05,hit.z);tapT=1}}drag=null};
 cv.addEventListener('pointerup',pup);cv.addEventListener('pointercancel',pup);cv.addEventListener('wheel',e=>{camDist=clamp(camDist+e.deltaY*.008,2.2,14);e.preventDefault()},{passive:false});
 const jb=$('#w-joy'),jk=$('#w-joy i');let jid=null;const jmove=e=>{const r=jb.getBoundingClientRect(),m=r.width/2-12;let dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2;const l=Math.hypot(dx,dy);if(l>m){dx*=m/l;dy*=m/l}joy.x=dx/m;joy.y=dy/m;jk.style.transform='translate('+dx+'px,'+dy+'px)';goTo=null},jend=()=>{jid=null;joy.x=joy.y=0;jk.style.transform=''};
 jb.addEventListener('pointerdown',e=>{jid=e.pointerId;try{jb.setPointerCapture(jid)}catch(x){}jmove(e)});jb.addEventListener('pointermove',e=>{if(e.pointerId===jid)jmove(e)});jb.addEventListener('pointerup',jend);jb.addEventListener('pointercancel',jend);
 function jump(){if(!paused&&!driving&&jy<=.001){jv=4.4;sfx('jump')}}$('[data-jump]').addEventListener('click',jump);
 const runB=$('[data-run]');let running=false;runB.addEventListener('click',()=>{running=!running;runB.setAttribute('aria-pressed',String(running))});

/* ---------- HUD ---------- */
 const hName=$('[data-hname]'),hCnt=$('[data-hcnt]'),hTask=$('[data-htask]'),hDist=$('[data-hdist]'),hDir=$('[data-hdir]'),act=$('[data-act]');
 const seen=q=>!!W.disc[q.id],stamped=id=>!!S.stamps[id],nSeen=()=>DS.filter(seen).length;
 ST.forEach(q=>{if(S.stamps[q.id]&&S.stamps[q.id].mission&&!W.disc[q.id])W.disc[q.id]=S.stamps[q.id].d||'1'});
 function refresh(){hCnt.textContent=nSeen()+'/'+DS.length}
 let hint=W.hint!==0;$('[data-hint]').addEventListener('click',()=>{hint=!hint;W.hint=hint?1:0;save();toast(hint?'أدلّك على أقرب شي ما شفته':'بدون دليل، تمشّ على كيفك')});
 const mc=$('#w-mini'),mg=mc.getContext('2d');
 function drawMini(){const w=mc.width,o=Z[zone],k=w/92/(.4*0+1),D=o.D;mg.save();mg.clearRect(0,0,w,w);mg.fillStyle='#e6d4ae';mg.fillRect(0,0,w,w);mg.translate(w/2,w*.58);mg.rotate(camYaw);mg.scale(k*.4,k*.4);mg.translate(-(pos.x-D.x0)/.4,-(pos.z+D.y1)/.4);mg.imageSmoothingEnabled=true;const sx=clamp((pos.x-D.x0)/.4-200,0,o.nw),sy=clamp((pos.z+D.y1)/.4-200,0,o.nh);mg.drawImage(o.map,sx,sy,Math.min(400,o.nw-sx),Math.min(400,o.nh-sy),sx,sy,Math.min(400,o.nw-sx),Math.min(400,o.nh-sy));const q=.4*k,dot=(x,z,c,r)=>{mg.fillStyle=c;mg.beginPath();mg.arc((x-D.x0)/.4,(z+D.y1)/.4,r/q,0,7);mg.fill();mg.strokeStyle='#fff';mg.lineWidth=2/q;mg.stroke()};
  DS.forEach(s=>{if(s.zone===zone)dot(s.x,s.z,seen(s)?'#3f8a55':'#e0a52c',s.kind==='p'?6:4)});mg.restore();
  mg.save();mg.translate(w/2,w*.58);mg.rotate(camYaw-heading+PI);mg.fillStyle='#0f3d2e';mg.strokeStyle='#fff';mg.lineWidth=2.5;mg.beginPath();mg.moveTo(0,-12);mg.lineTo(-8,8);mg.lineTo(0,3);mg.lineTo(8,8);mg.closePath();mg.fill();mg.stroke();mg.restore()}
 const sheet=$('#w-sheet'),slip=$('#w-slip');let slipD=null,slipT=0;
 /* the slip shows by itself and never stops you; the card opens only when you ask for it */
 function showSlip(q){slipD=q;$('[data-sl-k]').textContent=KIND[q.kind];$('[data-sl-n]').textContent=q.name;$('[data-sl-h]').textContent=q.hook;const i=$('[data-sl-i]'),p=DATA.ph[q.img];i.hidden=!p;if(p){i.src='img/'+q.img+'.jpg';i.alt=''}slip.hidden=false;slip.classList.remove('in');void slip.offsetWidth;slip.classList.add('in');slipT=11}
 const KIND={p:'مكان جديد في جوازك',d:'شي ما تعرفه',c:'من أهل الصنعة',i:'من داخل',o:'صورة قديمة'};
 function openCard(q){if(!q)return;slip.hidden=true;goTo=null;if(driving)leave();paused=true;sheet.hidden=false;sheet.scrollTop=0;$('[data-sh-k]').textContent=KIND[q.kind];$('[data-sh-name]').textContent=q.name;$('[data-sh-about]').textContent=q.txt;
  const f=$('[data-sh-fig]'),p=DATA.ph[q.img];f.hidden=!p;if(p){const i=$('[data-sh-img]');i.src='img/'+q.img+'.jpg';i.alt=p[0];i.width=p[5];i.height=p[6];const c=$('[data-sh-cap]');c.textContent=p[0]+(p[1]==='غير معروف'?'':'. تصوير '+p[1])+' · ';const lk=(h,x)=>{if(!h)return x;const a=d.createElement('a');a.href=h;a.textContent=x;a.rel='noopener';return a};c.append(lk(p[3],/unsplash/.test(p[3])?'Unsplash':/wikipedia/.test(p[3])?'ويكيبيديا':'كومنز'),' · ',lk(p[4],p[2]))}
  const sr=$('[data-sh-src]');sr.hidden=!q.src;if(q.src){sr.textContent='المصدر: ';const a=d.createElement('a');a.href=q.src[1];a.textContent=q.src[0];a.rel='noopener';sr.append(a)}
  const fl=$('[data-sh-fieldw]');fl.hidden=!q.field;$('[data-sh-field]').textContent=q.field||'';$('[data-sh-page]').setAttribute('href',q.page);voiceSet(q.id);$('[data-sh-close]').focus({preventScroll:true})}
 function closeSheet(){sheet.hidden=true;paused=false;voiceStop()}$('[data-sh-close]').addEventListener('click',closeSheet);$('[data-sl-more]').addEventListener('click',()=>openCard(slipD));$('[data-sl-x]').addEventListener('click',()=>{slip.hidden=true});
 const toastEl=$('#w-toast');let tt=0;function toast(t){toastEl.textContent=t;toastEl.hidden=false;clearTimeout(tt);tt=setTimeout(()=>{toastEl.hidden=true},2600)}
 const mapEl=$('#w-map'),mapC=$('#w-mapc'),mp=mapC.getContext('2d');
 function toggleMap(){if(mapEl.hidden){mapEl.hidden=false;paused=true;drawMap();listMap()}else{mapEl.hidden=true;paused=false}}$$('[data-map]').forEach(b=>b.addEventListener('click',toggleMap));
 function drawMap(){const r=mapC.getBoundingClientRect(),o=Z[zone],D=o.D;mapC.width=Math.round(r.width*2);mapC.height=Math.round(r.height*2);const w=mapC.width,h=mapC.height,x0=zone==='kut'?-460:D.x0,x1=zone==='kut'?230:D.x0+D.w*.4,s=Math.max(w/(x1-x0),0),cy=zone==='kut'?-10:-(D.y1-D.h*.2),ox=-x0*s,oy=h/2-cy*s;
  mp.fillStyle='#e4d0a8';mp.fillRect(0,0,w,h);mp.drawImage(o.map,ox+D.x0*s,oy-D.y1*s,D.w*.4*s,D.h*.4*s);const m=(x,z)=>[ox+x*s,oy+z*s];mp.font='600 '+Math.round(w/36)+'px "IBM Plex Sans Arabic", Plex, sans-serif';mp.textAlign='center';mp.direction='rtl';
  DS.forEach(q=>{if(q.zone!==zone)return;const p=m(q.x,q.z),big=q.kind==='p';mp.fillStyle=seen(q)?'#3f8a55':big?'#8e5a2a':'#e0a52c';mp.beginPath();mp.arc(p[0],p[1],w/(big?90:150),0,7);mp.fill();mp.strokeStyle='#fff';mp.lineWidth=3;mp.stroke();if(!big)return;mp.lineWidth=6;mp.strokeStyle='rgba(255,248,234,.92)';mp.strokeText(q.name,p[0],p[1]-w/55);mp.fillStyle='#1d1712';mp.fillText(q.name,p[0],p[1]-w/55)});
  const e=m(pos.x,pos.z);mp.save();mp.translate(e[0],e[1]);mp.rotate(PI-heading);mp.fillStyle='#0f3d2e';mp.strokeStyle='#fff';mp.lineWidth=3;mp.beginPath();mp.moveTo(0,-16);mp.lineTo(-11,11);mp.lineTo(0,5);mp.lineTo(11,11);mp.closePath();mp.fill();mp.stroke();mp.restore()}
 function listMap(){const ul=$('[data-maplist]');ul.innerHTML='';const row=(n0,m0,fn,on)=>{const li=d.createElement('li'),b=d.createElement('button'),n=d.createElement('b'),m=d.createElement('small');b.type='button';n.textContent=n0;m.textContent=m0;if(on)b.className='on';b.append(n,m);b.addEventListener('click',fn);li.appendChild(b);ul.appendChild(li)};
  ST.forEach(s=>row(s.name,(seen(s)?'شفته':'ما شفته')+' · '+(s.zone!==zone?'بالوانيت':Math.round(Math.hypot(s.x-pos.x,s.z-pos.z))+' م'),()=>{toggleMap();travel(s.zone,s.x,s.z)},seen(s)));
  const L=DS.filter(q=>q.kind!=='p'),g=L.filter(seen);$('[data-found-h]').textContent='الحكايات: '+g.length+' من '+L.length;const u2=$('[data-found]');u2.innerHTML='';L.forEach(q=>{const li=d.createElement('li'),b=d.createElement('button');b.type='button';if(seen(q)){b.textContent=q.name;b.addEventListener('click',()=>{toggleMap();openCard(q)})}else{b.textContent=(q.zone==='kut'?'في الكوت':'في القارة');b.disabled=true}li.appendChild(b);u2.appendChild(li)})}
 const fade=$('#w-fade');
 async function travel(z,x,zz){paused=true;leave();fade.classList.add('on');await new Promise(r=>setTimeout(r,320));if(z==='qarah'&&!Z.qarah){fade.dataset.t='نمشي لجبل القارة';await loadQarah()}fade.dataset.t='';setZone(z);pos.set(x,0,zz);unstick(pos);pos.y=gy(pos.x,pos.z);goTo=null;near=null;first=true;R.shadowMap.needsUpdate=true;paused=false;setTimeout(()=>fade.classList.remove('on'),250)}

/* ---------- discoveries: no order, nothing blocks, walking up is enough ---------- */
 let crane=0,foundQ=[];
 function found(q){W.disc[q.id]=new Date().toISOString();touch();if(q.kind==='p'){if(!S.stamps.welcome)S.stamps.welcome={d:new Date().toISOString(),first:true};if(!S.stamps[q.id])S.stamps[q.id]={d:new Date().toISOString(),first:true,mission:1};sfx('stamp')}else sfx(q.id==='gahwa'?'cups':q.id==='dihriz'?'door':'found');save();refresh();showSlip(q);if(q.id==='oasis')crane=6;if(nSeen()===DS.length)setTimeout(()=>toast('شفتها كلها، صرت من أهل المكان'),4000)}
 function near2(){let b=null,bd=1e9;for(const q of DS){if(q.zone!==zone||seen(q))continue;const l=Math.hypot(q.x-pos.x,q.z-pos.z);if(l<bd){bd=l;b=q}}return b?[b,bd]:null}
 function discTick(dt){if(!slip.hidden&&!paused){slipT-=dt;if(slipT<0)slip.hidden=true}if(paused)return;if(slip.hidden||slipT<7.5){let b=null,bd=1e9;for(const q of DS){if(q.zone!==zone||seen(q))continue;const l=Math.hypot(q.x-pos.x,q.z-pos.z)-q.r;if(l<0&&l<bd){bd=l;b=q}}if(b)found(b)}}

/* ---------- action button: place info, driving, travel ---------- */
 let actK=null;
 function doAct(){if(paused&&!driving)return;if(!actK)return;if(actK.t==='info')openCard(actK.s);else if(actK.t==='drive')enter(actK.c);else if(actK.t==='leave')leave();else if(actK.t==='go')travel(actK.z,DD.ride[actK.z][0]+(actK.z==='kut'?-3.4:5),DD.ride[actK.z][1]+(actK.z==='kut'?0:-2.6))}
 act.addEventListener('click',doAct);const act2=$('[data-act2]');act2.addEventListener('click',()=>{const c=nearCar();if(driving)leave();else if(c)enter(c)});
 const nearCar=()=>{let b=null,bd=3.4;for(const c of Z[zone].cars){if(c.mv)continue;const l=Math.hypot(c.x-pos.x,c.z-pos.z);if(l<bd){bd=l;b=c}}return b};
 function enter(c){driving=c;c.v=0;c.st=0;ME.g.visible=false;camDist=Math.max(camDist,7.2);camYaw=Math.atan2(Math.cos(c.a),-Math.sin(c.a))+PI;goTo=null;sfx('car');toast('العصا تسوق، والزر ينزّلك')}
 function leave(){if(!driving)return;const c=driving;driving=null;c.v=0;for(const s of[1,-1]){const x=c.x-Math.sin(c.a)*1.6*s,z=c.z-Math.cos(c.a)*1.6*s;pos.x=x;pos.z=z;if(!solid(x,z))break}ME.g.visible=true;camDist=5.4;unstick(pos);sfx('car')}
 function updAct(){let k=null;const c=!driving&&nearCar();if(driving)k={t:'leave',l:'انزل'};else{const r=Z[zone].ride;if(Math.hypot(r.x-pos.x,r.z-pos.z)<4)k={t:'go',z:zone==='kut'?'qarah':'kut',l:zone==='kut'?'روح جبل القارة':'ارجع للكوت'};else{let s=null,sd=1e9;if(slip.hidden)for(const q of DS)if(q.zone===zone&&seen(q)){const l=Math.hypot(q.x-pos.x,q.z-pos.z);if(l<Math.min(q.r,5)&&l<sd){sd=l;s=q}}if(s)k={t:'info',s,l:s.name};else if(c)k={t:'drive',c,l:'سوق السيارة'}}}
  actK=k;const l=k?k.l:'';if(act.dataset.l!==l){act.dataset.l=l;act.hidden=!k;act.textContent=l}const two=!!(k&&k.t==='go'&&c);if(act2.hidden===two)act2.hidden=!two}

/* ---------- name tags and speech ---------- */
 const tagB=$('#w-tags'),TG=[0,1,2].map(()=>{const e=d.createElement('div');e.className='w-tag';e.innerHTML='<p hidden></p><b></b><i></i>';e.hidden=true;tagB.appendChild(e);return {e,p:e.firstChild,b:e.children[1],i:e.lastChild,n:null}});let talkT=0;const PV=new T.Vector3();
 function tags(dt){talkT-=dt;const o=Z[zone],L=[];if(!driving)for(const e of o.npc){if(!(e.name||e.job)||!e.h.g.visible)continue;const l=Math.hypot(e.x-pos.x,e.z-pos.z);if(l<9)L.push([l,e])}L.sort((a,b)=>a[0]-b[0]);const w=view.clientWidth,h=view.clientHeight;
  if(talkT<0&&L.length){talkT=6.5;const c=L.filter(q=>q[1].l.length&&q[0]<9)[0];o.npc.forEach(e=>{e.sp=null});if(c){const e=c[1];e.sp=e.l[e.li++%e.l.length]}}
  const put=[];TG.forEach((t,i)=>{const q=L[i];if(!q){t.e.hidden=true;return}const e=q[1];PV.set(e.x,e.y+(e.h.kid?1.42:1.98),e.z).project(cam);if(PV.z>1||Math.abs(PV.x)>1.05||PV.y>1){t.e.hidden=true;return}const tx=(PV.x*.5+.5)*w,ty=(-PV.y*.5+.5)*h;if(put.some(o=>Math.abs(o[0]-tx)<96&&Math.abs(o[1]-ty)<70)){t.e.hidden=true;return}put.push([tx,ty]);t.e.hidden=false;if(t.n!==e){t.n=e;t.b.textContent=e.name||e.job;t.i.textContent=e.name?e.job||'':''}const s=e.sp&&talkT>1.4?e.sp:'';if(t.p.textContent!==s){t.p.textContent=s;t.p.hidden=!s}const x=clamp((PV.x*.5+.5)*w,70,w-70),y=(-PV.y*.5+.5)*h;t.e.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) translate(-50%,-100%) scale('+clamp(1.12-q[0]*.03,.78,1).toFixed(2)+')'})}

/* Real recordings only (CC0, see SOUND-SOURCES.md). No synthesised notes, no music, no machine voice.
   A place gets a listen button only when a real recording of a person is dropped in voices/ (build.py lists it). */
let AU=null,MUTE=W.mute===1;const SND=DD.snd,BUF={};
async function auInit(){if(AU)return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;let ac;try{ac=new AC()}catch(e){return}
 const M=ac.createGain(),comp=ac.createDynamicsCompressor();M.gain.value=MUTE?0:1;M.connect(comp);comp.connect(ac.destination);
 const n=Math.floor(ac.sampleRate*1.9),ir=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const b=ir.getChannelData(c);for(let i=0;i<n;i++)b[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.4)}
 const rev=ac.createConvolver(),rg=ac.createGain();rev.buffer=ir;rg.gain.value=0;rev.connect(rg);rg.connect(M);AU={ac,M,rev,rg,L:{},log:{}};
 const names=Object.keys(SND.f),first=['murmur','leaves','birds'];const get=async k=>{try{const r=await fetch('snd/'+k+'.mp3');if(!r.ok)throw 0;const b=await new Promise(async(ok,no)=>{const q=ac.decodeAudioData(await r.arrayBuffer(),ok,no);if(q&&q.catch)q.catch(no)});BUF[k]=b;if(SND.f[k][0]==='loop')loopOn(k)}catch(e){BUF[k]=null}};
 const shots=names.filter(k=>SND.f[k][0]!=='loop'&&/stone|dirt|claybell/.test(k));await Promise.all(first.concat(shots).map(get));for(const k of names)if(!(k in BUF))await get(k)}
function loopOn(k){const ac=AU.ac,s=ac.createBufferSource(),g=ac.createGain(),p=ac.createStereoPanner?ac.createStereoPanner():null;s.buffer=BUF[k];s.loop=true;s.loopStart=SND.f[k][1];s.loopEnd=SND.f[k][2];g.gain.value=0;s.connect(g);if(p){g.connect(p);p.connect(AU.M);p.connect(AU.rev)}else{g.connect(AU.M);g.connect(AU.rev)}s.start(0,SND.f[k][1]+Math.random()*(SND.f[k][2]-SND.f[k][1])*.9);AU.L[k]={g,p,s,v:0}}
function lev(k,v,pan){const l=AU.L[k];if(!l)return;const t=AU.ac.currentTime;l.v=v;l.g.gain.setTargetAtTime(v,t,.35);if(l.p)l.p.pan.setTargetAtTime(pan||0,t,.2)}
const panOf=(x,z)=>{const dx=x-pos.x,dz=z-pos.z,l=Math.hypot(dx,dz)||1;return clamp((dx*Math.cos(camYaw)-dz*Math.sin(camYaw))/l,-1,1)*Math.min(.75,l/6)};
function shot(k,v,x,z,rate){if(!AU||MUTE||!BUF[k])return;const ac=AU.ac,s=ac.createBufferSource(),g=ac.createGain();s.buffer=BUF[k];s.playbackRate.value=rate||1;g.gain.value=v;s.connect(g);let o=g;if(x!==undefined&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=panOf(x,z);g.connect(p);o=p}o.connect(AU.M);o.connect(AU.rev);s.start();AU.log[k]=(AU.log[k]||0)+1}
const pick=(b,n)=>b+Math.floor(Math.random()*n);
function sfx(k){if(k==='found'){shot('claybell',.55)}else if(k==='stamp'){shot('knock0',.7);setTimeout(()=>shot('claybell',.6),160)}else if(k==='door')shot('creak',.5);else if(k==='car')shot('slam',.7);else if(k==='horn')shot('horn',.5);else if(k==='jump')shot(pick('dirt',4),.35);else if(k==='cups')shot('cups',.6)}
let stepPh=0,evT={},wasIn=null;
/* one-off sounds tied to a real spot: a coppersmith, a tailor's scissors, pigeons on the fort, a village rooster */
const EV={copper:[1.1,2.2,20,()=>[pick('copper',4),.34]],scissors:[2.5,5,9,()=>['scissors',.3]],pigeon:[7,10,34,()=>['pigeon',.4]],rooster:[16,24,70,()=>['rooster',.32]],goat:[11,18,45,()=>['goat',.3]],cups:[6,9,7,()=>['cups',.35]],knock:[2.2,4,14,()=>[pick('knock',2),.3]]};
function soundTick(dt,moving,spd){if(!AU||MUTE)return;const o=Z[zone],sf=surf(pos.x,pos.z),kut=zone==='kut',ins=sf===4,cave=!kut&&ins,souq=kut&&ins&&pos.x>130;
 let cr=0,cx=0,cz=0;for(const e of o.npc){const l=Math.hypot(e.x-pos.x,e.z-pos.z);if(l<24){const w=(1-l/24)**2;cr+=w;cx+=e.x*w;cz+=e.z*w}}const cp=cr>.01?panOf(cx/cr,cz/cr)*.6:0;
 lev('murmur',Math.min(1,cr/3)*(souq?.55:ins?.2:.34),cp);lev('crowd',souq?.42:kut?.30*sstep(46,10,Math.hypot(pos.x-133,pos.z-92)):0);
 let pl=1e9,px=0,pz=0;if(o.palm)for(const p of o.palm.L){const l=(p[0]-pos.x)**2+(p[2]-pos.z)**2;if(l<pl){pl=l;px=p[0];pz=p[2]}}pl=Math.sqrt(pl);const nearP=1-sstep(4,34,pl);
 lev('leaves',cave||souq?0:.06+.42*nearP,panOf(px,pz)*.5);lev('birds',cave||souq?0:(kut?.10:.22)+.34*nearP,-panOf(px,pz)*.4);lev('wind',cave?.10:souq?.03:kut?.14:.2+(pos.y>4?.35:0));
 lev('cicada',!kut&&!cave?.05+.16*nearP:0);
 let ed=1e9,ex=0,ez=0;for(const c of o.cars)if(c.mv&&c.v>1){const l=Math.hypot(c.x-pos.x,c.z-pos.z);if(l<ed){ed=l;ex=c.x;ez=c.z}}const me=driving?1:0;lev('engine',me?.34+Math.abs(driving.v)*.02:(ins?.15:.5)*Math.max(0,1-ed/30)**2,me?0:panOf(ex,ez));if(AU.L.engine)AU.L.engine.s.playbackRate.setTargetAtTime(me?.8+Math.abs(driving.v)*.075:1.1,AU.ac.currentTime,.15);
 let ff=0,fx=0,fz=0;for(const q of SND.p){if(q[3]!==zone)continue;const l=Math.hypot(q[1]-pos.x,q[2]-pos.z);if(q[0]==='fire'){ff=Math.max(ff,Math.max(0,1-l/16)**2);fx=q[1];fz=q[2];continue}const E=EV[q[0]];if(!E||l>E[2])continue;const id=q[0];evT[id]=evT[id]===undefined?Math.random()*E[0]:evT[id]-dt/Math.max(1,SND.p.filter(w=>w[0]===id&&w[3]===zone&&Math.hypot(w[1]-pos.x,w[2]-pos.z)<E[2]).length);if(evT[id]<0){evT[id]=E[0]+Math.random()*E[1];const s=E[3](),v=s[1]*Math.max(.12,(1-l/E[2])**1.3);shot(s[0],v,q[1],q[2],.96+Math.random()*.08);if(id==='copper'){const n=1+Math.floor(Math.random()*3);for(let i=1;i<=n;i++)setTimeout(()=>shot(pick('copper',4),v*.9,q[1],q[2],.96+Math.random()*.08),i*330)}}}
 lev('fire',.6*ff,panOf(fx,fz));
 AU.rg.gain.setTargetAtTime(cave?.55:souq?.16:ins?.12:.03,AU.ac.currentTime,.4);
 if(moving){stepPh+=dt*(spd>5?3.0:1.95);if(stepPh>1){stepPh-=1;const soft=sf===1||cave||(!kut&&!ins);shot(pick(soft?'dirt':'stone',4),(spd>5?.30:.20),undefined,undefined,.94+Math.random()*.12)}}}
function sndIcon(){const b=$('[data-snd]');b.setAttribute('aria-label',MUTE?'شغّل الصوت':'اكتم الصوت');b.classList.toggle('off',MUTE);b.querySelector('[data-snd-w]').style.display=MUTE?'none':'';b.querySelector('[data-snd-x]').style.display=MUTE?'':'none'}
$('[data-snd]').addEventListener('click',e=>{e.stopPropagation();MUTE=!MUTE;W.mute=MUTE?1:0;save();if(!MUTE)auInit();if(AU){if(!MUTE&&AU.ac.state==='suspended')AU.ac.resume();AU.M.gain.setTargetAtTime(MUTE?0:1,AU.ac.currentTime,.1)}sndIcon();toast(MUTE?'كتمت الصوت':'الصوت شغال')});sndIcon();
{const go=()=>{if(!MUTE)auInit();if(AU&&AU.ac.state==='suspended')AU.ac.resume();removeEventListener('pointerup',go,true);removeEventListener('keydown',go,true)};addEventListener('pointerup',go,true);addEventListener('keydown',go,true)}
d.addEventListener('visibilitychange',()=>{if(AU){if(d.hidden)AU.ac.suspend();else AU.ac.resume()}});
/* a real person's clip, when there is one */
let vo=null;const voiceStop=()=>{if(vo){vo.pause();vo=null}$('[data-sh-voice]').classList.remove('on')};
function voiceSet(id){voiceStop();const b=$('[data-sh-voice]'),f=(DATA.voices||{})[id];b.hidden=!f;b.dataset.f=f||''}
$('[data-sh-voice]').addEventListener('click',e=>{const f=e.currentTarget.dataset.f;if(vo){voiceStop();return}vo=new Audio('voices/'+f);vo.onended=voiceStop;vo.play().catch(voiceStop);e.currentTarget.classList.add('on')});


/* ---------- loop ---------- */
 const size=()=>{const w=view.clientWidth,h=view.clientHeight;R.setSize(w,h);cam.aspect=w/h;cam.fov=w<h?62:52;cam.updateProjectionMatrix();cullX=1e9};addEventListener('resize',size);
 const clock=new T.Clock(),camPos=new T.Vector3(),look=new T.Vector3(),tmp=new T.Vector3(),sR=new T.Vector3().crossVectors(UP,SUN).normalize(),sU=new T.Vector3().crossVectors(SUN,sR).normalize();let fps=0,fN=0,fT=0,frame=0,saveT=0,slow=0,indoor=0;
 function placeSun(){const fx=-Math.sin(camYaw),fz=-Math.cos(camYaw),cx=pos.x+fx*SR*.52,cz=pos.z+fz*SR*.52,tx=SR*2/SM;tmp.set(cx,pos.y,cz);const a=Math.round(tmp.dot(sR)/tx)*tx,b=Math.round(tmp.dot(sU)/tx)*tx,c=tmp.dot(SUN);const q=new T.Vector3().addScaledVector(sR,a).addScaledVector(sU,b).addScaledVector(SUN,c);sun.target.position.copy(q);sun.position.copy(q).addScaledVector(SUN,110);sun.target.updateMatrixWorld();sun.updateMatrixWorld();U.cen.value.set(cx,0,cz)}
 const camFree=(x,y,z)=>{const h=hAt(x,z);if(surf(x,z)===4){return y<(zone==='kut'?4.6:5.5)&&h<1.5}return h<.6||y>h+.35};
 function drive(dt,f,sd){const c=driving,rev=c.v<-.2;c.st+=(-sd*.62-c.st)*Math.min(1,dt*5);const mx=15;c.v+=(f*(f>0?6.5:c.v>.5?13:5)-c.v*.42)*dt;if(!f)c.v*=1-dt*.7;c.v=clamp(c.v,-5,mx);const na=c.a+c.v/2.9*Math.tan(c.st*(1-Math.abs(c.v)/mx*.55))*dt,nx=c.x+Math.cos(na)*c.v*dt,nz=c.z-Math.sin(na)*c.v*dt;let bad=false;for(const u of[2.3,0,-2.3])for(const v of[.85,-.85])if(hAt(nx+Math.cos(na)*u+Math.sin(na)*v,nz-Math.sin(na)*u+Math.cos(na)*v)>.4)bad=true;for(const u of[2.1,-2.1])if(hitCar(nx+Math.cos(na)*u,nz-Math.sin(na)*u,.5,c))bad=true;for(const e of Z[zone].npc)if(Math.hypot(e.x-nx-Math.cos(na)*2*Math.sign(c.v||1),e.z-nz+Math.sin(na)*2*Math.sign(c.v||1))<1.5){bad=true;if(!c.hn||performance.now()-c.hn>1500){c.hn=performance.now();sfx('horn')}}
  if(bad)c.v*=-.12;else{c.a=na;c.x=nx;c.z=nz}pos.set(c.x,gy(c.x,c.z),c.z);heading=Math.atan2(Math.cos(c.a),-Math.sin(c.a));if(!drag)camYaw+=wrap(heading+PI-camYaw)*Math.min(1,dt*(2.2))}
 function loop(){requestAnimationFrame(loop);const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;frame++;fN++;fT+=dt;U.time.value=t;if(fT>1.5){fps=fN/fT;fN=0;fT=0;if(!W.q0&&t>6&&!window.__fix){if(fps<27){if(++slow>=2&&PR>1){PR=Math.max(1,PR-.35);R.setPixelRatio(PR);size();slow=0}}else slow=0}}
  let mx=0,mz=0,ml=0;if(!paused){const f=(keys.arrowup||keys.w||keys['ص']?1:0)-(keys.arrowdown||keys.s||keys['س']?1:0)-joy.y,sd=(keys.arrowright||keys.d||keys['ي']?1:0)-(keys.arrowleft||keys.a||keys['ش']?1:0)+joy.x;
   if(driving)drive(dt,clamp(f,-1,1),clamp(sd,-1,1));else{if(Math.abs(f)+Math.abs(sd)>.08){goTo=null;const fx=-Math.sin(camYaw),fz=-Math.cos(camYaw);mx=fx*f-fz*sd;mz=fz*f+fx*sd}else if(goTo){const x=goTo.x-pos.x,z=goTo.z-pos.z,l=Math.hypot(x,z);if(l<.5)goTo=null;else{mx=x/l;mz=z/l}}}}
  if(!driving){ml=Math.hypot(mx,mz);let tg=0;if(ml>.05){tg=(running||keys.shift?6.6:2.6+1.0*Math.min(1,ml))*Math.min(1,ml*1.2);mx/=ml;mz/=ml}speedNow+=(tg-speedNow)*Math.min(1,dt*8);
   if(speedNow>.05&&ml>.05){const ox=pos.x,oz=pos.z;move(pos,mx*speedNow*dt,mz*speedNow*dt);if(goTo&&Math.hypot(pos.x-ox,pos.z-oz)<speedNow*dt*.15)goTo=null;heading+=wrap(Math.atan2(mx,mz)-heading)*Math.min(1,dt*9)}
   if(jv!==0||jy>0){jv-=12*dt;jy+=jv*dt;if(jy<=0){jy=0;jv=0}}const g0=gy(pos.x,pos.z);pos.y+=(g0-pos.y)*Math.min(1,dt*14);ME.g.position.set(pos.x,pos.y+jy,pos.z);ME.g.rotation.y=heading;anim(ME,ml>.05?speedNow:0,dt,'idle');
   if(!drag&&ml>.05&&!keys.arrowleft&&!keys.arrowright&&!keys.a&&!keys.d&&Math.abs(joy.x)<.75){camYaw+=wrap(heading+PI-camYaw)*dt*1.0}}
  // camera
  const hy=driving?1.7:ME.kid?1.2:1.58,cp=Math.cos(camPitch),dx=Math.sin(camYaw)*cp,dy=Math.sin(camPitch),dz=Math.cos(camYaw)*cp;let want=camDist;if(surf(pos.x,pos.z)===4&&!driving)want=Math.min(want,3.4);for(let s=.6;s<=want;s+=.2)if(!camFree(pos.x+dx*s,hy+dy*s,pos.z+dz*s)){want=Math.max(.9,s-.35);break}
  camD+=(want-camD)*Math.min(1,dt*(want<camD?16:3));if(first)camD=want;const sh=driving?0:Math.min(.42,camD*.10),rx=-dz/cp,rz=dx/cp;tmp.set(pos.x+dx*camD-rx*sh*0,pos.y+Math.max(.35,hy+dy*camD),pos.z+dz*camD);const gc=gy(tmp.x,tmp.z)+.3;if(tmp.y<gc)tmp.y=gc;if(first){camPos.copy(tmp)}else camPos.lerp(tmp,Math.min(1,dt*(driving?9:12)));
  if(crane>0){crane-=dt;camPos.lerp(tmp.set(pos.x-7,pos.y+9,pos.z+3),Math.min(1,dt*1.1));look.lerp(tmp.set(pos.x+60,pos.y-6,pos.z-26),Math.min(1,dt*1.4))}else{tmp.set(pos.x-dx*2.4,pos.y+hy+.10-dy*1.2+jy*.6,pos.z-dz*2.4);if(first)look.copy(tmp);else look.lerp(tmp,Math.min(1,dt*18))}
  const f0=first;first=false;cam.position.copy(camPos);cam.lookAt(look);if(ME)ME.g.visible=!driving&&camD>1.35;
  const ind=surf(pos.x,pos.z)===4?1:0;if(f0)indoor=ind;indoor+=(ind-indoor)*Math.min(1,dt*1.6);R.toneMappingExposure=window.__exp||EXP*(1+indoor*(zone==='kut'?pos.x>130?1.1:.35:1.0));
  placeSun();cull();updCars(dt);updPeople(dt);discTick(dt);setMarks(t,dt);updAct();tags(dt);soundTick(dt,!driving&&ml>.05&&speedNow>.6&&jy<=0,speedNow);if(frame%3===0)drawMini();
  R.shadowMap.needsUpdate=COARSE?frame%2===0:true;R.render(scene,cam);
  saveT+=dt;if(saveT>3){saveT=0;W.pos=[zone,Math.round(pos.x*10)/10,Math.round(pos.z*10)/10,Math.round(heading*100)/100];wr(WKEY,W)}}
 let lastPlace='';
 const gl=[];
 function setMarks(t,dt){if(frame%10===1){gl.length=0;for(const q of DS){if(q.zone!==zone||seen(q))continue;const l=Math.hypot(q.x-pos.x,q.z-pos.z);if(l<55)gl.push([l,q])}gl.sort((a,b)=>a[0]-b[0])}
  GL.forEach((k,i)=>{const g=gl[i];k.visible=!!g&&!driving;if(!k.visible)return;const q=g[1],l=Math.hypot(q.x-pos.x,q.z-pos.z);k.position.set(q.x,gy(q.x,q.z)+(q.kind==='p'?3.0:2.35)+Math.sin(t*1.6+i)*.07,q.z);const s=(q.kind==='p'?.85:.55)*(1+.12*Math.sin(t*3+i*2));k.scale.set(s,s,1);k.material.opacity=sstep(55,38,l)*.95;k.material.rotation=Math.sin(t*.7+i)*.2});
  const n=hint&&!driving?near2():null;if(n){const q=n[0],dx=q.x-pos.x,dz=q.z-pos.z,al=dx*-Math.sin(camYaw)+dz*-Math.cos(camYaw),si=dx*Math.cos(camYaw)-dz*Math.sin(camYaw);hDir.style.transform='rotate('+Math.atan2(si,al)+'rad)';const m=Math.round(n[1])+' م';if(hDist.textContent!==m)hDist.textContent=m}else if(hDist.textContent)hDist.textContent='';hDir.parentNode.hidden=!n;
  const tx=n?'شي ما شفته بعد':nSeen()===DS.length?'شفتها كلها':near2()?'تمشّ على كيفك':zone==='kut'?'باقي جبل القارة، بالوانيت':'باقي أشياء في الكوت';if(hTask.textContent!==tx)hTask.textContent=tx;
  if(tapT>0){tapT-=dt*1.6;tapM.material.opacity=Math.max(0,tapT);const s=.5+(1-tapT)*.3;tapM.scale.set(s,1,s)}
  if(frame%20===1){let b=null,bd=1e9;ST.forEach(s=>{if(s.zone!==zone)return;const l=Math.hypot(s.x-pos.x,s.z-pos.z);if(l<bd){bd=l;b=s}});const n=surf(pos.x,pos.z)===4&&zone==='kut'&&pos.x>130?'داخل سوق القيصرية':surf(pos.x,pos.z)===4&&zone==='kut'&&Math.hypot(pos.x-DD.house[2],pos.z-DD.house[3])<14?'بيت كوتي':bd<40?b.name:zone==='kut'?'الكوت، الهفوف':'جبل القارة';if(n!==lastPlace)hName.textContent=lastPlace=n}}

/* ---------- start ---------- */
 const s0=W.pos&&Array.isArray(W.pos)&&W.pos.length===4&&W.helped?W.pos:DD.start;if(s0[0]==='qarah')await loadQarah();setZone(s0[0]);pos.set(s0[1],0,s0[2]);unstick(pos);pos.y=gy(pos.x,pos.z);heading=s0[3];camYaw=heading+PI;
 refresh();size();
 window.__w={to:(x,z)=>{goTo=new T.Vector3(x,0,z)},cam:(y,p,q)=>{camYaw=y;if(p!==undefined)camPitch=p;if(q)camDist=q;first=true;cullX=1e9},go:(x,z,h)=>{pos.set(x,0,z);unstick(pos);pos.y=gy(pos.x,pos.z);if(h!==undefined){heading=h;camYaw=h+PI}first=true;cullX=1e9;return [pos.x,pos.z]},travel,state:()=>({zone,seen:Object.keys(W.disc),stamps:Object.keys(S.stamps),slip:slip.hidden?'':slipD.id,near:near2()&&[near2()[0].id,near2()[1]],paused,pos:[pos.x,pos.y,pos.z],act:act.hidden?'':act.textContent,driving:!!driving}),close:()=>{if(!sheet.hidden)closeSheet();slip.hidden=true;paused=false},open:id=>openCard(DS.filter(q=>q.id===id)[0]),snd:()=>AU?{v:Object.fromEntries(Object.entries(AU.L).map(([k,l])=>[k,+l.v.toFixed(2)])),log:AU.log,state:AU.ac.state,bad:Object.keys(BUF).filter(k=>!BUF[k])}:null,people:()=>Z[zone].npc.map(e=>[e.c,e.name,e.job,+e.x.toFixed(1),+e.z.toFixed(1)]),disc:()=>DS.map(q=>[q.id,q.zone,q.x,q.z,q.r]),solid:(x,z)=>solid(x,z),act:doAct,drive:()=>{const c=nearCar();if(c)enter(c);return !!c},joy:(x,y)=>{joy.x=x;joy.y=y},hold:v=>{paused=v},talk:()=>{talkT=-1},exp:v=>{R.toneMappingExposure=v}};
 window.__wstats=()=>({ms:window.__buildMs,calls:R.info.render.calls,tris:R.info.render.triangles,fps:Math.round(fps*10)/10,geos:R.info.memory.geometries,tex:R.info.memory.textures});window.__dbg={scene,cam,R,Z,sun,U,DD,mats,ME};
 stage(97,'ثواني');R.shadowMap.needsUpdate=true;R.info.autoReset=true;loop();window.__buildMs=Math.round(performance.now()-T0);stage(100,'جاهز');setTimeout(()=>{load.hidden=true;$('#w-help').hidden=!!W.helped},250);
 $('[data-help-ok]').addEventListener('click',()=>{$('#w-help').hidden=true;W.helped=true;save()});
 setTimeout(()=>{loadQarah().catch(()=>{qReady=null})},9000);
})().catch(e=>{console.error(e);fail('ما قدرنا نحمّل المشهد. جرّب بعد شوي، أو العب الجولة في جواز الأحساء.')});
