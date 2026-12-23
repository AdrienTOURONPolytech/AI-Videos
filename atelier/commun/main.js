import {T,cl,lerp,ease,back,fit,srand} from './lib.js';import {SHOTS,CFG} from './shots.js';
await Promise.all([document.fonts.load('900 40px Inter'),document.fonts.load('900 40px "Permanent Marker"')]);
const meta=await (await fetch('meta.json')).json();const W=1080,H=1920;
const Q=+(new URLSearchParams(location.search).get('q')||.8),FUS=!location.search.includes('brut');   // Q : finesse du rendu 3D (les textes restent en pleine définition)
T.ShaderChunk.shadowmap_pars_fragment=T.ShaderChunk.shadowmap_pars_fragment.replace(/float phi = interleavedGradientNoise\( gl_FragCoord\.xy \) \* PI2;\s*shadow = \([\s\S]*?\) \* 0\.2;/,'shadow = texture( shadowMap, shadowCoord.xyz );');   // ombre : une lecture filtrée au lieu de cinq
const gl=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});gl.setSize(W*Q,H*Q,false);gl.shadowMap.enabled=true;gl.shadowMap.autoUpdate=!FUS;gl.shadowMap.type=T.PCFShadowMap;gl.outputColorSpace=T.SRGBColorSpace;
const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');window.cv=cv;
window.DUR=meta.at(-1).e+.9;
const S0=i=>i?meta[i].s-.09:0,S1=i=>i<meta.length-1?meta[i+1].s-.09:DUR;const nz=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
const tour=meta.findIndex(m=>m.k===CFG.turn);if(tour<0)throw Error('turn '+CFG.turn);
let cur=null;
function construit(i){const m=meta[i],k=m.k,S=new T.Scene,ok=i>=tour;
 const w=(mot,n=1)=>{let c=0;for(const[x,s]of m.words)if(nz(x)===nz(mot)||(/['’]/.test(x)&&nz(x).endsWith(nz(mot)))||(x.includes('-')&&x.split('-').some(q=>nz(q)===nz(mot)))){if(++c===n)return Math.max(0,s-S0(i))}throw Error(`${k}: mot introuvable « ${mot} » dans ${m.words.map(q=>q[0])}`)};
 srand(i*37+11);if(!SHOTS[k])throw Error('plan manquant '+k);const sh=SHOTS[k](S,{w,D:S1(i)-S0(i),ok}),U=S.userData,ind=U.ind,n=U.nuit;
 const sky=U.sky||(ok?'#cdeeff':'#dfe4e6');S.background=new T.Color(sky);if(!ind)S.fog=new T.Fog(sky,30,ok?120:95);
 S.add(new T.HemisphereLight(n?'#8fa3d8':ok?'#ffffff':'#eef2f6',n?'#39405c':ok?'#b9c99a':'#9a9c94',n?1.25:2.15));const d=new T.DirectionalLight(n?'#a9bcf5':ok?'#fff1d6':'#f6f2ea',n?.9:ok?2.3:1.9);d.position.set(7,15,12);d.castShadow=true;d.shadow.mapSize.set(2048,2048);Object.assign(d.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:1,far:50});d.shadow.bias=-.0008;d.shadow.normalBias=.08;S.add(d);
 return{i,k,S,ok,ind,sh}}
/* objets qui ne bougent jamais pendant le plan : fusionnés en un seul (dix fois moins d'appels de dessin) */
const maillage=S=>{const L=[];S.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh)L.push(o)});return L};
const vu=o=>{for(let p=o;p;p=p.parent)if(!p.visible)return false;return true};
function fixes(i){const c=construit(i),L=maillage(c.S),fin=S1(i)-S0(i),n=Math.max(20,Math.ceil(fin/.07));const ok=L.map(()=>true),A=L.map(()=>null);
 for(let j=0;j<=n;j++){c.sh.up?.(fin*j/n);c.S.updateMatrixWorld(true);L.forEach((o,q)=>{if(!ok[q])return;const e=o.matrixWorld.elements,m=o.material,a=A[q];if(!vu(o))return ok[q]=false;const h=m.color?.getHex();
  if(!a){A[q]={e:e.slice(),m,h,op:m.opacity,g:o.geometry};return}if(a.m!==m||a.h!==h||a.op!==m.opacity||a.g!==o.geometry){ok[q]=false;return}for(let z=0;z<16;z++)if(Math.abs(e[z]-a.e[z])>1e-4){ok[q]=false;return}})}
 c.S.traverse(o=>o.geometry?.dispose());return ok}
function fusionne(c,ok){const L=maillage(c.S);if(L.length!==ok.length)return console.log('fusion impossible : '+c.k);c.sh.up?.(0);c.S.updateMatrixWorld(true);const G={};
 L.forEach((o,q)=>{const m=o.material;if(!ok[q]||!m.isMeshLambertMaterial||m.map||m.transparent||m.side!==T.FrontSide||m.emissive.getHex()||m.flatShading||!o.geometry.attributes.normal)return;const e=o.matrixWorld.elements,pres=Math.hypot(e[12],e[14])<30;(G[(o.castShadow&&pres?1:0)+''+(o.receiveShadow?1:0)]??=[]).push(o)});
 for(const k in G){const L=G[k];let nv=0,ni=0;for(const o of L){nv+=o.geometry.attributes.position.count;ni+=o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count}
  const P=new Float32Array(nv*3),N=new Float32Array(nv*3),C=new Float32Array(nv*3),I=new Uint32Array(ni),v=new T.Vector3,nm=new T.Matrix3;let a=0,b=0;
  for(const o of L){const g=o.geometry,p=g.attributes.position,n=g.attributes.normal,x=g.index,inv=o.matrixWorld.determinant()<0,{r,g:gg,b:bb}=o.material.color;nm.getNormalMatrix(o.matrixWorld);
   for(let j=0;j<p.count;j++){v.fromBufferAttribute(p,j).applyMatrix4(o.matrixWorld);P.set([v.x,v.y,v.z],(a+j)*3);v.fromBufferAttribute(n,j).applyMatrix3(nm).normalize();N.set([v.x,v.y,v.z],(a+j)*3);C.set([r,gg,bb],(a+j)*3)}
   const c=x?x.count:p.count;for(let j=0;j<c;j+=3){const q=[0,1,2].map(z=>a+(x?x.getX(j+z):j+z));if(inv)q.reverse();I.set(q,b+j)}a+=p.count;b+=c;o.layers.mask=0}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('color',new T.BufferAttribute(C,3));g.setIndex(new T.BufferAttribute(I,1));
  const m=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true}));m.castShadow=k[0]=='1';m.receiveShadow=k[1]=='1';m.frustumCulled=false;c.S.add(m)}}
function load(i,simple){if(cur?.i===i)return cur;cur?.S.traverse(o=>o.geometry?.dispose());const ok=FUS&&!simple?fixes(i):null;cur=construit(i);if(ok)fusionne(cur,ok);cur.n=0;return cur}
/* halo et vignette : peints une fois, puis posés d'un coup */
const voiles={};const voile=(ok,halo)=>voiles[ok+'|'+halo]??=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 if(halo){const r=g.createRadialGradient(W*.55,H*.3,20,W*.55,H*.3,W*.95);r.addColorStop(0,ok?'rgba(255,248,225,.30)':'rgba(255,255,255,.30)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,W,H)}
 const vg=g.createRadialGradient(W/2,H*.45,H*.35,W/2,H*.45,H*.72);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(10,12,20,${ok?.28:.42})`);g.fillStyle=vg;g.fillRect(0,0,W,H);return c})();
const cam=new T.PerspectiveCamera(50,W/H,.1,300);const CY='#f3ff3a';
function outlined(t,x,y,size,fill,sw){g.lineJoin='round';g.textAlign='center';g.textBaseline='middle';g.lineWidth=sw;g.strokeStyle='#0c0c0e';g.strokeText(t,x,y+3);g.fillStyle=fill;g.fillText(t,x,y)}
window.draw=t=>{
 let i=0;while(i<meta.length-1&&t>=meta[i+1].s-.09)i++;const c=load(i),sh=c.sh,lt=t-S0(i),fin=S1(i)-S0(i);
 sh.up?.(lt);let ci=0;while(ci<sh.cam.length-1&&lt>=sh.cam[ci+1][0])ci++;const q=sh.cam[ci],e1=ci<sh.cam.length-1?sh.cam[ci+1][0]:fin,p=ease((lt-q[0])/(e1-q[0]))*.55+cl((lt-q[0])/(e1-q[0]))*.45;
 const v=(a,b)=>a.map((x,j)=>lerp(x,b[j],p));const L=v(q[2],q[4]),P=v(q[1],q[3]);let sk=0;for(const a of sh.shake||[])if(lt>a)sk+=Math.exp(-(lt-a)*9)*.22;
 cam.fov=q[5]+(lt-q[0]<.18?(1-(lt-q[0])/.18)*5:0);cam.updateProjectionMatrix();cam.position.set(P[0]+Math.sin(t*1.7)*.04+Math.sin(t*71)*sk,P[1]+Math.sin(t*2.3)*.03+Math.cos(t*83)*sk,P[2]);cam.lookAt(...L);if(FUS)gl.shadowMap.needsUpdate=c.n++%2==0||Math.abs(t-(c.t??-9))>.05;c.t=t;gl.render(c.S,cam);
 g.filter=c.ok?'saturate(1.12)':'saturate(.92)';g.drawImage(gl.domElement,0,0,W,H);g.filter='none';
 g.drawImage(voile(c.ok,!c.ind&&!c.S.userData.nuit),0,0);
 if(sh.noir){const a=sh.noir(lt);if(a>0){g.fillStyle=`rgba(0,0,0,${a})`;g.fillRect(0,0,W,H)}}
 for(const[a,tx,x=.5,y=.13,b=99]of sh.bu||[])if(lt>=a&&lt<b){const k=back((lt-a)/.22);g.save();g.translate(W*x,H*y);g.scale(k,k);const ls=tx.split('|');let z=Math.min(...ls.map(l=>fit(g,l,W*.72,70)));g.font=`900 ${z}px Inter`;const w=Math.max(...ls.map(l=>g.measureText(l).width))+90,h=z*1.12*ls.length+66;const dx=Math.min(0,W*(1-x)-w/2-24)+Math.max(0,w/2+24-W*x);g.translate(dx,0);g.beginPath();g.roundRect(-w/2,-h/2,w,h,46);g.moveTo(-40,h/2-4);g.lineTo(-58,h/2+68);g.lineTo(30,h/2-4);g.fillStyle='#fff';g.strokeStyle='#0c0c0e';g.lineWidth=16;g.lineJoin='round';g.stroke();g.fill();g.fillStyle='#0c0c0e';g.textAlign='center';g.textBaseline='middle';ls.forEach((l,j)=>g.fillText(l,0,4+(j-(ls.length-1)/2)*z*1.12));g.restore()}
 for(const[a,tx,y=.2,x=.5,b=99]of sh.st||[])if(lt>=a&&lt<b){const u=cl((lt-a)/.14),k=lerp(2.4,1,u*u);g.save();g.globalAlpha=Math.min(1,u*2);g.translate(W*x,H*y);g.rotate(-.15);g.scale(k,k);const z=fit(g,tx,W*.62,128),w=g.measureText(tx).width+70,h=z*1.35;if(CFG.fondTampon){g.fillStyle='rgba(255,255,255,.95)';g.fillRect(-w/2,-h/2,w,h)}g.lineWidth=13;g.strokeStyle='#e3101c';g.strokeRect(-w/2,-h/2,w,h);outlined(tx,0,5,z,'#e3101c',20);g.restore()}
 const m=meta[i];let wd=null,ws=0;for(const[x,s]of m.words)if(t>=s-.03){wd=x;ws=s-.03}
 if(wd){const tx=wd.toUpperCase(),k=lerp(.72,1,back((t-ws)/.12));g.save();g.translate(W/2,H*.7);g.scale(k,k);const z=fit(g,tx,W*.8,112);outlined(tx,0,0,z,CY,26);g.restore()}
 return cv.toDataURL('image/jpeg',.93)};
/* bruitages : [seconde, nom, volume, durée] — un tampon fait « boum » tout seul */
window.sons=()=>{const o=[];meta.forEach((m,i)=>{const sh=load(i,1).sh;for(const[a,,,,b]of sh.st||[])o.push([S0(i)+a+.1,'boum',.5]);for(const s of sh.son||[])o.push([S0(i)+s[0],...s.slice(1)])});return{sons:o,tour:S0(tour),chute:CFG.chute?S0(meta.findIndex(m=>m.k===CFG.chute)):null,musique:CFG.musique||null,calme:(CFG.calme||[]).map(k=>{const i=meta.findIndex(m=>m.k===k);if(i<0)throw Error('calme '+k);return[S0(i),S1(i)]})}};
window.ready=1;
