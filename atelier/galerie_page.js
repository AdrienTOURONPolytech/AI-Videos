import {T,srand,lerp,ease} from './lib.js';
await Promise.all([document.fonts.load('900 40px Inter'),document.fonts.load('900 40px "Permanent Marker"')]);
const mod=new URLSearchParams(location.search).get('m').split(',');const D={};for(const m of mod){const x=await import(`./${m}.js`);for(const k in x)if(k.startsWith('DEMOS'))Object.assign(D,x[k])}
const W=1080,H=1920,Q=.4;const gl=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});gl.setSize(W*Q,H*Q,false);gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap;gl.outputColorSpace=T.SRGBColorSpace;const cam=new T.PerspectiveCamera(50,W/H,.1,300);
window.noms=Object.keys(D);
/* une vignette 270x480 : démonstration « nom » à l'instant t (secondes), ok=1 : lumière de la partie joyeuse */
window.vignette=(nom,t=1.2,ok=1)=>{srand(77);const S=new T.Scene,r=D[nom](S,!!ok)||{},U=S.userData,ind=U.ind,n=U.nuit,sky=U.sky||(ok?'#cdeeff':'#dfe4e6');S.background=new T.Color(sky);if(!ind)S.fog=new T.Fog(sky,30,ok?120:95);
 S.add(new T.HemisphereLight(n?'#8fa3d8':ok?'#ffffff':'#eef2f6',n?'#39405c':ok?'#b9c99a':'#9a9c94',n?1.25:2.15));const d=new T.DirectionalLight(n?'#a9bcf5':ok?'#fff1d6':'#f6f2ea',n?.9:ok?2.3:1.9);d.position.set(7,15,12);d.castShadow=true;d.shadow.mapSize.set(1536,1536);Object.assign(d.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:1,far:50});d.shadow.bias=-.0008;d.shadow.normalBias=.08;S.add(d);
 for(let k=0;k<=8;k++)r.up?.(t*k/8);const q=r.cam||[0,[.7,3.2,11],[0,2.6,0],[.3,3,9.5],[0,2.6,0],48];cam.fov=q[5]||48;cam.updateProjectionMatrix();cam.position.set(...q[3]||q[1]);cam.lookAt(...q[4]||q[2]);gl.render(S,cam);
 const c=document.createElement('canvas');c.width=270;c.height=510;const g=c.getContext('2d');g.fillStyle='#14161b';g.fillRect(0,0,270,510);g.drawImage(gl.domElement,0,0,270,480);g.fillStyle='#f3ff3a';g.font='900 19px Inter';g.textAlign='center';g.fillText(nom,135,501,262);
 let nb=0;S.traverse(o=>{if(o.isMesh)nb++;o.geometry?.dispose()});return[c.toDataURL('image/jpeg',.88),nb]};window.ready=1;
