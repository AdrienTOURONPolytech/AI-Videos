"""Bande-son : voix + musique et bruitages entièrement synthétisés ici (aucun son emprunté).
Lit travail/voix.wav et scenes/meta.json ; écrit travail/bande_son.wav. Les bruitages de chaque plan sont listés à la fin."""
import base,json,numpy as np,soundfile as sf,subprocess
from scipy.signal import butter,sosfilt
VF,OUT='travail/voix.wav','travail/bande_son.wav'; meta=json.load(open('scenes/meta.json')); sr=44100; rng=np.random.default_rng(3)
D=meta[-1]['e']+.9; N=int(D*sr); v=sf.read(VF)[0][:N]; v=np.pad(v,(0,N-len(v))); v/=np.abs(v).max()
T=lambda d:np.arange(int(d*sr))/sr
mus=np.zeros(N+4*sr); fx=np.zeros(N+4*sr)
def add(b,s,x,g=1):
    i=int(s*sr)
    if 0<=i<N: b[i:i+len(x)]+=x[:len(b)-i]*g
f=lambda n:440*2**((n-69)/12)
def pluck(n,d=.5): x=T(d); return (np.sin(2*np.pi*f(n)*x)+.45*np.sin(4*np.pi*f(n)*x)*np.exp(-x*9)+.2*np.sin(8*np.pi*f(n)*x)*np.exp(-x*22))*np.exp(-x*8)*np.minimum(1,x*400)
def bass(n,d=.32): x=T(d); return np.tanh(1.6*np.sin(2*np.pi*f(n)*x))*np.exp(-x*5)*np.minimum(1,x*300)
def noise(d,lo,hi): return sosfilt(butter(2,[lo,hi],'band',fs=sr,output='sos'),rng.standard_normal(int(d*sr)))
def kick(): x=T(.22); return np.sin(2*np.pi*(48*x+22*(1-np.exp(-x*28))/7))*np.exp(-x*17)
hat=noise(.05,6000,12000)*np.exp(-T(.05)*80); clap=noise(.14,900,4500)*np.exp(-T(.14)*28)
J=json.load(open('travail/fx.json')); turn=J['tournant']
# avant : mineur, pas de loup ; après : majeur, joyeux
def loop(a,b,bpm,chords,mel,g,drum):
    q=60/bpm/2; i=0
    while a+i*q<b:
        s=a+i*q; c=chords[(i//8)%len(chords)]
        if i%4==0: add(mus,s,bass(c[0]-24),.5*g)
        if i%4==2: add(mus,s,bass(c[2]-24),.35*g)
        if i%2==1:
            for n in c: add(mus,s,pluck(n,.3),.13*g)
        n=mel[i%len(mel)]
        if n is not None: add(mus,s,pluck(c[n%3]+12*(n//3)+12),.3*g)
        if drum:
            if i%4==0: add(mus,s,kick(),.7*g)
            if i%4==2: add(mus,s,clap,.35*g)
            add(mus,s,hat,.25*g)
        i+=1
if turn>.5: loop(.0,turn-.1,104,[(57,60,64),(57,60,64),(53,57,60),(52,56,59)],[0,None,2,None,1,None,0,2,3,None,2,None,1,None,None,None],1,False)
loop(turn,D-.35,122,[(60,64,67),(55,59,62),(57,60,64),(53,57,60)],[2,None,3,2,4,None,3,None,5,None,4,3,2,None,3,None],1,True)
# bruitages
whoosh=noise(.26,700,5000)*np.sin(np.pi*np.linspace(0,1,int(.26*sr)))**2
def thud(): x=T(.3); return np.sin(2*np.pi*70*x)*np.exp(-x*16)+.5*np.pad(clap,(0,len(x)-len(clap)))
def ding(n=88): x=T(.7); return (np.sin(2*np.pi*f(n)*x)+.5*np.sin(2*np.pi*f(n+7)*x))*np.exp(-x*7)
def quack(): x=T(.17); p=np.cumsum(420-900*x)/sr; return np.tanh(3*np.sin(2*np.pi*p))*np.sin(np.pi*x/.17)*(1+.4*np.sin(2*np.pi*70*x))
def crowd(d,g=1):
    y=np.zeros(int(d*sr)); 
    for _ in range(26):
        c=rng.uniform(280,1100); y+=noise(d,c*.93,c*1.07)*(.55+.45*np.sin(2*np.pi*rng.uniform(1.5,4)*T(d)+rng.uniform(0,6)))
    y/=np.abs(y).max(); e=np.minimum(1,np.minimum(T(d)*5,(d-T(d))*5)); return y*e*g
def siren(d): x=T(d); fr=np.where((x*2)%2<1,435,580); return np.sin(2*np.pi*np.cumsum(fr)/sr)*np.minimum(1,np.minimum(x*6,(d-x)*4))
for m in meta[1:]: add(fx,m['s']-.2,whoosh,.22/np.abs(whoosh).max())
norm=lambda x:x/np.abs(x).max()
def glisse(d,f0,f1,k=1.): x=T(d); fr=f0+(f1-f0)*(x/d)**k; return np.sin(2*np.pi*np.cumsum(fr)/sr)
def env(d,a=.02,r=.1): x=T(d); return np.minimum(1,np.minimum(x/a,(d-x)/r))
def pet(d=.5): x=T(d); fr=95-35*x/d+14*np.sin(2*np.pi*9*x); y=np.tanh(4*np.sin(2*np.pi*np.cumsum(fr)/sr))*(.6+.4*np.sin(2*np.pi*23*x)); return sosfilt(butter(2,[70,900],'band',fs=sr,output='sos'),y)*env(d,.02,.12)
def boum(d=1.3): x=T(d); return norm(noise(d,35,400)*np.exp(-x*3.2)+.8*np.sin(2*np.pi*55*x)*np.exp(-x*5)*8)
def grelots(d=1.2):
    y=np.zeros(int((d+.3)*sr))
    for i in range(int(d*7)):
        x=T(.16); q=sum(np.sin(2*np.pi*h*x) for h in(4300,5200,6700))*np.exp(-x*26); j=int(i/7*sr); y[j:j+len(q)]+=q*(1 if i%2==0 else .6)
    return norm(y)
def moteur(d=1.5): x=T(d); return norm(np.tanh(3*np.sin(2*np.pi*np.cumsum(62+18*x/d+5*np.sin(2*np.pi*5*x))/sr))*(.7+.3*np.sin(2*np.pi*22*x)))*env(d,.15,.3)
def sifflet(d=.45): x=T(d); return np.sin(2*np.pi*np.cumsum(2700+130*np.sign(np.sin(2*np.pi*32*x)))/sr)*env(d,.01,.06)
def trombone():
    return np.concatenate([norm(np.tanh(2*glisse(d,a,b))*env(d,.03,.07)) for d,a,b in((.26,233,228),(.26,220,215),(.26,208,203),(.75,196,170))])
def pop(): x=T(.09); return np.sin(2*np.pi*(380*x+3200*x*x))*np.exp(-x*30)
def vent(d=2.5): x=T(d); return norm(noise(d,250,900)*(.6+.4*np.sin(2*np.pi*.6*x)))*env(d,.5,.5)
def clavier(d=.9):
    y=np.zeros(int(d*sr)+4000)
    for i in range(int(d*11)): q=noise(.03,1500,6000)*np.exp(-T(.03)*150); j=int((i/11+rng.uniform(0,.03))*sr); y[j:j+len(q)]+=q
    return norm(y)
def ronfle(): x=T(1.3); return norm(noise(1.3,80,420)*(.5+.5*np.sign(np.sin(2*np.pi*27*x)))*np.sin(np.pi*x/1.3)**2)
def crac(d=.6): y=noise(d,300,5000); return norm(y*(rng.random(len(y))>.985).astype(float)+.25*y*np.exp(-T(d)*9))*np.exp(-T(d)*4)
def rire(d=1.4):
    y=np.zeros(int((d+.4)*sr))
    for v_ in range(5):
        b=rng.uniform(190,390); o=rng.uniform(0,.12)
        for i in range(int(d/.17)):
            x=T(.11); q=np.tanh(2*np.sin(2*np.pi*(b*(1.15-.04*i))*x))*np.sin(np.pi*x/.11); j=int((o+i*.17)*sr); y[j:j+len(q)]+=q
    return norm(sosfilt(butter(2,[300,2200],'band',fs=sr,output='sos'),y))
def pleurs(d=1.1): x=T(d); return norm(np.tanh(1.5*np.sin(2*np.pi*np.cumsum(520-130*x/d+28*np.sin(2*np.pi*6*x))/sr)))*env(d,.08,.3)
def eternue(): return norm(np.concatenate([glisse(.28,260,480)*env(.28,.05,.05)*.5,noise(.35,700,6000)*np.exp(-T(.35)*9)]))
def tir(): return norm(noise(.35,120,3500)*np.exp(-T(.35)*16))
def rafale(n=7):
    y=np.zeros(int((n*.095+.4)*sr))
    for i in range(n): q=tir(); j=int(i*.095*sr); y[j:j+len(q)]+=q
    return norm(y)
def aboie(): x=T(.15); q=norm(np.tanh(3*np.sin(2*np.pi*np.cumsum(520-1500*x)/sr))*np.sin(np.pi*x/.15)); return np.concatenate([q,np.zeros(4000),q])
def phoque(): x=T(.3); return norm(np.tanh(4*np.sin(2*np.pi*np.cumsum(260+60*np.sin(np.pi*x/.3))/sr))*(.6+.4*np.sin(2*np.pi*38*x)))*env(.3,.03,.08)
def trinque(): x=T(.6); return sum(np.sin(2*np.pi*h*x)*np.exp(-x*k) for h,k in((2350,9),(3720,12),(5480,16)))/2
def fanfare():
    y=np.zeros(int(1.3*sr))
    for s_,n_,d_ in((0,67,.13),(.15,67,.13),(.3,67,.13),(.45,72,.7)): q=np.tanh(2*sum(np.sin(2*np.pi*f(n_+k)*T(d_)) for k in(0,4,7))/2)*env(d_,.02,.08); j=int(s_*sr); y[j:j+len(q)]+=q
    return norm(y)
def erreur(): return np.concatenate([np.tanh(2*np.sin(2*np.pi*165*T(.16)))*env(.16),np.zeros(1800),np.tanh(2*np.sin(2*np.pi*123*T(.34)))*env(.34)])
def demarrage():
    y=np.zeros(int(2*sr))
    for i,n_ in enumerate((75,82,80,87)): q=np.sin(2*np.pi*f(n_)*T(1))*np.exp(-T(1)*3); j=int(i*.17*sr); y[j:j+len(q)]+=q
    return norm(y)
def violon(d=2.2): x=T(d); return norm(sum(np.sin(2*np.pi*np.cumsum(h*(1+.006*np.sin(2*np.pi*5.5*x)))/sr)/k for k,h in((1,440),(2,880),(3,1320),(1.2,523),(1.2,659))))*env(d,.35,.5)
FX=dict(thud=thud,ding=ding,quack=quack,crowd=crowd,sirene=lambda d=1.5:siren(d),pet=pet,boum=boum,grelots=grelots,moteur=moteur,sifflet=sifflet,trombone=trombone,pop=pop,vent=vent,clavier=clavier,ronfle=ronfle,crac=crac,rire=rire,pleurs=pleurs,eternue=eternue,tir=tir,rafale=rafale,aboie=aboie,phoque=phoque,trinque=trinque,fanfare=fanfare,erreur=erreur,demarrage=demarrage,violon=violon,feu=lambda d=2.:norm(noise(d,900,6000)))
for n,t,g,*d in J['ev']:
    d=d[0] if d else None; add(fx,t,FX[n](d) if d else FX[n](),g)
mus=mus[:N]/np.abs(mus).max(); fx=fx[:N]
calme=np.ones(N)
for a,b in J['calme']: x=np.arange(N)/sr; calme*=1-.93*np.clip(np.minimum((x-a)/.12,(b-x)/.12),0,1)
env_=np.convolve(np.abs(v),np.ones(4410)/4410,'same'); duck=1-.45*np.clip(env_/.12,0,1)
fade=np.minimum(1,(D-np.arange(N)/sr)/.6)
mix=v*.9+mus*.24*duck*fade*calme+fx*.55*fade; sf.write('travail/mix.wav',np.tanh(mix*.9),sr)
subprocess.run(['ffmpeg','-v','error','-y','-i','travail/mix.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=8','-ar','48000','-ac','2',OUT],check=True)
print('bande-son : %.1f s'%D)
