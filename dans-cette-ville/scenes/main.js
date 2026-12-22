import {T,cl,lerp,ease,back,fit} from './lib.js';import {SHOTS,OV,DOLLY} from './shots.js';
await Promise.all([document.fonts.load('900 40px Inter'),document.fonts.load('900 40px "Permanent Marker"')]);
const meta=await (await fetch('meta.json')).json();const W=1080,H=1920;
const gl=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});gl.setSize(W,H,false);gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap;gl.outputColorSpace=T.SRGBColorSpace;
const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');document.body.append(cv);
const INDOOR=['canape','pates','prix','cantine','epinards','deputes'];const HAPPY=k=>meta.findIndex(m=>m.k===k)>=meta.findIndex(m=>m.k==='melenchon');
let cur=null;
function load(i){if(cur?.i===i)return cur;const k=meta[i].k,S=new T.Scene,ok=HAPPY(k),ind=INDOOR.includes(k);
 cur?.S.traverse(o=>{o.geometry?.dispose()});
 const sky=ok?'#eaf7ff':'#eceff0';S.background=new T.Color(sky);if(!ind)S.fog=new T.Fog(sky,30,ok?120:95);
 S.add(new T.HemisphereLight(ok?'#ffffff':'#eef2f6',k==='pardon'?'#f3e2c8':ok?'#b9c99a':'#9a9c94',ok?2.15:2.15));const d=new T.DirectionalLight(ok?'#fff1d6':'#f6f2ea',ok?2.3:1.9);d.position.set(7,15,12);d.castShadow=true;d.shadow.mapSize.set(1536,1536);Object.assign(d.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:1,far:50});d.shadow.bias=-.0008;d.shadow.normalBias=.03;S.add(d);
 return cur={i,k,S,ok,ind,sh:SHOTS[k](S)}}
const cam=new T.PerspectiveCamera(50,W/H,.1,300);
const CY='#f3ff3a';
function outlined(t,x,y,size,fill,sw){g.lineJoin='round';g.textAlign='center';g.textBaseline='middle';g.lineWidth=sw;g.strokeStyle='#0c0c0e';g.strokeText(t,x,y+3);g.fillStyle=fill;g.fillText(t,x,y)}
window.DUR=meta.at(-1).e+.9;window.draw=t=>{
 let i=0;while(i<meta.length-1&&t>=meta[i+1].s-.09)i++;const s0=i?meta[i].s-.09:0;const c=load(i),sh=c.sh,A=meta[i].w,x=t-s0;let j=0;while(j<A.length-2&&x>=A[j+1][0])j++;const lt=lerp(A[j][1],A[j+1][1],cl((x-A[j][0])/(A[j+1][0]-A[j][0]))),fin=A.at(-1)[1];
 sh.up(lt);let ci=0;while(ci<sh.cam.length-1&&lt>=sh.cam[ci+1][0])ci++;const q=sh.cam[ci],e1=ci<sh.cam.length-1?sh.cam[ci+1][0]:fin,p=ease((lt-q[0])/(e1-q[0]))*.55+cl((lt-q[0])/(e1-q[0]))*.45;
 const v=(a,b)=>a.map((x,j)=>lerp(x,b[j],p));const L=v(q[2],q[4]),P=v(q[1],q[3]).map((x,j)=>L[j]+(x-L[j])*(DOLLY[c.k]||1));let sk=0;for(const a of sh.fx?.shake||[])if(lt>a)sk+=Math.exp(-(lt-a)*9)*.22;
 cam.fov=q[5]+(lt-q[0]<.18?(1-(lt-q[0])/.18)*5:0);cam.updateProjectionMatrix();cam.position.set(P[0]+Math.sin(t*1.7)*.04+Math.sin(t*71)*sk,P[1]+Math.sin(t*2.3)*.03+Math.cos(t*83)*sk,P[2]);cam.lookAt(...L);gl.render(c.S,cam);
 g.filter=c.ok?'saturate(1.12)':'saturate(.92)';g.drawImage(gl.domElement,0,0);g.filter='none';
 if(!c.ind){const r=g.createRadialGradient(W*.55,H*.3,20,W*.55,H*.3,W*.95);r.addColorStop(0,c.ok?'rgba(255,248,225,.30)':'rgba(255,255,255,.30)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,W,H)}
 const vg=g.createRadialGradient(W/2,H*.45,H*.35,W/2,H*.45,H*.72);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(10,12,20,${c.ok?.28:.42})`);g.fillStyle=vg;g.fillRect(0,0,W,H);
 const ov=OV[c.k]||{};
 for(const[a,b,tx,x,y]of ov.bu||[])if(lt>=a&&lt<b){const k=back((lt-a)/.22);g.save();g.translate(W*x,H*y);g.scale(k,k);const ls=tx.split('|');let z=Math.min(...ls.map(l=>fit(g,l,W*.72,70)));g.font=`900 ${z}px Inter`;const w=Math.max(...ls.map(l=>g.measureText(l).width))+90,h=z*1.12*ls.length+66;g.beginPath();g.roundRect(-w/2,-h/2,w,h,46);g.moveTo(-40,h/2-4);g.lineTo(-58,h/2+68);g.lineTo(30,h/2-4);g.fillStyle='#fff';g.strokeStyle='#0c0c0e';g.lineWidth=16;g.lineJoin='round';g.stroke();g.fill();g.fillStyle='#0c0c0e';g.textAlign='center';g.textBaseline='middle';ls.forEach((l,j)=>g.fillText(l,0,4+(j-(ls.length-1)/2)*z*1.12));g.restore()}
 for(const[a,tx,y,x=.5,b=99]of ov.st||[])if(lt>=a&&lt<b){const u=cl((lt-a)/.14),k=lerp(2.4,1,u*u);g.save();g.globalAlpha=Math.min(1,u*2);g.translate(W*x,H*y);g.rotate(-.15);g.scale(k,k);const z=fit(g,tx,W*.62,128),w=g.measureText(tx).width+70,h=z*1.35;g.lineWidth=13;g.strokeStyle='#e3101c';g.strokeRect(-w/2,-h/2,w,h);outlined(tx,0,5,z,'#e3101c',20);g.restore()}
 const m=meta[i];let wd=null,ws=0;for(const[x,s]of m.words)if(t>=s-.03){wd=x;ws=s-.03}
 if(wd){const tx=wd.toUpperCase(),k=lerp(.72,1,back((t-ws)/.12));g.save();g.translate(W/2,H*.7);g.scale(k,k);const z=fit(g,tx,W*.8,112);outlined(tx,0,0,z,CY,26);g.restore()}
 return cv.toDataURL('image/jpeg',.93)};
window.shotOf=t=>{let i=0;while(i<meta.length-1&&t>=meta[i+1].s-.09)i++;return meta[i].k};window.ready=1;
