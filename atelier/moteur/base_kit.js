import {T,srand,R,pick,rr,cl,lerp,ease,back,M,box,cyl,sph,plane,textBoard,board,canvasTex,P,SK,PAST,tree,house,tower,flag,shop,city,room} from './lib.js';
const PI=Math.PI;
export const SIGNS=[['VIE TROP','CHÈRE'],['TAXEZ','LES RICHES'],['NOËL','POUR TOUS'],['JUSTICE','FISCALE'],['ON VEUT','VIVRE'],['FRIGO','VIDE'],['PLUS DE','SALAIRE'],['MON CHAT EST','À DÉCOUVERT'],['RENDEZ','L’ISF'],['ABATTEZ','LA CITADELLE'],['ÇA','SUFFIT']];
export const SC=[['#fbf7ea','#c5162c'],['#fff27a','#1b1b1f'],['#d8232f','#fff'],['#fbf7ea','#1b4fa0']];
/* ---------- personnages types ---------- */
export const melenchon=(o={})=>{const g=P({skin:'#efc9a4',shirt:'#262a35',pants:'#262a35',hair:'#c9cbd0',brow:'#8d9097',style:'jlm',glasses:'fin',suit:1,tie:'#d3121f',expr:'smile',...o});
 const h=g.head;box(.2,.26,.16,'#e5b78f',0,.5,.6,h); // nez
 for(const s of[-1,1]){const l=box(.035,.3,.02,'#cf9f78',s*.33,.3,.55,h);l.rotation.z=s*.35;box(.12,.3,.26,'#e5b78f',s*.7,.58,.05,h)} // sillons, oreilles
 for(const y of[1.0,.95])box(.55,.018,.02,'#d3a57f',0,y,.55,h); // front
 const hc=['#c3c6cb','#e2e4e8','#d2d5da','#eceef0','#c9ccd1','#dfe1e5'];for(let i=0;i<6;i++){const b=box(.235,.3+.1*Math.sin(i*2.1+1),1.05,hc[i],-.55+i*.22,1.24+.05*Math.cos(i*1.7),-.1,h);b.rotation.x=.16;b.rotation.y=(i-2.5)*.05} // cheveux gris peignés en arrière
 for(const s of[-1,1]){const b=box(.12,.62,.62,'#c3c6cb',s*.69,.88,-.22,h);b.rotation.x=.15}box(1.38,.95,.22,'#cfd2d7',0,.78,-.52,h)
 const t=new T.Mesh(new T.CylinderGeometry(.09,.09,.04,3),M('#e0202d'));t.rotation.x=PI/2;t.position.set(.38,.92,.4);g.body.add(t);return g};
export const crs=(o={})=>{const g=P({hat:'crs',shirt:'#1f2b49',sleeve:'#1f2b49',pants:'#1a233c',shoes:'#0e1016',glove:'#0e1016',skin:pick(SK),expr:'angry',brow:'#2a2018',hair:'#222',...o});
 box(1.28,.62,.76,'#141b2e',0,.86,0,g.body);plane(.62,.22,textBoard(.62,.22,'POLICE',null,'#fff'),0,.92,.395,g.body);plane(.9,.26,textBoard(.9,.26,'CRS',null,'#fff'),0,.92,-.395,g.body).rotation.y=PI;
 for(const a of[g.armL,g.armR]){box(.5,.26,.56,'#141b2e',0,.0,0,a);box(.42,.3,.48,'#141b2e',0,-.55,0,a);box(.4,.1,.46,'#d8232f',0,-.2,0,a)}
 for(const l of[g.legL,g.legR]){box(.44,.34,.14,'#0e1016',0,-.5,.3,l);box(.42,.3,.1,'#141b2e',0,-.8,.3,l)}
 box(1.24,.14,.72,'#0b0d12',0,.06,0,g.body);
 if(o.shield!==false){g.holdL=1;g.armL.rotation.x=-1.15;const s=g.shield=new T.Group;const m=new T.Mesh(new T.BoxGeometry(1.35,2.1,.08),new T.MeshLambertMaterial({color:'#a9d3ea',transparent:true,opacity:.5}));m.castShadow=true;s.add(m);for(const[a,b,x,y]of[[1.42,.09,0,1.05],[1.42,.09,0,-1.05],[.09,2.1,.7,0],[.09,2.1,-.7,0]])box(a,b,.12,'#1c2740',x,y,0,s);box(1.25,.42,.1,'#1c2740',0,.25,.02,s);plane(1.2,.38,textBoard(1.2,.38,'CRS',null,'#fff'),0,.25,.085,s);s.position.set(.45,.35,1.05);g.body.add(s)}
 if(o.baton!==false){const b=cyl(.075,.075,1.25,'#0b0c10',0,-1.05,.55,g.armR);b.rotation.x=PI/2;g.holdR=1;g.armR.rotation.x=-.6}
 return g};
export const DROIT=[{shirt:'#dfe9f7',pull:'#e59aa6',pants:'#c9b48a',hair:'#c4922e',style:'side'},{shirt:'#2d4a37',hat:'beret',hatc:'#2f4a35',pants:'#7a5a3a',hair:'#8c8f96',mous:'#8c8f96'},{shirt:'#e9c9d4',pearls:1,hair:'#d8b25a',style:'long',pants:'#33415f'},{shirt:'#23355e',pants:'#d8cba8',hair:'#5b3520',style:'side',glasses:1,suit:1,tie:'#2e5db3'}];
export const droit=(i,o={})=>P({skin:SK[[0,4,0,4][i%4]],expr:'angry',...DROIT[i%4],...o});
export const milli=(o={})=>P({skin:SK[4],hat:'top',shirt:'#3a2a55',pants:'#23242c',suit:1,tie:'#d9a520',glasses:'or',mous:'#4a3524',hair:'#4a3524',...o});
export const mamie=(o={})=>P({skin:SK[4],hair:'#d9d9de',style:'bun',glasses:1,shirt:'#b58ad0',pants:'#7a5a8f',pearls:1,...o});
export const crossArms=g=>{g.holdL=g.holdR=1;g.armL.rotation.set(-1.25,0,-.75);g.armR.rotation.set(-1.25,0,.75);g.armL.position.z=g.armR.position.z=.12};
export const up=(g,l=-2.7,r=-2.7)=>{g.holdL=g.holdR=1;g.armL.rotation.x=l;g.armR.rotation.x=r};
export const protester=(i,o={})=>{const g=P({expr:pick(['shout','angry','shout','cheer']),gilet:i%5==2,hat:i%7==3?'bonnet':undefined,croix:0,glasses:i%4==1?1:0,...o});const c=pick(SC);if(i%2==0)g.sign(SIGNS[(i/2)%SIGNS.length],c[0],c[1]);else up(g,-.4,-2.8);return g};
export const crowd=(S,n,f,mk=protester)=>{const a=[];for(let i=0;i<n;i++){const g=mk(i);const[x,z,ry]=f(i);g.position.set(x,0,z);g.rotation.y=ry||0;g.ph=R()*6;g.x0=x;g.z0=z;S.add(g);a.push(g)}return a};
export const van=(S,x,z,ry)=>{const g=new T.Group;box(2.7,2.5,5.6,'#f2f4f7',0,1.7,0,g);box(2.74,.4,5.64,'#1b4fa0',0,1.35,0,g);box(2.74,.1,5.64,'#d8232f',0,1.08,0,g);box(2.4,.9,.1,'#26303f',0,2.3,2.8,g);plane(1.5,.45,textBoard(1.5,.45,'CRS',null,'#1b4fa0'),0,1.72,2.84,g);for(const a of[-1,1])for(const b of[-1.7,1.7]){const w=cyl(.48,.48,.3,'#17181c',a*1.3,.45,b,g);w.rotation.z=PI/2;box(.3,.24,.06,'#fff7c4',a*.95,.98,2.83,g)}
 g.l1=box(.7,.26,.4,new T.MeshBasicMaterial({color:'#2f7bff'}),-.7,3.08,2,g);g.l2=box(.7,.26,.4,new T.MeshBasicMaterial({color:'#2f7bff'}),.7,3.08,2,g);g.position.set(x,0,z);g.rotation.y=ry;S.add(g);g.tick=t=>{const k=Math.floor(t*7)%2;g.l1.material.color.set(k?'#5fa4ff':'#0f2f80');g.l2.material.color.set(k?'#0f2f80':'#5fa4ff')};return g};
export const smoke=(S,n,x,z,c='#e9ecef',sp=1,op=.42)=>{const a=[],tx=canvasTex(128,128,(k)=>{const q=k.createRadialGradient(64,64,4,64,64,62);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.45,'rgba(255,255,255,.7)');q.addColorStop(1,'rgba(255,255,255,0)');k.fillStyle=q;k.fillRect(0,0,128,128)});for(let i=0;i<n;i++){const m=new T.Sprite(new T.SpriteMaterial({map:tx,color:c,transparent:true,opacity:op,depthWrite:false}));S.add(m);a.push({m,o:R(),dx:rr(-1,1),dz:rr(-1,1),s:rr(.5,1.1)})}return t=>a.forEach(q=>{const u=(t*.35*sp+q.o)%1;q.m.position.set(x+q.dx*(.4+u*2.6),.3+u*4,z+q.dz*(.4+u*1.6));q.m.scale.setScalar(q.s*(1+u*4.2));q.m.material.opacity=op*(1-u)*Math.min(1,u*6)*1.5})};
export const confetti=(S,n,w=8,d=8,cz=0)=>{const a=[];for(let i=0;i<n;i++){const m=box(.17,.17,.03,pick(['#ff4d6d','#ffd23f','#3fc1ff','#6bdc6b','#ff8f3f','#c07bff']),0,0,0,S);m.castShadow=false;a.push([m,rr(-w,w),rr(0,10),rr(-d,d)+cz,rr(1.6,3),R()*6])}return t=>a.forEach(([m,x,y,z,v,p])=>{m.position.set(x+Math.sin(t*2+p)*.4,((y-t*v)%10+10)%10,z);m.rotation.set(t*4+p,t*3+p,p)})};
export const fire=(S,x,y,z,s=1)=>{const a=[];for(let i=0;i<9;i++){const m=new T.Mesh(new T.ConeGeometry(.3,1.1,5),new T.MeshBasicMaterial({color:pick(['#ff7a1a','#ffb52e','#ffe066','#f2461c'])}));S.add(m);a.push([m,rr(-.42,.42),rr(-.4,.4),R()*6])}return t=>a.forEach(([m,dx,dz,p])=>{const k=.75+.45*Math.sin(t*13+p);m.scale.set(s,s*k,s);m.position.set(x+dx*s,y+.5*s*k,z+dz*s);m.rotation.z=Math.sin(t*9+p)*.18})};
export const palais=(S,z,name,open)=>{const g=new T.Group;box(24,1,6,'#ddd5c2',0,.5,0,g);box(22,7.5,4,'#efe7d3',0,4.7,-1,g);for(let i=0;i<8;i++)cyl(.42,.46,6.4,'#f8f3e6',-8.75+i*2.5,4.2,1.9,g);box(22.6,1.3,5.6,'#f3ecda',0,8,0,g);const r=new T.Shape;r.moveTo(-11.5,0);r.lineTo(11.5,0);r.lineTo(0,3.6);const m=new T.Mesh(new T.ExtrudeGeometry(r,{depth:4,bevelEnabled:false}),M('#e9e0ca'));m.position.set(0,8.6,-1.6);m.castShadow=true;g.add(m);g.nm=board(11,1.05,name,'#efe7d3','#4b4232',g,0,8,2.86);for(let i=0;i<4;i++)box(1.5,3.6,.1,'#6b7f94',-3.75+i*2.5,3,1.05,g);box(9,.5,2,'#d3cab5',0,.25,3.6,g);box(9,.25,3,'#cbc2ac',0,.12,4,g);flag(g,0,13.4,0,1.5);g.position.z=z;S.add(g);return g};
export const hemi=(S)=>{box(60,.2,60,'#7d1f2a',0,-.1,0,S);const bk=new T.Mesh(new T.CylinderGeometry(19,19,18,40,1,true,PI*.45,PI*1.1),new T.MeshLambertMaterial({color:'#d9c8a4',side:T.BackSide}));bk.position.set(0,8,3);S.add(bk);
 for(let i=0;i<9;i++){const a=-1.15+i*.2875;cyl(.4,.45,9,'#efe6cf',Math.sin(a)*17,9.5,3-Math.cos(a)*17,S)}
 const dep=[];for(let r=0;r<4;r++){const rad=6+r*2.5,n=6+r*2;for(let i=0;i<n;i++){const a=(-1+2*i/(n-1))*(.72-.02*r);const x=Math.sin(a)*rad,z=5-Math.cos(a)*rad,y=r*1.35;const b=box(rad*1.44/n*.98,1.35,.5,'#8a4a2a',Math.sin(a)*(rad-.95),y+.62,5-Math.cos(a)*(rad-.95),S);b.rotation.y=-a;const st=box(rad*1.44/n+.35,.3+y,2.4,'#a3303b',x,y/2-.16,z,S);st.rotation.y=-a;
  const w=(i+r)%3==0;const d=P({suit:!w,shirt:w?pick(['#d8434f','#3a6ea8','#2f8f6b','#e8b33a']):pick(['#262a35','#33415f','#4b4f59']),tie:pick(['#c81e2c','#2e5db3','#3f8f4f','#e8a32a']),style:w?pick(['long','bun']):pick(['flat','side','spiky']),expr:pick(['shock','shout','shock','angry']),glasses:R()<.3?1:0,y:y,x,z,ry:-a});
  // écharpe tricolore
  const sc=new T.Group;['#2b4ea0','#fff','#d8232f'].forEach((c,k)=>box(.11,1.5,.05,c,(k-1)*.11,0,0,sc));sc.rotation.z=.75;sc.position.set(0,.62,.42);d.body.add(sc);d.ph=R()*6;d.y0=y;S.add(d);dep.push(d)}}
 return dep};
export const cam=(...k)=>k; // [t0,pos0,tgt0,pos1,tgt1,fov]
export const coin=(par,x,y,z,r=.42)=>{const c=cyl(r,r,.12,'#f4c22e',x,y,z,par);return c};
export const cash=(S,x,z,n)=>{const g=new T.Group;for(let i=0;i<n;i++){const c=coin(g,(i%5-2)*.8+rr(-.12,.12),.07+Math.floor(i/15)*.13,(Math.floor(i/5)%3-1)*.8+rr(-.1,.1));}g.position.set(x,0,z);S.add(g);return g};

