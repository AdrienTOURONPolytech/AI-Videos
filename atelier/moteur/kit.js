import {T,srand,R,pick,rr,cl,lerp,ease,back,M,box,cyl,sph,plane,textBoard,board,canvasTex,P,SK,PAST,tree,house,tower,flag,shop,city,room} from './lib.js';
import {melenchon,crs,droit,milli,mamie,crossArms,up,crowd,smoke,confetti,fire,palais,hemi,coin,cash,van} from './base_kit.js';
export * from './lib.js';export * from './base_kit.js';
export const PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs,floor=Math.floor;
export const G=(S,x=0,y=0,z=0,ry=0,s=1)=>{const g=new T.Group;g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s);S?.add(g);return g};
export const cone=(r,h,c,x,y,z,par,seg=24)=>{const m=new T.Mesh(new T.ConeGeometry(r,h,seg),typeof c==='object'?c:M(c));m.position.set(x,y,z);m.castShadow=true;par?.add(m);return m};
export const verreM=(c='#cfe6f2',o=.4)=>new T.MeshLambertMaterial({color:c,transparent:true,opacity:o,depthWrite:false});
export const lum=c=>new T.MeshBasicMaterial({color:c});
/* chapeaux posés sur une tête sans cheveux */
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
/* personnage prêt : p(S,{chap:'onu',...}) */
export const p=(S,o={})=>{const g=P(o.chap?{style:'none',...o}:o);if(o.chap)coiffe(g,o.chap,o.chapc);if(o.l!=null||o.r!=null)up(g,o.l??0,o.r??0);g.x0=o.x||0;g.y0=o.y||0;g.z0=o.z||0;g.ph=R()*6;
 if(o.barbe){box(1.36,.36,.34,o.barbe,0,-.06,.5,g.head);box(1.0,.42,.28,o.barbe,0,-.4,.5,g.head);for(const s of[-1,1])box(.16,.62,.4,o.barbe,s*.63,.36,.4,g.head);for(const s of[-1,1]){const m=box(.36,.13,.08,o.barbe,s*.2,.42,.57,g.head);m.rotation.z=-s*.2}}
 if(o.echarpe){['#2b4ea0','#fff','#d8232f'].forEach((c,k)=>{const b=box(.13,1.55,.05,c,(k-1)*.12,.62,.37,g.body);b.rotation.z=.75;b.position.x+=(k-1)*-.03;b.position.y+=(k-1)*.09})}
 if(o.foulard)box(1.3,.26,.86,o.foulard,0,1.14,0,g.body);
 S?.add(g);return g};
export const bras=(g,l,r,lz=0,rz=0)=>{g.holdL=g.holdR=1;g.armL.rotation.set(l,0,lz);g.armR.rotation.set(r,0,rz)};
export const assis=g=>{g.legL.rotation.x=g.legR.rotation.x=-1.5;return g};
export const saut=(g,t,h=.4,s=8)=>g.position.y=(g.y0||0)+abs(sin(t*s+(g.ph||0)))*h;
export const parle=(g,t,s=14)=>{g.head.rotation.x=sin(t*s)*.06;g.head.rotation.z=sin(t*s*.45)*.05};
export const saute=(L,t,h,s)=>L.forEach(g=>saut(g,t,h,s));
export const trans=(W,a,d=.4)=>t=>ease((t-W(a))/d);
export const pere=(S,o={})=>p(S,{chap:'noel',skin:'#f0c6a0',shirt:'#d2232f',pants:'#d2232f',shoes:'#17181d',glove:'#17181d',brow:'#f4f4f4',hair:'#f4f4f4',barbe:'#f7f7f7',...o,_:0});
export const ceinture=g=>{box(1.24,.2,.74,'#17181d',0,.16,0,g.body);box(.3,.26,.08,'#f4c22e',0,.16,.38,g.body);box(.28,1.0,.06,'#fff',0,.68,.33,g.body);return g};
export const noel=(S,o)=>ceinture(pere(S,o));
export const lutin=(S,o={})=>p(S,{chap:'lutin',shirt:'#2f9a4c',pants:'#d2232f',shoes:'#e8c33a',skin:pick(SK),scale:.62,...o});
/* bêtes à quatre pattes */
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
export const vache=(S,o={})=>bete(S,{c:'#f4f1ea',taches:'#2a2523',mc:'#e9a7ad',cornes:1,...o});
export const chien=(S,o={})=>bete(S,{c:'#c98f4a',L:1.4,H:.6,cou:.35,oreille:'bas',s:.8,...o});
export const traineau=(S,x,y,z,ry=0,s=1)=>{const g=G(S,x,y,z,ry,s);box(1.9,.9,2.6,'#b5202c',0,.85,0,g);box(1.9,1.0,.3,'#b5202c',0,1.7,-1.2,g);box(2,.12,2.7,'#f4c22e',0,1.3,0,g);for(const k of[-1,1]){box(.14,.14,3.6,'#f4c22e',k*.8,.15,.2,g);box(.14,.8,.14,'#f4c22e',k*.8,.5,2,g);for(const z of[-.9,.9])box(.1,.4,.1,'#f4c22e',k*.8,.35,z,g)}
 const h=g.hotte=sph(1,'#8a5a34',0,2.1,-.7,g);h.scale.set(.95,1.05,.8);return g};
export const cadeau=(S,x,y,z,s=.8,c)=>{const g=G(S,x,y,z,rr(-.4,.4),s);c=c||pick(['#d2323c','#2f9a4c','#3f7fd0','#e8b33a','#8a4fc0']);const r=c==='#e8b33a'?'#d2323c':'#ffe27a';box(1,.9,1,c,0,.45,0,g);box(.2,.92,1.02,r,0,.45,0,g);box(1.02,.92,.2,r,0,.45,0,g);for(const k of[-1,1]){const b=box(.4,.22,.16,r,k*.2,1.0,0,g);b.rotation.z=k*.5}g.x0=x;g.y0=y;g.z0=z;return g};
export const sapin=(S,x,z,s=1,deco=1)=>{const g=G(S,x,0,z,0,s);cyl(.22,.26,.8,'#6e4426',0,.4,0,g);for(let i=0;i<3;i++)cone(1.5-i*.38,1.7,['#1f7a3a','#26894a','#2f9a54'][i],0,1.5+i*1.0,0,g,10);if(deco){for(let i=0;i<20;i++){const a=i*2.4,y=1.0+i*.14,r=1.4-i*.058;sph(.12,lum(pick(['#ff4d6d','#ffd23f','#3fc1ff','#fff'])),cos(a)*r,y,sin(a)*r,g)}sph(.26,lum('#ffe066'),0,4.4,0,g)}return g};
/* oiseaux, phoque */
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
/* objets */
export const bouteille=(par,x,y,z,c='#a8682a',nom,s=1)=>{const g=G(par,x,y,z,0,s);cyl(.3,.3,.95,c,0,.48,0,g);cyl(.11,.28,.28,c,0,1.08,0,g);cyl(.11,.11,.4,c,0,1.38,0,g);cyl(.13,.13,.12,'#c9a23a',0,1.6,0,g);if(nom){box(.52,.42,.06,'#f7efd8',0,.5,.28,g);plane(.5,.32,textBoard(.5,.32,nom,null,'#1b1b1f'),0,.5,.32,g)}return g};
export const verre=(par,x,y,z,c='#e0a83a',s=1)=>{const g=G(par,x,y,z,0,s);cyl(.2,.16,.42,verreM('#dff0f7',.45),0,.21,0,g);cyl(.17,.15,.24,c,0,.14,0,g);return g};
export const table=(S,x,z,w=4,d=1.8,h=1.55,c='#8a5a34',nappe)=>{const g=G(S,x,0,z);box(w,.16,d,nappe||c,0,h,0,g);if(nappe)for(const s of[-1,1])box(w,.5,.05,nappe,0,h-.25,s*d/2,g);for(const a of[-1,1])for(const b of[-1,1])box(.2,h,.2,c,a*(w/2-.2),h/2,b*(d/2-.2),g);g.h=h+.08;return g};
export const bureau=(S,x,z,w=3.6,c='#8a5a34',h=1.7)=>{const g=G(S,x,0,z);box(w,h,1.3,c,0,h/2,0,g);box(w+.3,.15,1.55,'#6b4426',0,h,0,g);g.h=h+.08;return g};
export const ordi=(par,x,y,z,tx,bg='#10233a',fg='#7dffb0',s=1,ry=0)=>{const g=G(par,x,y,z,ry,s);box(1.9,1.3,.12,'#22252c',0,.95,0,g);box(.25,.35,.12,'#22252c',0,.18,0,g);box(.8,.06,.5,'#22252c',0,.03,0,g);g.ecran=plane(1.75,1.15,tx?textBoard(1.75,1.15,tx,bg,fg):textBoard(1.75,1.15,'',bg,fg),0,.95,.07,g,{emissive:'#fff',emissiveIntensity:.35});return g};
export const telephone=(par,x,y,z,tx,bg='#fff',fg='#1b1b1f',s=1)=>{const g=G(par,x,y,z,0,s);box(1.3,2.4,.14,'#17181d',0,0,0,g);plane(1.16,2.1,textBoard(1.16,2.1,tx,bg,fg),0,0,.08,g);return g};
export const papier=(par,x,y,z,tx,w=1.5,h=1.9,fg='#1b1b1f',s=1,bg='#fffdf4')=>{const g=G(par,x,y,z,0,s);box(w,h,.04,bg,0,0,0,g);plane(w*.94,h*.94,textBoard(w*.94,h*.94,tx,null,fg),0,0,.03,g);return g};
export const fromages=(par,x,y,z,s=1)=>{const g=G(par,x,y,z,0,s);cyl(.95,.95,.08,'#a9713f',0,.04,0,g);const w=cyl(.42,.42,.3,'#f6ecd0',-.4,.24,.15,g);const e=new T.Mesh(new T.CylinderGeometry(.6,.6,.42,3),M('#f4c23a'));e.position.set(.35,.3,-.1);e.castShadow=true;g.add(e);cyl(.22,.22,.26,'#e8e2f0',.3,.2,.55,g);return g};
export const sacPoub=(par,x,y,z,s=1,c='#25272d')=>{const g=G(par,x,y,z,rr(0,6),s);const b=sph(.6,c,0,.5,0,g);b.scale.y=.9;cone(.22,.35,c,0,1.12,0,g,6);return g};
export const poubelle=(S,x,z,c='#3d7a45',o={})=>{const g=G(S,x,0,z,o.ry||0,o.s||1);box(1.5,1.9,1.3,c,0,1.05,0,g);const l=g.couv=G(g,0,2.02,-.65);box(1.65,.16,1.45,'#2f6137',0,.05,.68,l);for(const s of[-1,1])cyl(.22,.22,.15,'#111',s*.7,.2,-.4,g).rotation.z=PI/2;if(o.yeux){for(const s of[-1,1]){const e=sph(.26,'#fff',s*.32,1.5,.62,g);e.scale.z=.5;sph(.12,'#0b0d10',s*.32,1.5,.76,g)}box(.5,.08,.05,'#17301c',0,.95,.67,g)}return g};
export const huitre=(par,x,y,z,s=1,yeux=1)=>{const g=G(par,x,y,z,0,s);const a=sph(.5,'#8b8f8a',0,.12,0,g);a.scale.set(1,.3,.8);const b=g.haut=G(g,0,.2,-.36);const c=sph(.5,'#9da39c',0,.12,.36,b);c.scale.set(1,.28,.8);b.rotation.x=-.7;sph(.15,'#f4f0ff',0,.26,.08,g);if(yeux)for(const s of[-1,1]){sph(.13,'#fff',s*.18,.45,.12,g);sph(.065,'#0b0d10',s*.18,.46,.23,g)}g.x0=x;g.y0=y;g.z0=z;g.ph=R()*6;return g};
export const roue=(par,x,y,z,r=.48)=>{const w=cyl(r,r,.32,'#17181c',x,y,z,par);w.rotation.z=PI/2;const j=cyl(r*.45,r*.45,.34,'#b9c0c8',x,y,z,par);j.rotation.z=PI/2;return w};
export const camion=(S,x,z,ry=0,o={})=>{const g=G(S,x,0,z,ry,o.s||1);const c=o.c||'#3f9a4c';box(2.6,2.1,1.9,c,0,1.75,2.4,g);box(2.3,.95,.1,'#26303f',0,2.15,3.37,g);box(2.7,2.7,4.4,o.benne||'#e8ede8',0,2.05,-.8,g);if(o.nom)for(const s of[-1,1]){const q=plane(3.8,1,textBoard(3.8,1,o.nom,null,c),s*1.37,2.2,-.8,g);q.rotation.y=s*PI/2}if(o.nom)plane(2.2,.5,textBoard(2.2,.5,o.nom,null,'#fff'),0,1.4,3.37,g);for(const a of[-1,1])for(const b of[-2.1,2.3])roue(g,a*1.25,.5,b,.5);for(const s of[-1,1])box(.4,.28,.06,lum('#fff7c4'),s*.95,.98,3.37,g);box(2.5,.3,.3,'#3a3d45',0,.6,3.35,g);return g};
export const voiture=(S,x,z,ry=0,c='#d8434f',o={})=>{const g=G(S,x,0,z,ry,o.s||1);box(2.2,.8,4.4,c,0,.85,0,g);if(o.vieille){box(2.0,.7,1.6,c,0,1.4,-1.2,g);box(1.3,.7,1.3,c,0,1.3,1.4,g);cyl(.25,.25,.15,lum('#fff7c4'),-.8,1.2,2.2,g).rotation.x=PI/2;cyl(.25,.25,.15,lum('#fff7c4'),.8,1.2,2.2,g).rotation.x=PI/2}else{box(1.9,.75,2.3,'#26303f',0,1.6,-.3,g);box(1.95,.12,2.2,c,0,2.0,-.3,g);for(const s of[-1,1])box(.45,.25,.06,lum('#fff7c4'),s*.8,.95,2.21,g)}for(const a of[-1,1])for(const b of[-1.35,1.35])roue(g,a*1.05,.46,b);return g};
export const carte=(S,x,y,z,w,h,f)=>{const g=G(S,x,y,z);box(w+.2,h+.2,.08,'#6b4426',0,0,-.05,g);plane(w,h,canvasTex(w*200,h*200,f),0,0,.02,g);return g};
/* extérieurs */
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
/* caméra : vue(début, distance, {tx,ty,tz : point visé, x : décalage latéral, h : hauteur au-dessus du point visé, z : part de distance gardée en fin de plan}) */
export const vue=(t0,d,o={})=>{const{tx=0,ty=2.7,tz=1,x=.7,h=.4,z=.86,fov=48}=o;d*=d<9?1.22:1.1;return[t0,[tx+x,ty+h,tz+d],[tx,ty,tz],[tx+x*.3,ty+h*.8,tz+d*z],[tx,ty,tz],fov]};
