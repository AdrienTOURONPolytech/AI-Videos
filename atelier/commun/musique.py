"""Musiques entièrement synthétisées : ambiances originales et airs du domaine public.
joue(nom,a,b,energie) -> piste mono de a à b secondes (energie 0 : début posé ; 1 : seconde partie, plus vive, avec percussions)."""
import numpy as np,re
from scipy.signal import butter,sosfilt,lfilter
sr=44100; rng=np.random.default_rng(5); T=lambda d:np.arange(int(d*sr))/sr; hz=lambda n:440*2**((n-69)/12); C0=dict(C=0,D=2,E=4,F=5,G=7,A=9,B=11)
def midi(s): m=re.match(r'([A-G])([#b]?)(-?\d)$',s); return 12*(int(m[3])+1)+C0[m[1]]+{'#':1,'b':-1,'':0}[m[2]]
def air(s):
    """« G4*3 A4 -*2 » -> [(note ou None, durée)]"""
    o=[]
    for t in s.replace('|',' ').split(): n,_,d=t.partition('*'); o.append((None if n=='-' else midi(n),float(d or 1)))
    return o
def bruit(d,lo,hi): return sosfilt(butter(2,[lo,hi],'band',fs=sr,output='sos'),rng.standard_normal(int(d*sr)))
def env(d,a,r): x=T(d); return np.minimum(1,np.minimum(x/a,np.maximum(0,(d-x))/r))
def harm(f,d,w,vib=0,det=0):
    x=T(d); p=2*np.pi*f*(1+det)*x+(vib*np.sin(2*np.pi*5.4*x)*np.minimum(1,x*4) if vib else 0); return sum(a*np.sin((k+1)*p) for k,a in enumerate(w) if a and f*(k+1)<9000)
R1=[1/(k+1) for k in range(12)]
def corde(f,d):   # corde pincée (Karplus-Strong)
    n=int(sr/f); b=rng.uniform(-1,1,n); y=np.zeros(int(d*sr)+n); y[:n]=b; y=lfilter([1],np.concatenate([[1],np.zeros(n-1),[-.497,-.497]]),y); return y[:int(d*sr)]*np.exp(-T(d)*1.2)*np.minimum(1,(d-T(d))*60)
INS=dict(
 pince=lambda f,d:(lambda x:(np.sin(2*np.pi*f*x)+.45*np.sin(4*np.pi*f*x)*np.exp(-x*9)+.2*np.sin(8*np.pi*f*x)*np.exp(-x*22))*np.exp(-x*8)*np.minimum(1,x*400))(T(max(d,.45))),
 pizz=lambda f,d:harm(f,.35,[1,.6,.35,.2,.1])*np.exp(-T(.35)*13)*np.minimum(1,T(.35)*300),
 accordeon=lambda f,d:(harm(f,d,R1[:9])+harm(f,d,R1[:9],det=.006))*.5*env(d,.03,.05)*(1+.1*np.sin(2*np.pi*5.5*T(d))),
 cuivre=lambda f,d:np.tanh(1.3*harm(f,d,[1,.9,.75,.55,.4,.28,.18,.1],vib=.12))*env(d,.03,.06),
 cordes=lambda f,d:(harm(f,d,R1[:10],vib=.5)+harm(f,d,R1[:10],vib=.4,det=.004))*.5*env(d,.07,.09),
 flute=lambda f,d:(harm(f,d,[1,.25,.08],vib=.35)+.04*bruit(d,1500,6000))*env(d,.045,.06),
 sifflet=lambda f,d:harm(f,d,[1,.05],vib=.6)*env(d,.05,.07),
 orgue=lambda f,d:harm(f,d,[1,.7,.5,.4,0,.25,0,.2])*env(d,.015,.05),
 clavecin=lambda f,d:harm(f,max(d,.4),[.8,1,.8,.7,.5,.45,.3,.3,.2])*np.exp(-T(max(d,.4))*5.5)*np.minimum(1,T(max(d,.4))*600),
 xylo=lambda f,d:(np.sin(2*np.pi*f*T(.4))*np.exp(-T(.4)*12)+.35*np.sin(8*np.pi*f*T(.4))*np.exp(-T(.4)*30)),
 clochette=lambda f,d:sum(a*np.sin(2*np.pi*f*k*T(.9))*np.exp(-T(.9)*(4+k)) for k,a in((1,1),(2.76,.5),(5.4,.25))),
 puce=lambda f,d:np.where((f*T(d))%1<.25,1.,-.33)*env(d,.004,.03)*.7,
 guitare=lambda f,d:corde(f,max(d,.7))*1.6,
 rhodes=lambda f,d:(lambda x:np.sin(2*np.pi*f*x+1.1*np.exp(-x*6)*np.sin(2*np.pi*f*x))*np.exp(-x*2.2)*env(max(d,.5),.005,.1))(T(max(d,.5))),
 choeur=lambda f,d:sum(np.sin(2*np.pi*f*(k+1)*T(d)+.4*np.sin(2*np.pi*4.8*T(d)+q)+q*k)*sum(np.exp(-((f*(k+1)-c)/w)**2) for c,w in((650,180),(1080,160),(2600,300)))+(.4*np.sin(2*np.pi*f*T(d)) if k==0 else 0) for k in range(14) for q in(0,)if f*(k+1)<4000)*env(d,.15,.2),
 satu=lambda f,d:np.tanh(5*(harm(f,d,R1[:8])+.6*harm(f*1.5,d,R1[:6])))*env(d,.005,.04)*.7,
 basse=lambda f,d:np.tanh(1.6*np.sin(2*np.pi*f*T(max(d,.32))))*np.exp(-T(max(d,.32))*4.5)*np.minimum(1,T(max(d,.32))*300),
 tuba=lambda f,d:np.tanh(1.5*harm(f,d,[1,.6,.35,.15]))*env(d,.02,.06),
 synthe=lambda f,d:sosfilt(butter(2,900,fs=sr,output='sos'),2*((f*T(d))%1)-1)*env(d,.005,.03))
def tamb(f0,d,k): x=T(d); return np.sin(2*np.pi*(f0*x+f0*.35*(1-np.exp(-x*30))/30))*np.exp(-x*k)
PER=dict(kick=lambda:np.sin(2*np.pi*(48*T(.22)+22*(1-np.exp(-T(.22)*28))/7))*np.exp(-T(.22)*17),
 caisse=lambda:.8*bruit(.16,900,5200)/1.2*np.exp(-T(.16)*24)+.35*tamb(190,.16,30), clap=lambda:bruit(.14,900,4500)*np.exp(-T(.14)*28), hat=lambda:bruit(.05,6000,12000)*np.exp(-T(.05)*80), ouvert=lambda:bruit(.22,6000,12000)*np.exp(-T(.22)*16),
 shaker=lambda:bruit(.08,4500,9000)*np.sin(np.pi*T(.08)/.08)**2*.7, bois=lambda:(np.sin(2*np.pi*1150*T(.08))+.5*np.sin(2*np.pi*1720*T(.08)))*np.exp(-T(.08)*70), timbale=lambda:tamb(82,.7,5)*1.2+.2*bruit(.7,60,500)*np.exp(-T(.7)*18),
 roule=lambda:np.concatenate([bruit(.045,1200,5500)*np.exp(-T(.045)*45)*(.35+.08*i) for i in range(6)]), grelot=lambda:sum(np.sin(2*np.pi*h*T(.16)) for h in(4300,5200,6700))*np.exp(-T(.16)*26)*.35, tic=lambda:np.sin(2*np.pi*2600*T(.03))*np.exp(-T(.03)*160))
_c={}
def son(i,n,d):
    k=(i,n,round(d,3)); 
    if k not in _c: _c[k]=INS[i](hz(n),d)
    return _c[k]
A=lambda *n:n
def acc(s):
    """« Am F C E7 » -> accords (notes midi autour de 57-68)"""
    o=[]
    for t in s.split():
        m=re.match(r'([A-G][#b]?)(m?)(7?)$',t); r=48+C0[m[1][0]]+{'#':1,'b':-1}.get(m[1][1:],0); r=r if r<55 else r-12; o.append((r,r+(3 if m[2] else 4),r+7)+((r+10,) if m[3] else ()))
    return o
# style : bpm, temps par mesure, accords (un par mesure), basse / accords / percussions = temps où ils tombent, air = mélodie, u = durée d'une unité de l'air en temps
def st(bpm,ac,basse,plaque,lead,mel,u=.5,tps=4,ins='pince',bas='basse',per={},g=(.5,.13,.3),haut=0,quinte=1,vif=None): return dict(bpm=bpm,ac=acc(ac),basse=basse,plaque=plaque,lead=lead,mel=air(mel),u=u,tps=tps,ins=ins,bas=bas,per=per,g=g,haut=haut,quinte=quinte,vif=vif or {})
PAS4=dict(kick=[0,2],clap=[1,3],hat=[.5,1.5,2.5,3.5]); DIS=dict(kick=[0,1,2,3],clap=[1,3],ouvert=[.5,1.5,2.5,3.5]); MIL=dict(roule=[0,2],caisse=[1,1.5,3,3.5,3.75],kick=[0,2]); VAL=dict(kick=[0],hat=[1,2]); S6=dict(kick=[0],caisse=[3],hat=[1,2,4,5])
S={
 # ambiances originales
 'enquete':st(98,'Am Am Dm E7',[0,1,2,3],[1.5,3.5],'rhodes','A4*3 C5 B4 - G#4*2 | A4*2 E4*2 -*4 | D5*3 F5 E5 - C#5*2 | B4*2 G#4*2 -*4',per=dict(hat=[1,1.66,3,3.66],tic=[0,2]),vif=dict(bpm=118,per=PAS4)),
 'cirque':st(126,'C G7 G7 C',[0,2],[1,3],'accordeon','G5 F#5 G5 E5 C5*2 E5*2 | D5 C#5 D5 B4 G4*4 | F5 E5 F5 D5 B4*2 D5*2 | C5 E5 G5 E5 C5*4',ins='accordeon',bas='tuba',g=(.5,.1,.22),per=dict(caisse=[1,3]),vif=dict(bpm=148,per=dict(kick=[0,2],caisse=[1,3],ouvert=[0]))),
 'epique':st(92,'Dm Bb F C',[0,1.5,2,3.5],[0,2],'cuivre','D4*3 A4 A4*4 | Bb4*3 A4 F4*4 | A4*3 C5 C5*4 | G4*2 A4*2 E4*4',ins='cordes',per=dict(timbale=[0,1.5,2,3.5]),g=(.45,.12,.24),vif=dict(bpm=112,per=dict(timbale=[0,1.5,2,3.5],caisse=[1,3],kick=[0,2]))),
 'western':st(104,'Am G F E7',[0,2],[1,1.5,3,3.5],'sifflet','E5*3 A5 G5 E5 D5 E5 | D5*4 B4*4 | C5*3 F5 E5 C5 A4 C5 | B4*8',ins='guitare',per=dict(bois=[0,.75,1,2,2.75,3]),vif=dict(bpm=126,per=dict(bois=[0,.75,1,1.75,2,2.75,3,3.75],caisse=[1,3],kick=[0,2]))),
 'attente':st(116,'C Am Dm G7',[0,1.5,2,3.5],[0,1,1.5,2.5,3.5],'flute','E5*3 D5 C5*2 A4*2 | C5*3 B4 A4*4 | F5*3 E5 D5*2 A4*2 | B4*3 D5 G4*4',ins='guitare',per=dict(shaker=[0,.5,1,1.5,2,2.5,3,3.5],bois=[0,1.5,3]),g=(.42,.1,.26),vif=dict(bpm=124)),
 'techno':st(126,'Am Am F G',[.5,1.5,2.5,3.5],[0,.75,1.5,2.25,3],'puce','A4 - C5 - E5 - D5 C5 | A4 - C5 - G5 - E5 D5 | F4 - A4 - C5 - A4 F4 | G4 - B4 - D5 - B4 G4',ins='synthe',bas='synthe',per=dict(kick=[0,1,2,3],hat=[.5,1.5,2.5,3.5]),g=(.5,.12,.16),vif=dict(bpm=134,per=DIS)),
 'chill':st(80,'F Em Dm C',[0,2.5],[0,1.5,3],'rhodes','A4*3 C5 E5*4 | G4*3 B4 D5*4 | F4*3 A4 C5*4 | E4*2 G4*2 B4*4',ins='rhodes',per=dict(kick=[0,2.5],caisse=[1,3],hat=[.5,1.5,2,2.5,3.5]),vif=dict(bpm=92)),
 'suspense':st(100,'Em Em F Em',[0,.5,1,1.5,2,2.5,3,3.5],[],'cordes','E4*8 | F4*4 E4*4 | C5*8 | B4*8',ins='cordes',bas='pizz',per=dict(tic=[0,1,2,3]),g=(.55,.1,.2),vif=dict(bpm=126,per=dict(timbale=[0,2],tic=[0,.5,1,1.5,2,2.5,3,3.5]))),
 'musette':st(156,'Am Dm E7 Am F Dm E7 Am',[0],[1,2],'accordeon','E5*2 C5 | D5 E5 F5 | E5 D5 B4 | C5*3 | A5*2 F5 | F5 E5 D5 | B4 C5 D5 | A4*3',u=1,tps=3,ins='accordeon',bas='tuba',g=(.45,.09,.24),per=dict(hat=[1,2]),vif=dict(bpm=176,per=VAL)),
 'militaire':st(108,'C C G7 C',[0,2],[1,3],'flute','G5 E5 C5 E5 G5*2 G5*2 | A5 G5 F5 E5 D5*4 | F5 D5 B4 D5 G5*2 F5*2 | E5 G5 C5 E5 C5*4',ins='cuivre',bas='tuba',g=(.42,.07,.26),per=MIL,vif=dict(bpm=122,per=dict(MIL,ouvert=[0]))),
 'samba':st(112,'C F G7 C',[0,1.5,2,3.5],[.5,1.25,2,2.75,3.5],'flute','E5 E5 G5 E5 C5 - A4 C5 | A5 A5 C6 A5 F5 - E5 D5 | D5 F5 G5 F5 D5 - B4 G4 | C5 E5 G5 E5 C5*4',ins='guitare',per=dict(kick=[0,1.5,2,3.5],shaker=[0,.25,.5,.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3,3.25,3.5,3.75],bois=[.5,1.25,2,2.75,3.5]),g=(.45,.1,.22),vif=dict(bpm=126,per=dict(kick=[0,1.5,2,3.5],caisse=[1,2.75,3.5],shaker=[0,.5,1,1.5,2,2.5,3,3.5],bois=[.5,1.25,2,2.75,3.5]))),
 'puces':st(132,'C Am F G',[0,.5,1,1.5,2,2.5,3,3.5],[],'puce','C5 E5 G5 C6 B5 G5 E5 G5 | A5 C6 A5 E5 C5*2 A4*2 | F5 A5 C6 A5 F5 C5 A4 C5 | G5 B5 D6 B5 G5*4',bas='puce',g=(.3,.1,.2),per=dict(kick=[0,2],hat=[1,3]),vif=dict(bpm=150,per=PAS4)),
 'rock':st(124,'E E A B',[0,.5,1,1.5,2,2.5,3,3.5],[0,1.5,2,3.5],'satu','E4 G4 A4*2 E4 G4 Bb4 A4 | E4 G4 A4*2 G4 E4 -*2 | A4 C5 D5*2 A4 C5 D5*2 | B4*2 A4*2 F#4*4',ins='satu',per=dict(kick=[0,2,2.5],caisse=[1,3],hat=[0,.5,1,1.5,2,2.5,3,3.5]),g=(.5,.06,.14),vif=dict(bpm=140,per=dict(kick=[0,2,2.5],caisse=[1,3],ouvert=[0,1,2,3]))),
 'disco':st(118,'Am F C G',[0,.5,1,1.5,2,2.5,3,3.5],[.5,1.5,2.5,3.5],'cordes','E5*3 D5 C5*2 D5*2 | C5*4 A4*4 | G4*2 C5*2 E5*2 G5*2 | F5 E5 D5 C5 B4*4',ins='guitare',per=dict(kick=[0,1,2,3],ouvert=[.5,1.5,2.5,3.5]),g=(.45,.1,.2),vif=dict(bpm=126,per=DIS)),
 'espace':st(72,'Am F C G',[0],[0],'clochette','E5*4 C5*4 | A4*8 | G5*4 E5*4 | D5*8',ins='choeur',g=(.35,.14,.2),vif=dict(bpm=96,per=dict(kick=[0,2],hat=[.5,1.5,2.5,3.5]))),
 'romance':st(76,'C Am F G',[0,2],[0,.5,1,1.5,2,2.5,3,3.5],'cordes','E5*6 D5*2 | C5*8 | A4*4 C5*4 | B4*6 D5*2',ins='clavecin',g=(.35,.06,.26),vif=dict(bpm=92,per=dict(shaker=[1,3]))),
 'horreur':st(84,'Dm C#m Dm Bb',[0,2],[0],'choeur','D4*8 | C#4*8 | F4*4 E4*4 | D4*8',ins='orgue',bas='tuba',g=(.45,.07,.24),per=dict(timbale=[0]),vif=dict(bpm=120,per=dict(timbale=[0,1,2,3]))),
 'fete':st(128,'C G Am F',[0,1,2,3],[.5,1.5,2.5,3.5],'cuivre','G4*2 C5*2 E5*3 D5 | D5*2 B4*2 G4*4 | C5*2 E5*2 A5*3 G5 | F5*2 A4*2 C5*4',ins='pince',per=PAS4,g=(.48,.12,.2),vif=dict(bpm=138,per=DIS)),
 # airs du domaine public
 'montagne':st(112,'Bm Bm Bm D',[0,1,2,3],[.5,1.5,2.5,3.5],'pizz','B3 C#4 D4 E4 F#4 D4 F#4*2 | F4 C#4 F4*2 E4 C4 E4*2 | B3 C#4 D4 E4 F#4 D4 F#4 B4 | A4 F#4 D4 F#4 A4*4',ins='pizz',bas='pizz',g=(.4,.12,.42),vif=dict(bpm=150,lead='cuivre',haut=12,per=dict(kick=[0,1,2,3],caisse=[.5,1.5,2.5,3.5],ouvert=[0]),g=(.42,.1,.24))),   # Grieg, 1875
 'cancan':st(138,'D D A A',[0,1,2,3],[.5,1.5,2.5,3.5],'accordeon','D5*4 E5 G5 F#5 E5 | A5*2 A5*2 A5 B5 F#5 G5 | E5*2 E5*2 E5 G5 F#5 E5 | D5 D6 C#6 B5 A5 G5 F#5 E5',ins='pizz',bas='tuba',g=(.42,.1,.2),per=dict(caisse=[.5,1.5,2.5,3.5]),vif=dict(bpm=162,lead='cuivre',per=dict(kick=[0,1,2,3],caisse=[.5,1.5,2.5,3.5],ouvert=[0]))),   # Offenbach, 1858
 'toreador':st(108,'F F C7 F',[0,1,2,3],[.5,1.5,2.5,3.5],'cuivre','C5*4 D5*3 C5 A4*4 A4*4 | A4*3 G4 A4*3 Bb4 A4*8 | Bb4*4 G4*3 C5 A4*8 | F4*4 D4*3 G4 C4*8',u=.25,ins='pizz',bas='tuba',g=(.42,.1,.24),per=dict(caisse=[1,3]),vif=dict(bpm=124,per=MIL)),   # Bizet, 1875
 'marseillaise':st(100,'G G C G',[0,2],[1,3],'cuivre','G4*4 G4*4 A4*4 A4*4 | D5*6 B4*2 G4*3 G4 B4*3 G4 | E4*4 C5*8 A4*3 F#4 | G4*11 D4 D4*3 D4',u=.25,ins='cuivre',bas='tuba',g=(.42,.06,.24),per=dict(roule=[0,2],caisse=[1,3]),vif=dict(bpm=112,per=MIL)),   # Rouget de Lisle, 1792
 'mariage':st(92,'F C F C',[0,2],[1,3],'orgue','C4*4 F4*3 F4 F4*8 | C4*4 G4*3 E4 F4*8',u=.25,ins='orgue',bas='tuba',haut=12,g=(.4,.07,.22),vif=dict(bpm=112,per=dict(caisse=[1,3],kick=[0,2]))),   # Wagner, 1850
 'funebre':st(66,'Bbm Bbm',[0,1,2,3],[],'cuivre','Bb3*4 Bb3*3 Bb3 Bb3*8 | Db4*3 C4 C4*3 Bb3 Bb3*3 A3 Bb3*4',u=.25,bas='tuba',g=(.5,.1,.3),per=dict(timbale=[0,2]),vif=dict(bpm=126,lead='accordeon',haut=12,per=PAS4)),   # Chopin, 1839
 'turque':st(126,'Am Am',[0,1,2,3],[.5,1,1.5,2.5,3,3.5],'clavecin','B4 A4 G#4 A4 C5*2 -*2 D5 C5 B4 C5 E5*2 -*2 | F5 E5 D#5 E5 B5 A5 G#5 A5 B5 A5 G#5 A5 C6*4',u=.25,ins='pizz',g=(.4,.1,.22),per=dict(tic=[0,2]),vif=dict(bpm=142,per=dict(kick=[0,2],caisse=[1,3],grelot=[0,1,2,3]))),   # Mozart, 1783
 'joie':st(112,'D D Bm A7 D D Bm D',[0,2],[1,3],'cordes','F#4 F#4 G4 A4 | A4 G4 F#4 E4 | D4 D4 E4 F#4 | F#4*1.5 E4*.5 E4*2 | F#4 F#4 G4 A4 | A4 G4 F#4 E4 | D4 D4 E4 F#4 | E4*1.5 D4*.5 D4*2',u=1,ins='cordes',haut=12,g=(.42,.08,.22),vif=dict(bpm=132,lead='cuivre',haut=0,per=MIL)),   # Beethoven, 1824
 'neige':st(120,'G G G G C G A D',[0,2],[1,3],'clochette','B4 B4 B4*2 | B4 B4 B4*2 | B4 D5 G4*1.5 A4*.5 | B4*4 | C5 C5 C5*1.5 C5*.5 | C5 B4 B4 B4*.5 B4*.5 | B4 A4 A4 B4 | A4*2 D5*2',u=1,ins='pizz',haut=12,g=(.42,.12,.3),per=dict(grelot=[0,1,2,3]),vif=dict(bpm=140,per=dict(grelot=[0,.5,1,1.5,2,2.5,3,3.5],kick=[0,2],caisse=[1,3]))),   # Pierpont, 1857
 'perruque':st(126,'G G D7 D7',[0,1,2,3],[.5,1.5,2.5,3.5],'clavecin','G5*2 - D5 G5*2 - D5 | G5 D5 G5 B5 D6*2 -*2 | C6*2 - A5 C6*2 - A5 | C6 A5 F#5 A5 D5*2 -*2',ins='cordes',bas='pizz',g=(.42,.05,.24),vif=dict(bpm=138,lead='cordes',per=dict(kick=[0,2],hat=[1,3]))),   # Mozart, 1787
 'inquiet':st(112,'Gm Gm Cm Cm D7 D7 D7 Gm',[0,2],[1,3],'cordes','D5*2 Eb5 D5 D5*2 Eb5 D5 | D5*2 Bb5*2 -*2 Bb5 A5 | G5*2 G5 F5 Eb5*2 Eb5 D5 | C5*2 C5*2 -*2 D5 C5 | C5*2 D5 C5 C5*2 D5 C5 | C5*2 A5*2 -*2 A5 G5 | F#5*2 F#5 Eb5 D5*2 D5 C5 | Bb4*2 Bb4*2 -*2 Eb5 D5',ins='pizz',bas='pizz',g=(.42,.12,.2),vif=dict(bpm=134,per=PAS4)),   # Mozart, 1788
 'galop':st(140,'E E E B',[0,1,2,3],[.5,1.5,2.5,3.5],'cuivre','B4 B4 B4*2 B4 B4 B4*2 B4 B4 E5*2 F#5*2 G#5*2 | B4 B4 B4*2 B4 B4 B4*2 E5 G#5 F#5*2 D#5*2 B4*2',u=.25,ins='pizz',bas='tuba',g=(.42,.1,.22),per=dict(bois=[0,.5,.75,1,1.5,1.75,2,2.5,2.75,3,3.5,3.75]),vif=dict(bpm=158,per=dict(kick=[0,1,2,3],caisse=[.5,.75,1.5,1.75,2.5,2.75,3.5,3.75]))),   # Rossini, 1829
 'dodo':st(96,'G G G G G G G G',[0,2],[1,3],'xylo','G4 A4 B4 G4 | G4 A4 B4 G4 | B4 C5 D5*2 | B4 C5 D5*2 | D5*.5 E5*.5 D5*.5 C5*.5 B4 G4 | D5*.5 E5*.5 D5*.5 C5*.5 B4 G4 | G4 D4 G4*2 | G4 D4 G4*2',u=1,ins='pizz',haut=12,g=(.38,.1,.34),vif=dict(bpm=124,per=PAS4)),   # Frère Jacques
 'lune':st(92,'C C G7 C C C G7 C',[0,2],[1,3],'flute','C5 C5 C5 D5 | E5*2 D5*2 | C5 E5 D5 D5 | C5*4 | C5 C5 C5 D5 | E5*2 D5*2 | C5 E5 D5 D5 | C5*4',u=1,ins='xylo',g=(.36,.12,.28),vif=dict(bpm=120,per=PAS4)),   # Au clair de la lune
 'chateau':st(100,'Am G Am E',[0,3],[1,2,4,5],'flute','C5*2 D5 E5*1.5 F5*.5 E5 | D5*2 B4 G4*1.5 A4*.5 B4 | C5*2 A4 A4*1.5 G#4*.5 A4 | B4*2 G#4 E4*2 A4',u=1,tps=6,ins='guitare',g=(.4,.1,.28),per=dict(shaker=[0,3]),vif=dict(bpm=150,per=S6)),   # Greensleeves (tempo compté en croches)
 'printemps':st(108,'E E E B',[0,2],[1,3],'cordes','G#5*2 G#5*2 G#5*2 F#5 E5 | B5*6 B5 A5 | G#5*2 G#5*2 G#5*2 F#5 E5 | B5*6 -*2',ins='clavecin',bas='pizz',g=(.38,.06,.22),vif=dict(bpm=122,per=dict(shaker=[0,.5,1,1.5,2,2.5,3,3.5],kick=[0,2]))),   # Vivaldi, 1725
}
if 'chateau' in S: S['chateau']['bpm']=300; S['chateau']['vif']['bpm']=390
def joue(nom,a,b,energie=0):
    d=dict(S[nom]); 
    if energie: d.update(d['vif'])
    q=60/d['bpm']; N=int((b-a)*sr); o=np.zeros(N+3*sr); gb,gp,gl=d['g']
    def pose(t,x,g):
        i=int(t*sr)
        if i<N: x=x[:len(o)-i]; o[i:i+len(x)]+=x*g
    M=0
    while M*d['tps']*q<b-a:
        t0=M*d['tps']*q; c=d['ac'][M%len(d['ac'])]
        for j,z in enumerate(d['basse']): pose(t0+z*q,son(d['bas'],(c[0] if j%2==0 or not d['quinte'] else c[2]-12 if c[2]-12>c[0]-24 else c[2])-12,min(.5,q*.9)),gb)
        for z in d['plaque']:
            for n in c: pose(t0+z*q,son(d['ins'],n+12 if d['ins'] in('pizz','guitare','xylo') else n+(0 if n>=52 else 12),min(.55,q*.55) if len(d['plaque'])>1 else q*d['tps']*.95),gp)
        for p,L in d['per'].items():
            for z in L: pose(t0+z*q,_c.setdefault(('per',p),PER[p]()),dict(kick=.7,timbale=.55,caisse=.42,clap=.4,roule=.5).get(p,.25))
        M+=1
    t=0; tot=sum(x for _,x in d['mel'])*d['u']*q
    while t<b-a:
        for n,x in d['mel']:
            l=x*d['u']*q
            if n is not None and t<b-a: pose(t,son(d['lead'],n+d['haut'],max(.09,l*.94)),gl)
            t+=l
    y=o[:N]; k=int(.03*sr); y[:k]*=np.linspace(0,1,k); y[-k:]*=np.linspace(1,0,k); r=np.sqrt(np.mean(y**2)); return np.tanh(y/r*.2/.9)*.9   # même niveau pour tous les styles
if __name__=='__main__':
    import time
    for n in S:
        t=time.time(); y=[joue(n,0,14,e) for e in(0,1)]; print(n.ljust(13),'%.1f s de calcul'%(time.time()-t),'crête %.2f %.2f'%tuple(np.abs(v).max() for v in y),'niveau %.3f %.3f'%tuple(np.sqrt(np.mean(v**2)) for v in y),'mélodie : %.1f mesures'%(sum(x for _,x in S[n]['mel'])*S[n]['u']/S[n]['tps']),'accords',len(S[n]['ac']))
