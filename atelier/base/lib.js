import * as T from './three.module.js';
export {T};
let seed=1; export const srand=s=>{seed=s}; export const R=()=>{seed=(seed*16807)%2147483647;return (seed&0xfffffff)/0x10000000};
export const pick=a=>a[Math.floor(R()*a.length)], rr=(a,b)=>a+(b-a)*R();
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lerp=(a,b,t)=>a+(b-a)*t, ease=t=>{t=cl(t);return t*t*(3-2*t)};
export const back=t=>{t=cl(t);const c=1.9;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
const mats={}; export const M=(c,o)=>o?new T.MeshLambertMaterial({color:c,...o}):(mats[c]??=new T.MeshLambertMaterial({color:c}));
export function box(w,h,d,c,x=0,y=0,z=0,par){const m=new T.Mesh(new T.BoxGeometry(w,h,d),typeof c==='object'?c:M(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;par?.add(m);return m}
export function cyl(r1,r2,h,c,x=0,y=0,z=0,par,seg=24){const m=new T.Mesh(new T.CylinderGeometry(r1,r2,h,seg),typeof c==='object'?c:M(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;par?.add(m);return m}
export function sph(r,c,x=0,y=0,z=0,par){const m=new T.Mesh(new T.SphereGeometry(r,24,16),typeof c==='object'?c:M(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;par?.add(m);return m}
const F='900 {}px "Inter"';
export function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
export function plane(w,h,tex,x=0,y=0,z=0,par,o={}){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:tex,transparent:true,...(o.emissive?{emissiveMap:tex}:{}),...o}));m.position.set(x,y,z);par?.add(m);return m}
export function fit(g,txt,maxW,size,font='"Inter"',wt=900){g.font=`${wt} ${size}px ${font}`;const w=g.measureText(txt).width;if(w>maxW){size*=maxW/w;g.font=`${wt} ${size}px ${font}`}return size}
export function textBoard(w,h,lines,bg,fg,font){const k=200;return canvasTex(w*k,h*k,(g,W,H)=>{if(bg){g.fillStyle=bg;g.fillRect(0,0,W,H)}g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';lines=[].concat(lines);const lh=H*.86/lines.length;lines.forEach((l,i)=>{fit(g,l,W*.9,lh*.86,font);g.fillText(l,W/2,H*.07+lh*(i+.54))})})}
export function board(w,h,lines,bg,fg,par,x=0,y=0,z=0,font){const g=new T.Group();box(w,h,.08,bg,0,0,0,g);plane(w,h,textBoard(w,h,lines,null,fg,font),0,0,.05,g);g.position.set(x,y,z);par?.add(g);return g}

/* ---------- visages ---------- */
const faceCache={};
function face(expr,glasses,brow,extra){const key=[expr,glasses,brow,extra].join();return faceCache[key]??=canvasTex(512,468,(g)=>{
 g.lineCap='round';g.lineJoin='round';const ink='#15171c';const L=166,Rr=346,Y=190;
 const line=(p,w=13,c=ink)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()};
 const arc=(x,y,r,a,b,w=13)=>{g.strokeStyle=ink;g.lineWidth=w;g.beginPath();g.arc(x,y,r,a,b);g.stroke()};
 const eye=(x,lid=0,dx=0,rad=44,dy=0)=>{g.fillStyle='#fff';g.strokeStyle=ink;g.lineWidth=11;g.beginPath();g.ellipse(x,Y,rad,rad*1.12,0,0,7);g.fill();g.stroke();g.save();g.beginPath();g.ellipse(x,Y,rad-4,rad*1.1-4,0,0,7);g.clip();g.fillStyle='#39434f';g.beginPath();g.arc(x+dx,Y+6+dy,25,0,7);g.fill();g.fillStyle='#0b0d10';g.beginPath();g.arc(x+dx,Y+6+dy,14,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+dx+8,Y-3+dy,7,0,7);g.fill();if(lid){g.fillStyle=extra||'#e2c79a';g.fillRect(x-70,Y-70,140,70-50+lid*100);g.fillStyle=ink;g.fillRect(x-70,Y-50+lid*100,140,11)}g.restore()};
 const bags=()=>{g.globalAlpha=.35;arc(L,Y+36,34,.5,2.6,8);arc(Rr,Y+36,34,.5,2.6,8);g.globalAlpha=1};
 const brows=(a,y=112)=>{g.strokeStyle=brow;const w=17;line([[L-46,y-a],[L+46,y+a]],w,brow);line([[Rr-46,y+a],[Rr+46,y-a]],w,brow)};
 const open=(w,h,y=356,teeth)=>{g.fillStyle='#4a1218';g.strokeStyle=ink;g.lineWidth=11;g.beginPath();g.ellipse(256,y,w,h,0,0,7);g.fill();g.stroke();if(teeth){g.save();g.clip();g.fillStyle='#fff';g.fillRect(256-w,y-h,2*w,h*.55);g.restore()}};
 const grin=(y=322,w=78,h=70)=>{g.fillStyle='#4a1218';g.strokeStyle=ink;g.lineWidth=11;g.beginPath();g.moveTo(256-w,y);g.quadraticCurveTo(256,y+h*2,256+w,y);g.closePath();g.fill();g.stroke();g.save();g.clip();g.fillStyle='#fff';g.fillRect(256-w,y,2*w,20);g.restore()};
 switch(expr){
 case'smile':eye(L);eye(Rr);brows(-3,100);arc(256,306,58,.35,2.79);break;
 case'blink':line([[L-38,Y+8],[L+38,Y+8]]);line([[Rr-38,Y+8],[Rr+38,Y+8]]);brows(-3,104);arc(256,306,58,.35,2.79);break;
 case'happy':arc(L,Y+22,38,3.5,5.93);arc(Rr,Y+22,38,3.5,5.93);brows(-6,104);grin();break;
 case'sly':eye(L,.42);eye(Rr,.42);brows(14,112);arc(256,300,56,.5,2.4);break;
 case'neutral':eye(L,.3);eye(Rr,.3);bags();brows(0,110);line([[222,360],[290,360]]);break;
 case'sad':eye(L,.34,0,44,6);eye(Rr,.34,0,44,6);bags();brows(-17,108);arc(256,398,46,3.7,5.72);break;
 case'cry':arc(L,Y,38,.4,2.74);arc(Rr,Y,38,.4,2.74);brows(-22,108);g.fillStyle='#5db7f0';for(const x of[L,Rr]){g.beginPath();g.ellipse(x,Y+100,17,52,0,0,7);g.fill()}open(52,34,366);break;
 case'angry':eye(L,.26,8);eye(Rr,.26,-8);brows(24,118);arc(256,402,52,3.75,5.67);break;
 case'shout':eye(L,.16,6);eye(Rr,.16,-6);brows(26,114);open(62,54,362,1);break;
 case'cheer':eye(L);eye(Rr);brows(-10,92);grin(312,86,78);break;
 case'shock':eye(L,0,0,54);eye(Rr,0,0,54);brows(-12,82);open(38,54,366);break;
 case'dizzy':for(const x of[L,Rr]){line([[x-32,Y-32],[x+32,Y+32]],15);line([[x+32,Y-32],[x-32,Y+32]],15)}line([[196,364],[222,346],[250,370],[280,346],[312,366]]);break;
 case'wink':eye(L);arc(Rr,Y+22,38,3.5,5.93);brows(-6,100);grin();break;
 }
 if(glasses){const c=glasses==='or'?'#c99a2e':'#14161b';g.strokeStyle=c;g.lineWidth=glasses==='fin'?10:15;for(const x of[L,Rr]){g.beginPath();g.roundRect(x-66,Y-56,132,116,30);g.stroke()}line([[L+66,Y-6],[Rr-66,Y-6]],15,c);line([[0,Y-20],[L-66,Y-8]],13,c);line([[512,Y-20],[Rr+66,Y-8]],13,c)}
})}
/* ---------- personnage ---------- */
export const SK=['#f0cfa0','#e8bd8b','#c68b59','#8d5a3a','#f5d9b5','#a8703f'];
export const PAST=['#e9a7ad','#9fd0e6','#b9b3e6','#a9d8a0','#f2cf86','#f08c5a','#e8e2d2','#d95f6a','#5f9bd0'];
export function P(o={}){const g=new T.Group();const skin=o.skin||pick(SK),shirt=o.shirt||pick(PAST),pants=o.pants||pick(['#3e5b7e','#4d6b45','#6b5a48','#8f9aa6','#2f3a4c']),hair=o.hair||pick(['#23242a','#5b3520','#c4922e','#7a4524','#8c8f96']);
 g.legL=new T.Group;g.legR=new T.Group;for(const[l,x]of[[g.legL,-.29],[g.legR,.29]]){l.position.set(x,1.05,0);box(.54,1.05,.56,pants,0,-.525,0,l);box(.55,.2,.68,o.shoes||'#22252c',0,-.95,.06,l);g.add(l)}
 g.body=new T.Group;g.body.position.y=1.05;g.add(g.body);box(1.18,1.2,.66,shirt,0,.6,0,g.body);
 g.armL=new T.Group;g.armR=new T.Group;for(const[a,x]of[[g.armL,.79],[g.armR,-.79]]){a.position.set(x,1.12,0);box(.38,.95,.44,o.sleeve||shirt,0,-.44,0,a);box(.36,.26,.42,o.glove||skin,0,-1.03,0,a);g.body.add(a)}
 const h=g.head=new T.Group;h.position.y=1.22;g.body.add(h);const hw=o.hw||1.3;box(hw,1.16,1.06,skin,0,.58,0,h);
 const br=o.brow||(hair==='#c4922e'?'#7a5716':hair);const fp=plane(hw,1.16,null,0,.58,.542,h);
 g.setFace=e=>{if(g.expr!==e){g.expr=e;fp.material.map=face(e,o.glasses,br,skin);fp.material.needsUpdate=true}};g.setFace(o.expr||'smile');
 const st=o.style||pick(['flat','spiky','long','flat','bun']);
 if(st!=='none'&&st!=='jlm'&&!o.hat){box(hw+.1,.3,1.16,hair,0,1.2,0,h);box(hw+.1,.75,.24,hair,0,.86,-.5,h);
  if(st==='spiky')for(let i=0;i<7;i++){const b=box(.36,.3,.4,hair,rr(-.45,.45),1.4,rr(-.35,.35),h);b.rotation.set(rr(-.5,.5),rr(-1,1),rr(-.5,.5))}
  if(st==='long'){box(.16,1.35,.9,hair,-hw/2-.04,.66,-.12,h);box(.16,1.35,.9,hair,hw/2+.04,.66,-.12,h);box(hw+.1,1.4,.22,hair,0,.62,-.55,h)}
  if(st==='bun')sph(.36,hair,0,1.55,-.2,h);
  if(st==='side'){const b=box(hw*.75,.24,1.2,hair,.2,1.42,.03,h);b.rotation.z=-.12}
  if(st==='swept'){const b=box(hw+.04,.24,1.0,hair,0,1.4,-.12,h);b.rotation.x=-.14;box(.14,.55,.7,hair,-hw/2-.03,.82,-.2,h);box(.14,.55,.7,hair,hw/2+.03,.82,-.2,h)}}
 if(o.hat==='crs'){const c='#1c2740';box(hw+.24,.62,1.3,c,0,1.14,-.03,h);box(hw+.24,.9,.3,c,0,.68,-.54,h);box(.16,.85,1.0,c,-hw/2-.06,.62,-.1,h);box(.16,.85,1.0,c,hw/2+.06,.62,-.1,h);box(hw+.26,.09,1.34,'#e8c33a',0,1.12,-.03,h);const vis=new T.Mesh(new T.BoxGeometry(hw+.2,.78,.06),new T.MeshLambertMaterial({color:'#bfe3f5',transparent:true,opacity:.28}));vis.position.set(0,.6,.68);h.add(vis);g.visor=vis;plane(.9,.26,textBoard(.9,.26,'CRS',null,'#fff'),0,1.31,.63,h)}
 if(o.hat==='top'){cyl(.95,.95,.1,'#17181d',0,1.2,0,h);cyl(.62,.62,.9,'#17181d',0,1.65,0,h);cyl(.635,.635,.18,'#c4242f',0,1.33,0,h)}
 if(o.hat==='beret'){cyl(.8,.72,.24,o.hatc||'#2a3350',.08,1.25,0,h);cyl(.05,.05,.16,'#111',.08,1.42,0,h)}
 if(o.hat==='bonnet'){box(hw+.12,.42,1.2,o.hatc||'#d2323c',0,1.22,0,h);box(hw+.18,.18,1.26,'#f3efe4',0,1.06,0,h);sph(.2,'#f3efe4',0,1.55,0,h)}
 if(o.hat==='chef'){cyl(.62,.55,.5,'#fff',0,1.35,0,h);sph(.68,'#fff',0,1.7,0,h).scale.y=.6}
 if(o.suit){box(.46,1.0,.04,'#f4f2ec',0,.7,.335,g.body);box(.17,.85,.05,o.tie||'#c81e2c',0,.72,.36,g.body);for(const s of[-1,1]){const l=box(.2,.95,.05,shirt,s*.27,.74,.37,g.body);l.rotation.z=s*.16}}
 if(o.pull){const c=o.pull;box(1.3,.24,.8,c,0,1.14,0,g.body);for(const s of[-1,1]){const l=box(.22,.8,.12,c,s*.17,.78,.38,g.body);l.rotation.z=s*.12}}
 if(o.gilet){box(1.22,1.0,.7,'#e6f03a',0,.62,0,g.body);box(1.24,.13,.72,'#cfd3d6',0,.5,0,g.body);box(.05,1.02,.72,'#9aa02a',0,.62,.01,g.body)}
 if(o.croix){box(.36,.12,.04,'#d62a34',.28,.85,.34,g.body);box(.12,.36,.04,'#d62a34',.28,.85,.34,g.body)}
 if(o.apron)box(1.0,1.15,.05,'#fff',0,.42,.35,g.body);
 if(o.pearls)for(let i=-3;i<=3;i++)sph(.075,'#fff',i*.13,1.12-.13*Math.cos(i*.5),.38,g.body);
 if(o.mous)box(.5,.13,.06,o.mous,0,.36,.57,h);
 if(o.triangle){const t=new T.Mesh(new T.ConeGeometry(.12,.05,3),M('#e0202d'));}
 g.walk=(t,s=9,a=.65,ph=0)=>{const w=Math.sin(t*s+ph);g.legL.rotation.x=w*a;g.legR.rotation.x=-w*a;if(!g.holdL)g.armL.rotation.x=-w*a*.8;if(!g.holdR)g.armR.rotation.x=w*a*.8;g.body.position.y=1.05+Math.abs(Math.cos(t*s+ph))*.09;g.body.rotation.z=w*.03};
 g.sign=(lines,bg='#fbf7ea',fg='#c5162c',w=2.1,h=1.15)=>{g.holdR=1;g.armR.rotation.x=-2.5;g.armR.rotation.z=.1;const s=g.signG=new T.Group;box(.12,2.6,.12,'#8a5a2c',0,.2,0,s);board(w,h,lines,bg,fg,s,0,1.75,.09,'"Permanent Marker"');s.position.set(-.85,1.95,.62);g.body.add(s);return g};
 if(o.scale)g.scale.setScalar(o.scale);g.position.set(o.x||0,o.y||0,o.z||0);g.rotation.y=o.ry||0;return g}
/* ---------- décor ---------- */
export function tree(par,x,z,s=1){const g=new T.Group;cyl(.22,.3,2,'#6e4426',0,1,0,g);sph(1.35,'#3faa4a',0,2.9,0,g);sph(1.0,'#4cbb55',.7,3.5,.2,g);sph(.95,'#38a045',-.7,3.4,-.1,g);g.position.set(x,0,z);g.scale.setScalar(s);par.add(g);return g}
export function house(par,x,z,ry,c,roof='#e0644e'){const g=new T.Group;box(6,3.6,5,c,0,1.8,0,g);const r=new T.Mesh(new T.ConeGeometry(4.9,2.1,4),M(roof));r.rotation.y=Math.PI/4;r.scale.set(1.1,1,.95);r.position.y=4.65;r.castShadow=true;g.add(r);box(1.1,2.1,.1,'#7b3f22',0,1.05,2.52,g);for(const s of[-1,1]){box(1.2,1.1,.1,'#fff',s*1.9,2.1,2.5,g);box(1.02,.92,.12,'#8fd0ee',s*1.9,2.1,2.51,g)}g.position.set(x,0,z);g.rotation.y=ry;par.add(g);return g}
export function tower(par,x,z,ry,c,h=14,lit=0){const g=new T.Group;box(6,h,6,c,0,h/2,0,g);const t=canvasTex(256,256*Math.round(h/6),(k,W,H)=>{for(let y=20;y<H-20;y+=52)for(let i=0;i<4;i++){k.fillStyle=R()<lit?'#ffe9a0':'#6fb5dc';k.fillRect(24+i*56,y,36,34)}});plane(6,h,t,0,h/2,3.01,g);const p=plane(6,h,t,3.01,h/2,0,g);p.rotation.y=Math.PI/2;const q=plane(6,h,t,-3.01,h/2,0,g);q.rotation.y=-Math.PI/2;g.position.set(x,0,z);g.rotation.y=ry;par.add(g);return g}
export function flag(par,x,y,z,s=1,cols=['#2b4ea0','#fff','#d8232f']){const g=new T.Group;cyl(.05,.05,3.2,'#ddd',0,0,0,g);cols.forEach((c,i)=>box(.55,1.1,.05,c,.33+i*.55,1,0,g));g.position.set(x,y,z);g.scale.setScalar(s);par.add(g);return g}
export function shop(par,x,z,ry,name,c,open=true,w=7){const g=new T.Group;box(w,4.6,5,'#efe6d6',0,2.3,0,g);box(w,1,.25,c,0,3.9,2.55,g);plane(w*.94,.86,textBoard(w*.94,.86,name,null,'#fff'),0,3.9,2.69,g);
 if(open){box(w-1,2.5,.1,'#ffe7ae',0,1.55,2.5,g);for(let i=0;i<8;i++){const a=box(w/8,.08,1.5,i%2?'#fff':c,-w/2+w/16+i*w/8,3.15,3.2,g);a.rotation.x=.32}for(let i=0;i<6;i++)box(.6,rr(.3,.8),.3,pick(PAST),-w/2+1.2+i*(w-2.4)/5,.8,2.7,g);box(w-1,.5,.4,'#a9713f',0,.35,2.7,g)}
 else{box(w-1,2.9,.12,'#9aa0a8',0,1.5,2.52,g);for(let i=0;i<9;i++)box(w-1,.04,.16,'#7e848c',0,.2+i*.33,2.54,g);const b=board(2.6,.9,'FERMÉ','#fbf7ea','#c5162c',g,0,1.8,2.72);b.rotation.z=.06}
 g.position.set(x,0,z);g.rotation.y=ry;par.add(g);return g}
export function city(par,o={}){const ok=o.ok;const G=new T.Group;par.add(G);box(200,.2,260,ok?'#7fcf5f':'#94bb74',0,-.22,-40,G);box(9,.1,260,'#4a4d57',0,-.1,-40,G);for(const s of[-1,1]){box(2.6,.24,260,'#d9d4c8',s*5.8,-.05,-40,G);box(.2,.26,260,'#f4f1ea',s*4.5,-.04,-40,G)}
 for(let z=50;z>-120;z-=5)box(.28,.02,2.4,'#f5f5f0',0,-.04,z,G);
 for(let i=0;i<8;i++)box(.75,.02,3,'#f5f5f0',-3.7+i*1.06,-.035,o.cross??-9,G);
 const cols=ok?['#ffe3a3','#bfe8c4','#ffc9c0','#cfe0ff','#fff1cf']:['#ddd3bf','#c9d6c6','#d9c4bd','#c8cfd8','#dedacb'];
 for(let i=0;i<8;i++)for(const s of[-1,1]){const z=6-i*9;if(o.skip?.(s,i))continue;house(G,s*10.7,z,-s*Math.PI/2,cols[(i+(s>0?2:0))%5],ok?'#ea5f48':'#c56a5a');tree(G,s*7.0,z+4.5,rr(.75,1))}
 for(let i=0;i<7;i++)tower(G,(i-3)*8.2+rr(-1,1),-62-rr(0,10),0,pick(ok?['#f7d774','#8fdcc6','#f4a98f','#a9c8f5']:['#cfc49c','#a5bfb8','#c3ada5','#b1bac6']),rr(16,32));
 for(let i=0;i<5;i++)for(const s of[-1,1])tower(G,s*rr(15.5,18),-6-i*11,-s*.3,pick(ok?['#f7d774','#8fdcc6','#f4a98f','#a9c8f5']:['#cfc49c','#a5bfb8','#c3ada5','#b1bac6']),rr(13,24));
 if(ok)for(let i=0;i<70;i++){const s=i%2?1:-1;sph(.16,pick(['#ff6b8a','#ffd23f','#fff','#ff8f3f','#c07bff']),s*rr(7.3,9.3),.18,rr(-30,14),G)}
 return G}
export function room(par,wall,floor){box(30,.2,20,floor,0,-.1,0,par);box(30,14,.3,wall,0,7,-5,par);box(30,.5,.4,'#fff',0,.25,-4.8,par)}
