/* décors, personnages et objets venus du second atelier */
import * as K from './kit.js';
const {T,R,rr,pick,cl,lerp,ease,back,M,srand,box,cyl,sph,plane,textBoard,board,canvasTex,fit,P,SK,PAST,tree,house,tower,flag,shop,city,room,PI,sin,cos,abs,G,V,q,pose,assis,croise,tient,saute,parle,bouge,cheer,clap,costume,vieux,mamie,enfant,rangs,yeux,rue,fen,piece,champ,mer,stade,but,palais,cine,table,bureau,chaise,canape,tel,tv,porte,pano,affiche,voiture,pompe,valise,palmier,parasol,ballon,coupe,seau,barbec,char,missile,vache,bebe,avionInt,etoiles,confetti,billets,pluie,feu,fumee,soleil,nuit,lampeP,camion,horloge}=K;const floor=Math.floor;
export const SIGNS=[['VIE TROP','CHÈRE'],['TAXEZ','LES RICHES'],['NOËL','POUR TOUS'],['JUSTICE','FISCALE'],['ON VEUT','VIVRE'],['FRIGO','VIDE'],['PLUS DE','SALAIRE'],['MON CHAT EST','À DÉCOUVERT'],['RENDEZ','L’ISF'],['ABATTEZ','LA CITADELLE'],['ÇA','SUFFIT']];
export const SC=[['#fbf7ea','#c5162c'],['#fff27a','#1b1b1f'],['#d8232f','#fff'],['#fbf7ea','#1b4fa0']];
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
export const crossArms=g=>{g.holdL=g.holdR=1;g.armL.rotation.set(-1.25,0,-.75);g.armR.rotation.set(-1.25,0,.75);g.armL.position.z=g.armR.position.z=.12};
export const up=(g,l=-2.7,r=-2.7)=>{g.holdL=g.holdR=1;g.armL.rotation.x=l;g.armR.rotation.x=r};
export const protester=(i,o={})=>{const g=P({expr:pick(['shout','angry','shout','cheer']),gilet:i%5==2,hat:i%7==3?'bonnet':undefined,croix:0,glasses:i%4==1?1:0,...o});const c=pick(SC);if(i%2==0)g.sign(SIGNS[(i/2)%SIGNS.length],c[0],c[1]);else up(g,-.4,-2.8);return g};
export const crowd=(S,n,f,mk=protester)=>{const a=[];for(let i=0;i<n;i++){const g=mk(i);const[x,z,ry]=f(i);g.position.set(x,0,z);g.rotation.y=ry||0;g.ph=R()*6;g.x0=x;g.z0=z;S.add(g);a.push(g)}return a};
export const van=(S,x,z,ry)=>{const g=new T.Group;box(2.7,2.5,5.6,'#f2f4f7',0,1.7,0,g);box(2.74,.4,5.64,'#1b4fa0',0,1.35,0,g);box(2.74,.1,5.64,'#d8232f',0,1.08,0,g);box(2.4,.9,.1,'#26303f',0,2.3,2.8,g);plane(1.5,.45,textBoard(1.5,.45,'CRS',null,'#1b4fa0'),0,1.72,2.84,g);for(const a of[-1,1])for(const b of[-1.7,1.7]){const w=cyl(.48,.48,.3,'#17181c',a*1.3,.45,b,g);w.rotation.z=PI/2;box(.3,.24,.06,'#fff7c4',a*.95,.98,2.83,g)}
 g.l1=box(.7,.26,.4,new T.MeshBasicMaterial({color:'#2f7bff'}),-.7,3.08,2,g);g.l2=box(.7,.26,.4,new T.MeshBasicMaterial({color:'#2f7bff'}),.7,3.08,2,g);g.position.set(x,0,z);g.rotation.y=ry;S.add(g);g.tick=t=>{const k=Math.floor(t*7)%2;g.l1.material.color.set(k?'#5fa4ff':'#0f2f80');g.l2.material.color.set(k?'#0f2f80':'#5fa4ff')};return g};
export const hemi=(S)=>{box(60,.2,60,'#7d1f2a',0,-.1,0,S);const bk=new T.Mesh(new T.CylinderGeometry(19,19,18,40,1,true,PI*.45,PI*1.1),new T.MeshLambertMaterial({color:'#d9c8a4',side:T.BackSide}));bk.position.set(0,8,3);S.add(bk);
 for(let i=0;i<9;i++){const a=-1.15+i*.2875;cyl(.4,.45,9,'#efe6cf',Math.sin(a)*17,9.5,3-Math.cos(a)*17,S)}
 const dep=[];for(let r=0;r<4;r++){const rad=6+r*2.5,n=6+r*2;for(let i=0;i<n;i++){const a=(-1+2*i/(n-1))*(.72-.02*r);const x=Math.sin(a)*rad,z=5-Math.cos(a)*rad,y=r*1.35;const b=box(rad*1.44/n*.98,1.35,.5,'#8a4a2a',Math.sin(a)*(rad-.95),y+.62,5-Math.cos(a)*(rad-.95),S);b.rotation.y=-a;const st=box(rad*1.44/n+.35,.3+y,2.4,'#a3303b',x,y/2-.16,z,S);st.rotation.y=-a;
  const w=(i+r)%3==0;const d=P({suit:!w,shirt:w?pick(['#d8434f','#3a6ea8','#2f8f6b','#e8b33a']):pick(['#262a35','#33415f','#4b4f59']),tie:pick(['#c81e2c','#2e5db3','#3f8f4f','#e8a32a']),style:w?pick(['long','bun']):pick(['flat','side','spiky']),expr:pick(['shock','shout','shock','angry']),glasses:R()<.3?1:0,y:y,x,z,ry:-a});
  // écharpe tricolore
  const sc=new T.Group;['#2b4ea0','#fff','#d8232f'].forEach((c,k)=>box(.11,1.5,.05,c,(k-1)*.11,0,0,sc));sc.rotation.z=.75;sc.position.set(0,.62,.42);d.body.add(sc);d.ph=R()*6;d.y0=y;S.add(d);dep.push(d)}}
 return dep};
export const coin=(par,x,y,z,r=.42)=>{const c=cyl(r,r,.12,'#f4c22e',x,y,z,par);return c};
export const cash=(S,x,z,n)=>{const g=new T.Group;for(let i=0;i<n;i++){const c=coin(g,(i%5-2)*.8+rr(-.12,.12),.07+Math.floor(i/15)*.13,(Math.floor(i/5)%3-1)*.8+rr(-.1,.1));}g.position.set(x,0,z);S.add(g);return g};
export const cone=(r,h,c,x,y,z,par,seg=24)=>{const m=new T.Mesh(new T.ConeGeometry(r,h,seg),typeof c==='object'?c:M(c));m.position.set(x,y,z);m.castShadow=true;par?.add(m);return m};
export const verreM=(c='#cfe6f2',o=.4)=>new T.MeshLambertMaterial({color:c,transparent:true,opacity:o,depthWrite:false});
export const lum=c=>new T.MeshBasicMaterial({color:c});
export function coiffe(g,t,c){const h=g.head,w=1.3;
 if(t==='noel'||t==='lutin'){c=c||(t==='noel'?'#d2232f':'#2f9a4c');box(1.44,.26,1.22,t==='noel'?'#fff':'#e8c33a',0,1.14,0,h);const a=cone(.66,.8,c,0,1.62,0,h,4);a.rotation.y=PI/4;const b=cone(.36,.75,c,.35,2.0,0,h,4);b.rotation.z=-1.1;sph(.19,'#fff',.78,1.98,0,h)}
 if(t==='onu'||t==='casque'){c=c||'#4a9be0';const s=new T.Mesh(new T.SphereGeometry(.92,24,12,0,PI*2,0,PI/2),M(c));s.position.set(0,1.1,-.03);s.castShadow=true;h.add(s);s.scale.set(1,.72,.92);box(1.42,.12,1.24,c,0,1.1,0,h);if(t==='onu')plane(.7,.3,textBoard(.7,.3,'ONU',null,'#fff'),0,1.42,.82,h)}
 if(t==='plat'){cyl(1.12,1.15,.09,c||'#6b6a4a',0,1.14,0,h);const s=sph(.72,c||'#6b6a4a',0,1.14,0,h);s.scale.y=.55}
 if(t==='pointe'){const s=new T.Mesh(new T.SphereGeometry(.84,24,12,0,PI*2,0,PI/2),M(c||'#4b5058'));s.position.set(0,1.12,-.04);s.castShadow=true;h.add(s);s.scale.set(1,.78,.9);box(1.36,.09,1.2,c||'#4b5058',0,1.14,.08,h);cone(.09,.42,'#c9a23a',0,1.85,0,h)}
 if(t==='kepi'){cyl(.72,.74,.5,c||'#6b6a4a',0,1.36,0,h);box(1.0,.07,.5,'#1b1b1f',0,1.16,.6,h);box(.5,.12,.05,'#d9a520',0,1.32,.72,h)}
 if(t==='capuche'){box(1.5,.35,1.24,c,0,1.24,-.06,h);box(.18,1.2,1.1,c,-.72,.62,-.1,h);box(.18,1.2,1.1,c,.72,.62,-.1,h);box(1.5,1.3,.2,c,0,.62,-.6,h)}
 if(t==='casquette'){box(1.4,.36,1.2,c||'#2f6fc4',0,1.26,0,h);box(1.1,.09,.6,c||'#2f6fc4',0,1.13,.8,h)}
 if(t==='fourrure'){box(1.56,.5,1.3,c||'#7a5a3a',0,1.24,0,h);box(.22,.9,.7,c||'#7a5a3a',-.74,.72,0,h);box(.22,.9,.7,c||'#7a5a3a',.74,.72,0,h)}
 if(t==='grec'){const s=new T.Mesh(new T.SphereGeometry(.82,24,12,0,PI*2,0,PI/2),M(c||'#c9962e'));s.position.set(0,1.08,-.03);s.castShadow=true;h.add(s);s.scale.set(1,.75,.88);box(1.4,.12,1.2,c||'#c9962e',0,1.08,0,h);box(.16,.6,1.4,'#c4242f',0,1.75,-.08,h);for(const k of[-1,1])box(.12,.8,.5,c||'#c9962e',k*.7,.62,.25,h)}
 if(t==='couronne'){cyl(.7,.68,.28,'#f4c22e',0,1.3,0,h);for(let i=0;i<8;i++)cone(.13,.34,'#f4c22e',cos(i*PI/4)*.62,1.58,sin(i*PI/4)*.62,h,4)}
 if(t==='paille'){cyl(1.05,1.1,.08,'#e2c26a',0,1.16,0,h);cyl(.6,.68,.45,'#e2c26a',0,1.4,0,h);cyl(.69,.7,.12,'#8a3b1e',0,1.24,0,h)}
 return g}
export const p=(S,o={})=>{const g=P(o.chap?{style:'none',...o}:o);if(o.chap)coiffe(g,o.chap,o.chapc);if(o.l!=null||o.r!=null)up(g,o.l??0,o.r??0);g.x0=o.x||0;g.y0=o.y||0;g.z0=o.z||0;g.ph=R()*6;
 if(o.barbe){box(1.36,.36,.34,o.barbe,0,-.06,.5,g.head);box(1.0,.42,.28,o.barbe,0,-.4,.5,g.head);for(const s of[-1,1])box(.16,.62,.4,o.barbe,s*.63,.36,.4,g.head);for(const s of[-1,1]){const m=box(.36,.13,.08,o.barbe,s*.2,.42,.57,g.head);m.rotation.z=-s*.2}}
 if(o.echarpe){['#2b4ea0','#fff','#d8232f'].forEach((c,k)=>{const b=box(.13,1.55,.05,c,(k-1)*.12,.62,.37,g.body);b.rotation.z=.75;b.position.x+=(k-1)*-.03;b.position.y+=(k-1)*.09})}
 if(o.foulard)box(1.3,.26,.86,o.foulard,0,1.14,0,g.body);
 S?.add(g);return g};
export const saut=(g,t,h=.4,s=8)=>g.position.y=(g.y0||0)+abs(sin(t*s+(g.ph||0)))*h;
export const trans=(W,a,d=.4)=>t=>ease((t-W(a))/d);
export const pere=(S,o={})=>p(S,{chap:'noel',skin:'#f0c6a0',shirt:'#d2232f',pants:'#d2232f',shoes:'#17181d',glove:'#17181d',brow:'#f4f4f4',hair:'#f4f4f4',barbe:'#f7f7f7',...o,_:0});
export const ceinture=g=>{box(1.24,.2,.74,'#17181d',0,.16,0,g.body);box(.3,.26,.08,'#f4c22e',0,.16,.38,g.body);box(.28,1.0,.06,'#fff',0,.68,.33,g.body);return g};
export const noel=(S,o)=>ceinture(pere(S,o));
export const lutin=(S,o={})=>p(S,{chap:'lutin',shirt:'#2f9a4c',pants:'#d2232f',shoes:'#e8c33a',skin:pick(SK),scale:.62,...o});
export const bete=(S,o={})=>{const g=G(S,o.x,o.y,o.z,o.ry,o.s||1),c=o.c||'#8a5a34',L=o.L||2,H=o.H||1.1;g.x0=o.x||0;g.y0=o.y||0;g.z0=o.z||0;g.ph=R()*6;g.legs=[];
 box(.95,.95,L,c,0,H+.4,0,g);if(o.taches)for(let i=0;i<6;i++)box(.98,.38,.42,o.taches,0,H+.25+R()*.4,(i/5-.5)*(L-.5),g);
 for(const x of[-.3,.3])for(const z of[-L/2+.25,L/2-.25]){const l=G(g,x,H,z);box(.26,H,.28,o.lc||c,0,-H/2,0,l);l.k=(x>0)==(z>0)?1:-1;g.legs.push(l)}
 const n=g.cou=G(g,0,H+.7,L/2-.1);box(.55,o.cou||.7,.5,c,0,(o.cou||.7)/2-.1,.1,n);const h=g.tete=G(n,0,(o.cou||.7)+.05,.2);box(.8,.75,.8,c,0,.1,.1,h);box(.6,.45,.5,o.mc||'#e2c4a0',0,-.08,.65,h);box(.22,.14,.08,o.nez||'#1b1b1f',0,.06,.93,h);
 for(const s of[-1,1]){sph(.14,'#fff',s*.24,.26,.5,h);sph(.075,'#0b0d10',s*.24,.26,.62,h);const e=box(.16,.36,.12,o.oc||c,s*.45,o.oreille==='bas'?.15:.5,0,h);e.rotation.z=-s*(o.oreille==='bas'?.2:.4)}
 if(o.bois)for(const s of[-1,1]){const b=G(h,s*.25,.45,0);b.rotation.z=-s*.35;box(.1,.95,.1,'#c9a678',0,.45,0,b);box(.45,.09,.09,'#c9a678',s*.2,.5,0,b).rotation.z=s*.5;box(.35,.09,.09,'#c9a678',s*.12,.8,0,b).rotation.z=s*.6}
 if(o.cornes)for(const s of[-1,1])cone(.09,.35,'#f0e6d0',s*.3,.6,.1,h).rotation.z=-s*.5;
 if(o.rouge)sph(.2,lum('#ff2a2a'),0,.08,1.0,h);
 g.queue=box(.14,.14,.7,c,0,H+.65,-L/2-.25,g);g.queue.rotation.x=.5;
 g.marche=(t,s=10,a=.6)=>{g.legs.forEach(l=>l.rotation.x=sin(t*s+g.ph)*a*l.k);g.position.y=g.y0+abs(cos(t*s+g.ph))*.08;g.queue.rotation.y=sin(t*s*1.3)*.5};return g};
export const renne=(S,o={})=>bete(S,{c:'#8a5a34',bois:1,mc:'#c9a07a',...o});
export const chien=(S,o={})=>bete(S,{c:'#c98f4a',L:1.4,H:.6,cou:.35,oreille:'bas',s:.8,...o});
export const traineau=(S,x,y,z,ry=0,s=1)=>{const g=G(S,x,y,z,ry,s);box(1.9,.9,2.6,'#b5202c',0,.85,0,g);box(1.9,1.0,.3,'#b5202c',0,1.7,-1.2,g);box(2,.12,2.7,'#f4c22e',0,1.3,0,g);for(const k of[-1,1]){box(.14,.14,3.6,'#f4c22e',k*.8,.15,.2,g);box(.14,.8,.14,'#f4c22e',k*.8,.5,2,g);for(const z of[-.9,.9])box(.1,.4,.1,'#f4c22e',k*.8,.35,z,g)}
 const h=g.hotte=sph(1,'#8a5a34',0,2.1,-.7,g);h.scale.set(.95,1.05,.8);return g};
export const cadeau=(S,x,y,z,s=.8,c)=>{const g=G(S,x,y,z,rr(-.4,.4),s);c=c||pick(['#d2323c','#2f9a4c','#3f7fd0','#e8b33a','#8a4fc0']);const r=c==='#e8b33a'?'#d2323c':'#ffe27a';box(1,.9,1,c,0,.45,0,g);box(.2,.92,1.02,r,0,.45,0,g);box(1.02,.92,.2,r,0,.45,0,g);for(const k of[-1,1]){const b=box(.4,.22,.16,r,k*.2,1.0,0,g);b.rotation.z=k*.5}g.x0=x;g.y0=y;g.z0=z;return g};
export const sapin=(S,x,z,s=1,deco=1)=>{const g=G(S,x,0,z,0,s);cyl(.22,.26,.8,'#6e4426',0,.4,0,g);for(let i=0;i<3;i++)cone(1.5-i*.38,1.7,['#1f7a3a','#26894a','#2f9a54'][i],0,1.5+i*1.0,0,g,10);if(deco){for(let i=0;i<20;i++){const a=i*2.4,y=1.0+i*.14,r=1.4-i*.058;sph(.12,lum(pick(['#ff4d6d','#ffd23f','#3fc1ff','#fff'])),cos(a)*r,y,sin(a)*r,g)}sph(.26,lum('#ffe066'),0,4.4,0,g)}return g};
export const emeu=(S,o={})=>{const g=G(S,o.x,o.y,o.z,o.ry,o.s||1);g.x0=o.x||0;g.y0=o.y||0;g.z0=o.z||0;g.ph=R()*6;const c=o.c||pick(['#6b4d36','#5b4230','#7a5a40']);
 g.legs=[-1,1].map(s=>{const l=G(g,s*.3,1.5,0);box(.16,1.5,.16,'#8f8478',0,-.75,0,l);box(.3,.1,.55,'#5a5048',0,-1.46,.14,l);return l});
 const b=g.corps=G(g,0,1.5,0);const f=sph(.95,c,0,.55,-.1,b);f.scale.set(.85,.8,1.2);for(let i=0;i<9;i++){const q=box(.2,.6,.2,c,rr(-.6,.6),rr(.0,.4),-.9-rr(0,.3),b);q.rotation.x=.7}
 const n=g.cou=G(b,0,.8,.75);cyl(.17,.26,1.5,'#4f6f86',0,.65,.05,n);const h=g.tete=G(n,0,1.45,.1);box(.62,.55,.66,c,0,.1,0,h);box(.3,.16,.5,'#2f2a28',0,0,.5,h);for(let i=0;i<4;i++)box(.07,.3,.07,'#2f2622',(i-1.5)*.12,.48,-.05,h).rotation.x=-.3;
 for(const s of[-1,1]){sph(.17,'#fff',s*.24,.2,.3,h);sph(.09,'#0b0d10',s*.25,.2,.43,h);g.paup=box(.36,.1,.12,c,s*.24,o.fache?.34:.4,.36,h);g.paup.rotation.z=s*(o.fache?.35:-.1)}
 if(o.cicatrice){const k=box(.06,.55,.05,'#e36a6a',.27,.16,.5,h);k.rotation.z=.25;for(const y of[.05,.25])box(.2,.05,.05,'#e36a6a',.27,y,.51,h)}
 g.marche=(t,s=11,a=.7)=>{const w=sin(t*s+g.ph);g.legs[0].rotation.x=w*a;g.legs[1].rotation.x=-w*a;g.position.y=g.y0+abs(cos(t*s+g.ph))*.12;g.cou.rotation.x=sin(t*s+g.ph)*.14};
 g.mange=(t,s=6)=>{g.cou.rotation.x=1.5+abs(sin(t*s+g.ph))*.75;g.tete.rotation.x=-.2};return g};
export const phoque=(S,o={})=>{const g=G(S,o.x,o.y,o.z,o.ry,o.s||1);g.y0=o.y||0;const c='#8f9bab';const b=sph(1,c,0,.95,-.2,g);b.scale.set(.95,1.05,1.15);const q=sph(.7,c,0,.42,-1.4,g);q.scale.set(.8,.55,1.3);for(const s of[-1,1])box(.5,.1,.6,'#768292',s*.35,.15,-2.3,g).rotation.y=s*.4;box(1.1,.9,.2,'#b9c3cf',0,.85,.82,g).visible=false;
 g.nag=[-1,1].map(s=>{const n=G(g,s*.85,.95,.1);box(.75,.14,.45,'#768292',s*.3,-.1,.1,n);n.rotation.z=-s*.7;n.s=s;return n});
 const h=g.tete=G(g,0,1.95,.15);const k=sph(.75,c,0,.25,0,h);k.scale.set(1,.92,.95);for(const s of[-1,1]){sph(.17,'#0b0d10',s*.3,.36,.6,h);sph(.055,'#fff',s*.3+.05,.43,.75,h);const m=sph(.24,'#c4ccd6',s*.16,.05,.66,h);m.scale.z=.7;for(let i=0;i<3;i++)box(.55,.025,.025,'#3a424c',s*.55,.1-i*.09,.72,h).rotation.z=s*(.15-i*.15)}sph(.11,'#1b1b1f',0,.2,.84,h);
 if(o.noeud){for(const s of[-1,1])box(.34,.3,.12,'#c4242f',s*.22,1.72,.88,g);box(.14,.2,.16,'#8f1a22',0,1.72,.9,g)}
 return g};
export const bouteille=(par,x,y,z,c='#a8682a',nom,s=1)=>{const g=G(par,x,y,z,0,s);cyl(.3,.3,.95,c,0,.48,0,g);cyl(.11,.28,.28,c,0,1.08,0,g);cyl(.11,.11,.4,c,0,1.38,0,g);cyl(.13,.13,.12,'#c9a23a',0,1.6,0,g);if(nom){box(.52,.42,.06,'#f7efd8',0,.5,.28,g);plane(.5,.32,textBoard(.5,.32,nom,null,'#1b1b1f'),0,.5,.32,g)}return g};
export const verre=(par,x,y,z,c='#e0a83a',s=1)=>{const g=G(par,x,y,z,0,s);cyl(.2,.16,.42,verreM('#dff0f7',.45),0,.21,0,g);cyl(.17,.15,.24,c,0,.14,0,g);return g};
export const ordi=(par,x,y,z,tx,bg='#10233a',fg='#7dffb0',s=1,ry=0)=>{const g=G(par,x,y,z,ry,s);box(1.9,1.3,.12,'#22252c',0,.95,0,g);box(.25,.35,.12,'#22252c',0,.18,0,g);box(.8,.06,.5,'#22252c',0,.03,0,g);g.ecran=plane(1.75,1.15,tx?textBoard(1.75,1.15,tx,bg,fg):textBoard(1.75,1.15,'',bg,fg),0,.95,.07,g,{emissive:'#fff',emissiveIntensity:.35});return g};
export const telephone=(par,x,y,z,tx,bg='#fff',fg='#1b1b1f',s=1)=>{const g=G(par,x,y,z,0,s);box(1.3,2.4,.14,'#17181d',0,0,0,g);plane(1.16,2.1,textBoard(1.16,2.1,tx,bg,fg),0,0,.08,g);return g};
export const papier=(par,x,y,z,tx,w=1.5,h=1.9,fg='#1b1b1f',s=1,bg='#fffdf4')=>{const g=G(par,x,y,z,0,s);box(w,h,.04,bg,0,0,0,g);plane(w*.94,h*.94,textBoard(w*.94,h*.94,tx,null,fg),0,0,.03,g);return g};
export const fromages=(par,x,y,z,s=1)=>{const g=G(par,x,y,z,0,s);cyl(.95,.95,.08,'#a9713f',0,.04,0,g);const w=cyl(.42,.42,.3,'#f6ecd0',-.4,.24,.15,g);const e=new T.Mesh(new T.CylinderGeometry(.6,.6,.42,3),M('#f4c23a'));e.position.set(.35,.3,-.1);e.castShadow=true;g.add(e);cyl(.22,.22,.26,'#e8e2f0',.3,.2,.55,g);return g};
export const sacPoub=(par,x,y,z,s=1,c='#25272d')=>{const g=G(par,x,y,z,rr(0,6),s);const b=sph(.6,c,0,.5,0,g);b.scale.y=.9;cone(.22,.35,c,0,1.12,0,g,6);return g};
export const poubelle=(S,x,z,c='#3d7a45',o={})=>{const g=G(S,x,0,z,o.ry||0,o.s||1);box(1.5,1.9,1.3,c,0,1.05,0,g);const l=g.couv=G(g,0,2.02,-.65);box(1.65,.16,1.45,'#2f6137',0,.05,.68,l);for(const s of[-1,1])cyl(.22,.22,.15,'#111',s*.7,.2,-.4,g).rotation.z=PI/2;if(o.yeux){for(const s of[-1,1]){const e=sph(.26,'#fff',s*.32,1.5,.62,g);e.scale.z=.5;sph(.12,'#0b0d10',s*.32,1.5,.76,g)}box(.5,.08,.05,'#17301c',0,.95,.67,g)}return g};
export const huitre=(par,x,y,z,s=1,yeux=1)=>{const g=G(par,x,y,z,0,s);const a=sph(.5,'#8b8f8a',0,.12,0,g);a.scale.set(1,.3,.8);const b=g.haut=G(g,0,.2,-.36);const c=sph(.5,'#9da39c',0,.12,.36,b);c.scale.set(1,.28,.8);b.rotation.x=-.7;sph(.15,'#f4f0ff',0,.26,.08,g);if(yeux)for(const s of[-1,1]){sph(.13,'#fff',s*.18,.45,.12,g);sph(.065,'#0b0d10',s*.18,.46,.23,g)}g.x0=x;g.y0=y;g.z0=z;g.ph=R()*6;return g};
export const roue=(par,x,y,z,r=.48)=>{const w=cyl(r,r,.32,'#17181c',x,y,z,par);w.rotation.z=PI/2;const j=cyl(r*.45,r*.45,.34,'#b9c0c8',x,y,z,par);j.rotation.z=PI/2;return w};
export const carte=(S,x,y,z,w,h,f)=>{const g=G(S,x,y,z);box(w+.2,h+.2,.08,'#6b4426',0,0,-.05,g);plane(w,h,canvasTex(w*200,h*200,f),0,0,.02,g);return g};
export const sol=(S,c='#94bb74')=>box(200,.2,260,c,0,-.12,-40,S);
export const colline=(S,x,z,r,c)=>{const m=sph(r,c,x,-r*.62,z,S);m.scale.z=.6;m.castShadow=false;return m};
export const flocons=(S,n=90,w=9,d=9,cz=0)=>{const a=[];for(let i=0;i<n;i++){const m=new T.Mesh(new T.BoxGeometry(.1,.1,.1),lum('#ffffff'));S.add(m);a.push([m,rr(-w,w),rr(0,12),rr(-d,d)+cz,rr(1,2),R()*6])}return t=>a.forEach(([m,x,y,z,v,q])=>m.position.set(x+sin(t+q)*.6,((y-t*v)%12+12)%12,z))};
export const campagne=(S,o={})=>{const n=o.neige,g=n?'#eef3f8':o.sol||'#8fcf66';sol(S,g);for(let i=0;i<7;i++)colline(S,(i-3)*17+rr(-3,3),-55-rr(0,12),rr(13,20),n?'#dfe8f1':['#7cbf58','#6db04e','#8ccb68'][i%3]);
 if(!o.vide)for(let i=0;i<5;i++)for(const s of[-1,1]){const z=1-i*8.5;const h=house(S,s*(o.ec||9.5),z,-s*PI/2.6,pick(['#f4e6c8','#e9dcc6','#f1d9c4','#e4e4d6']),n?'#f7fbff':'#c56a4a');if(n){for(const k of[-1,1])box(1.02,.92,.13,lum('#ffd97a'),k*1.9,2.1,2.52,h)}(n?sapin(S,s*6.4,z-4,rr(.6,.9),0):tree(S,s*6.4,z-4,rr(.7,.95)))}
 if(o.route!==0)box(o.lr||5,.04,130,n?'#cdd6e0':'#d8c49a',0,0,-40,S);return n?flocons(S):()=>{}};
export const mur=(S,c='#e8dcc4',f='#b98a5a',o={})=>{room(S,c,f);for(let i=0;i<(o.fen??0);i++){const x=(i-((o.fen-1)/2))*4.2;box(2,2.4,.1,'#fff',x,5.4,-4.82,S);box(1.75,2.15,.12,o.nuit?'#24365e':'#a9dcf2',x,5.4,-4.8,S);box(.1,2.2,.14,'#fff',x,5.4,-4.78,S);box(1.8,.1,.14,'#fff',x,5.4,-4.78,S)}};
export const banquise=(S)=>{box(300,.1,300,'#3f86b0',0,-.3,-60,S);const g=G(S);cyl(7.5,8.6,.7,'#8f8a86',0,-.1,0,g,9);cyl(6.8,7.5,.35,'#eef4fa',0,.0,0,g,9).position.y=-.02;for(let i=0;i<9;i++){const a=i*.7+.2;box(rr(.5,1.1),rr(.4,.9),rr(.5,1),'#8d8783',cos(a)*6.3,.35,-abs(sin(a))*5.2,g).rotation.y=a}for(let i=0;i<7;i++){const h=cone(rr(3,6),rr(4,11),'#e4eef7',(i-3)*13+rr(-3,3),1,-50-rr(0,15),S,5);h.castShadow=false}for(let i=0;i<12;i++)box(rr(1.5,4),.25,rr(1,3),'#f4f9fd',rr(-24,24),-.15,rr(-40,-10),S);return g};
export const drapeau=(par,x,y,z,pays,s=1)=>{const g=G(par,x,y,z,0,s);cyl(.06,.06,4,'#ddd',0,2,0,g);const f=g.f=G(g,.05,3.3,0);if(pays==='ca'){box(.5,1.2,.05,'#d8232f',.25,0,0,f);box(1,1.2,.05,'#fff',1,0,0,f);box(.5,1.2,.05,'#d8232f',1.75,0,0,f);const m=box(.45,.45,.07,'#d8232f',1,.05,0,f);m.rotation.z=PI/4;box(.08,.4,.07,'#d8232f',1,-.3,0,f)}
 else if(pays==='dk'){box(2,1.2,.05,'#c8102e',1,0,0,f);box(2,.22,.07,'#fff',1,0,0,f);box(.22,1.2,.07,'#fff',.7,0,0,f)}
 else if(pays==='au'){box(2,1.2,.05,'#1b3f8f',1,0,0,f);box(.8,.1,.07,'#fff',.45,.3,0,f);box(.1,.55,.07,'#fff',.45,.3,0,f);for(const[a,b]of[[1.5,.35],[1.75,.05],[1.25,0],[1.5,-.35],[.45,-.35]])sph(.09,'#fff',a,b,.03,f)}
 else if(pays==='blanc')box(2,1.2,.05,'#fff',1,0,0,f);else pays.forEach((c,i)=>box(2/pays.length,1.2,.05,c,(i+.5)*2/pays.length,0,0,f));return g};
export const etoile=(S,r=.4,c='#ffd21f',n=5)=>{const s=new T.Shape;for(let i=0;i<n*2;i++){const a=i*PI/n+PI/2,q=i%2?r*.45:r;s[i?'lineTo':'moveTo'](cos(a)*q,sin(a)*q)}const m=new T.Mesh(new T.ShapeGeometry(s),new T.MeshBasicMaterial({color:c,side:T.DoubleSide,fog:false}));S.add(m);return m};
export const boum=(S,x,y,z,s=2.5)=>{const a=etoile(S,s,'#ff8a1f',11),b=etoile(S,s*.7,'#ffe066',11),c=etoile(S,s*.35,'#ffffff',9);[a,b,c].forEach((m,i)=>m.position.set(x,y,z+i*.05));return(t,t0)=>{const u=t-t0,k=u<0?0:back(u/.2)*(1+u*.2);[a,b,c].forEach((m,i)=>{m.visible=u>=0;m.scale.setScalar(k||.001);m.rotation.z=u*(i%2?-.6:.5)})}};
export const lampe=(S,x,y,z,c='#ffd58a',i=30,d=16)=>{const l=new T.PointLight(c,i,d);l.position.set(x,y,z);S.add(l);return l};
export const vue=(t0,d,o={})=>{const{tx=0,ty=2.7,tz=1,x=.7,h=.4,z=.86,fov=48}=o;d*=d<9?1.22:1.1;return[t0,[tx+x,ty+h,tz+d],[tx,ty,tz],[tx+x*.3,ty+h*.8,tz+d*z],[tx,ty,tz],fov]};
export const DEMOS_AUTRE={
 crs:S=>{rue(S,1);const g=crs({z:1});S.add(g);return{cam:vue(0,8)}},
 van:S=>{rue(S,1);const v=van(S,0,-1,.5);return{up:v.tick,cam:vue(0,12,{ty:1.8})}},
 hemi:S=>{hemi(S);return{cam:vue(0,14,{ty:3.4,tz:-2,h:1.5})}},
 noel:S=>{campagne(S,{neige:1});noel(S,{x:-1.2,z:1,scale:1});lutin(S,{x:1.4,z:1.6});return{cam:vue(0,9)}},
 'renne, traineau':S=>{campagne(S,{neige:1});traineau(S,1.6,0,-1,-.5);const r=renne(S,{x:-1.6,z:1,ry:.5});return{up:t=>r.marche(t),cam:vue(0,10,{ty:2.2})}},
 'sapin, cadeau':S=>{piece(S);sapin(S,0,-1.5,1);cadeau(S,-1.6,0,1);cadeau(S,1.5,0,1.4);return{cam:vue(0,9)}},
 chien:S=>{rue(S,1);const c=chien(S,{x:0,z:1.5,ry:.6});return{up:t=>c.marche(t),cam:vue(0,6,{ty:1.2})}},
 emeu:S=>{champ(S,1);emeu(S,{x:-1.4,z:1,ry:.4});emeu(S,{x:1.5,z:.4,ry:-.5,fache:1,cicatrice:1});return{cam:vue(0,8,{ty:2})}},
 phoque:S=>{banquise(S);phoque(S,{z:1});return{cam:vue(0,7,{ty:1.6})}},
 chapeaux:S=>{campagne(S);['onu','casque','plat','pointe','kepi','capuche','casquette','fourrure','grec','couronne','paille','lutin'].forEach((c,i)=>p(S,{chap:c,chapc:c=='capuche'?'#5a6272':undefined,x:(i%4-1.5)*1.7,z:1.5-Math.floor(i/4)*1.8,y:Math.floor(i/4)*1.7}));return{cam:vue(0,12,{ty:3.6})}},
 'ordi, papier, telephone':S=>{piece(S);const t=table(S,0,1,4);ordi(S,-1,1.58,1,['BUG'],'#10233a','#7dffb0');papier(S,1.1,2.6,1,['FACTURE'],1.2,1.6);telephone(S,2.2,3.2,-.5,['SALUT'],'#fff','#1b1b1f',.7);return{cam:vue(0,7,{ty:2.4})}},
 'poubelle, sacPoub':S=>{rue(S,1);poubelle(S,-1,1,undefined,{yeux:1});sacPoub(S,1,0,1.4);sacPoub(S,1.8,0,.8,1.2);return{cam:vue(0,6,{ty:1.2})}},
 'bouteille, verre, fromages':S=>{piece(S);table(S,0,1,4);bouteille(S,-1.3,1.58,1,undefined,'JUS');verre(S,-.6,1.58,1.2,undefined,1.5);fromages(S,.8,1.58,1);return{cam:vue(0,5,{ty:2.1})}},
 'campagne (neige)':S=>{const u=campagne(S,{neige:1});return{up:u,cam:vue(0,14)}},
 campagne:S=>{campagne(S);return{cam:vue(0,14)}},
 'drapeau, cash, cone':S=>{champ(S,1);drapeau(S,-1.8,0,0,'ca');drapeau(S,.4,0,0,['#2b4ea0','#fff','#d8232f']);cash(S,1.6,1.4,24);return{cam:vue(0,9,{ty:2.2})}},
 boum:S=>{champ(S,1);const b=boum(S,0,2.4,0,1.6);return{up:t=>b(t,.2),cam:vue(0,8)}},
 'protester, droit, milli':S=>{rue(S,1);[protester(0),protester(3),droit(1),milli()].forEach((g,i)=>{g.position.set((i-1.5)*1.7,0,1);S.add(g)});return{cam:vue(0,9)}},
};
