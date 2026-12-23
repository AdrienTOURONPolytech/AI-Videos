import {T,cl,lerp,ease,back,fit} from './lib.js';import {V} from './plans.js';
await Promise.all([document.fonts.load('900 40px Inter'),document.fonts.load('900 40px "Permanent Marker"')]);
const meta=await (await fetch('meta.json')).json();const W=1080,H=1920;
const gl=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});const BR=location.search==='?b'?2.5:1;gl.setSize(W/BR,H/BR,false);gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap;gl.outputColorSpace=T.SRGBColorSpace;
const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');document.body.append(cv);
const net=w=>w.toLowerCase().replace(/’/g,"'").replace(/[^a-zà-ÿœ0-9'’-]/g,'');
const debut=i=>i?meta[i].s-.09:0,TOUR=meta.findIndex(m=>m.k===V.tournant);
const mk=i=>(w,d=0)=>{if(typeof w==='number')return w+d;if(w==null)return 99;const[q,n=0]=w.split('#');const Q=net(q),dec=x=>[net(x),net(x).split(/['’]/).pop()];let c=meta[i].words.filter(([x])=>dec(x).includes(Q));if(!c.length)c=meta[i].words.filter(([x])=>dec(x).some(y=>y.startsWith(Q)));if(!c[n])throw Error('mot absent : '+w+' dans '+meta[i].k);return c[n][1]-debut(i)+d};
const PL=meta.map((m,i)=>{const p=V.plans[m.k];if(!p)throw Error('plan absent : '+m.k);const W=mk(i);p.W=W;p.cams=(typeof p.cam==='function'?p.cam(W):p.cam).map(c=>[W(c[0]),...c.slice(1)]);p.ST=(p.st||[]).map(([tx,a,y=.2,x=.5,b=99])=>[W(a),tx,y,x,W(b)]);p.BU=(p.bu||[]).map(([tx,a=.15,b=99,x=.5,y=.14])=>[W(a),W(b),tx,x,y]);for(const s of p.ST)for(const b of p.BU){const y=b[4];if(s[0]<b[1]&&s[4]>b[0]&&Math.abs(s[2]-y)<.15){if(s[0]<b[0]-.45)s[4]=b[0];else s[2]=y+.15}}p.FX=(p.fx||[]).map(([n,a=0,g=.4,d])=>[n,W(a)+debut(i),g,d]).concat(p.ST.map(s=>['thud',s[0]+debut(i)+.1,.5]));return p});
window.FX={tournant:debut(TOUR<0?0:TOUR),calme:(V.calme||[]).map(k=>{const i=meta.findIndex(m=>m.k===k);return[debut(i),i<meta.length-1?debut(i+1):meta.at(-1).e+.9]}),ev:PL.flatMap(p=>p.FX).concat(PL.flatMap((p,i)=>p.foule?[['crowd',debut(i),p.foule,(i<meta.length-1?debut(i+1):meta.at(-1).e+.9)-debut(i)]]:[]))};
let cur=null;
function load(i){if(cur?.i===i)return cur;const k=meta[i].k,p=PL[i],S=new T.Scene,ok=p.ok??(i>=TOUR),ind=!!p.in,n=p.nuit;
 cur?.S.traverse(o=>{o.geometry?.dispose()});
 const sky=p.ciel||(n?'#1b2747':ok?'#eaf7ff':'#eceff0');S.background=new T.Color(sky);if(!ind)S.fog=new T.Fog(sky,30,p.brume||(ok?120:95));
 S.add(new T.HemisphereLight(n?'#a9bdf0':ok?'#ffffff':'#eef2f6',n?'#4a5272':ok?'#b9c99a':'#9a9c94',n?1.5:2.15));const d=new T.DirectionalLight(n?'#c4d4ff':ok?'#fff1d6':'#f6f2ea',n?1.35:ok?2.3:1.9);d.position.set(7,15,12);d.castShadow=true;d.shadow.mapSize.set(1536/BR,1536/BR);Object.assign(d.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:1,far:50});d.shadow.bias=-.0008;d.shadow.normalBias=.03;S.add(d);
 const c={i,k,S,ok,ind,n,p};c.up=p.c(S,p.W)||(()=>{});return cur=c}
const cam=new T.PerspectiveCamera(50,W/H,.1,300);
const CY='#f3ff3a';
function outlined(t,x,y,size,fill,sw){g.lineJoin='round';g.textAlign='center';g.textBaseline='middle';g.lineWidth=sw;g.strokeStyle='#0c0c0e';g.strokeText(t,x,y+3);g.fillStyle=fill;g.fillText(t,x,y)}
window.DUR=meta.at(-1).e+.9;window.draw=t=>{
 let i=0;while(i<meta.length-1&&t>=debut(i+1))i++;const s0=debut(i),c=load(i),lt=t-s0,fin=(i<meta.length-1?debut(i+1):DUR)-s0,CA=c.p.cams;
 c.up(lt);let ci=0;while(ci<CA.length-1&&lt>=CA[ci+1][0])ci++;const q=CA[ci],e1=ci<CA.length-1?CA[ci+1][0]:fin,p=ease((lt-q[0])/(e1-q[0]))*.55+cl((lt-q[0])/(e1-q[0]))*.45;
 const v=(a,b)=>a.map((x,j)=>lerp(x,b[j],p)),L=v(q[2],q[4]||q[2]),P=v(q[1],q[3]||q[1].map((x,j)=>lerp(x,q[2][j],.12)));let sk=0;for(const a0 of c.p.sec||[]){const a=c.p.W(a0);if(lt>a)sk+=Math.exp(-(lt-a)*9)*.22}
 cam.fov=(q[5]||48)+(lt-q[0]<.18?(1-(lt-q[0])/.18)*5:0);cam.updateProjectionMatrix();cam.position.set(P[0]+Math.sin(t*1.7)*.04+Math.sin(t*71)*sk,P[1]+Math.sin(t*2.3)*.03+Math.cos(t*83)*sk,P[2]);cam.lookAt(...L);gl.render(c.S,cam);
 g.filter=c.ok?'saturate(1.12)':'saturate(.92)';g.drawImage(gl.domElement,0,0,W,H);g.filter='none';
 if(!c.ind&&!c.n){const r=g.createRadialGradient(W*.55,H*.3,20,W*.55,H*.3,W*.95);r.addColorStop(0,c.ok?'rgba(255,248,225,.30)':'rgba(255,255,255,.30)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,W,H)}
 const vg=g.createRadialGradient(W/2,H*.45,H*.35,W/2,H*.45,H*.72);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(10,12,20,${c.ok?.28:.42})`);g.fillStyle=vg;g.fillRect(0,0,W,H);
 for(const[a,b,tx,x,y]of c.p.BU)if(lt>=a&&lt<b){const k=back((lt-a)/.22);g.save();g.translate(W*x,H*y);g.scale(k,k);const ls=tx.split('|');let z=Math.min(...ls.map(l=>fit(g,l,W*.72,70)));g.font=`900 ${z}px Inter`;const w=Math.max(...ls.map(l=>g.measureText(l).width))+90,h=z*1.12*ls.length+66;g.beginPath();g.roundRect(-w/2,-h/2,w,h,46);g.moveTo(-40,h/2-4);g.lineTo(-58,h/2+68);g.lineTo(30,h/2-4);g.fillStyle='#fff';g.strokeStyle='#0c0c0e';g.lineWidth=16;g.lineJoin='round';g.stroke();g.fill();g.fillStyle='#0c0c0e';g.textAlign='center';g.textBaseline='middle';ls.forEach((l,j)=>g.fillText(l,0,4+(j-(ls.length-1)/2)*z*1.12));g.restore()}
 for(const[a,tx,y,x=.5,b=99]of c.p.ST)if(lt>=a&&lt<b){const u=cl((lt-a)/.14),k=lerp(2.4,1,u*u);g.save();g.globalAlpha=Math.min(1,u*2);g.translate(W*x,H*y);g.rotate(-.15);g.scale(k,k);const z=fit(g,tx,W*.62,128),w=g.measureText(tx).width+70,h=z*1.35;g.lineWidth=13;g.strokeStyle='#e3101c';g.strokeRect(-w/2,-h/2,w,h);outlined(tx,0,5,z,'#e3101c',20);g.restore()}
 const m=meta[i];let wd=null,ws=0;for(const[x,s]of m.words)if(t>=s-.03){wd=x;ws=s-.03}
 if(wd){const tx=wd.toUpperCase(),k=lerp(.72,1,back((t-ws)/.12));g.save();g.translate(W/2,H*.7);g.scale(k,k);const z=fit(g,tx,W*.8,112);outlined(tx,0,0,z,CY,26);g.restore()}
 return cv.toDataURL('image/jpeg',.93)};
window.shotOf=t=>{let i=0;while(i<meta.length-1&&t>=debut(i+1))i++;return meta[i].k};window.BORNES=meta.map((m,i)=>[m.k,debut(i),i<meta.length-1?debut(i+1):DUR]);window.ready=1;
