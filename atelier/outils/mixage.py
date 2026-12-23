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
st={m['k']:m['s'] for m in meta}; W={m['k']:np.array(m['w']) for m in meta}
def at(k,o):  # o : instant dans le rythme d'origine du plan (rythme_origine.json), compté depuis le début de la phrase
    n0=st[k]-.09 if k!=meta[0]['k'] else 0; return n0+np.interp(o+.09,W[k][:,1],W[k][:,0])
turn=st['melenchon']-.09; fall=st['chute']-.09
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
loop(.0,fall,104,[(57,60,64),(57,60,64),(53,57,60),(52,56,59)],[0,None,2,None,1,None,0,2,3,None,2,None,1,None,None,None],1,False)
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
dur=lambda k:(meta[[m['k'] for m in meta].index(k)+1]['s']-st[k]) if k!='fin' else D-st[k]
for k,g in dict(manifestants=.2,marche=.24,crs=.16,mamies=.26,deputes=.22,melenchon=.16,hopital=.14,fin=.3).items(): add(fx,st[k]-.09,crowd(dur(k)),g)
add(fx,st['crs'],siren(2.6),.05)
for o,g in((1.69,.8),(2.1,.5),(2.6,.5)): add(fx,at('crs',o),thud(),g)
rum=noise(1.6,40,220)*np.exp(-T(1.6)*2.2); add(fx,at('chute',.35),rum,.9/np.abs(rum).max()); add(fx,at('chute',.75),thud(),.9)
for k,o in dict(pates=.35,marche=2.0,deputes=2.2,riches=.9,hopital=1.0,prix=.98,smic=.6).items(): add(fx,at(k,o-.09),thud(),.5)
for i in range(6): add(fx,at('riches',1.2+i*.14),ding(90+i%3*2),.09)
for i,k in enumerate(['hopital','smic','retraite','cantine']): add(fx,st[k]+.05,ding(84+2*i),.14)
for o in[.15,.42,1.7,1.95,2.7,3.1]: add(fx,at('canards',o),quack(),.13)
fc=noise(dur('poubelle'),900,6000); fc*=(rng.random(len(fc))>.9985).astype(float)*0+.35; add(fx,st['poubelle'],fc/np.abs(fc).max(),.05)
mus=mus[:N]/np.abs(mus).max(); fx=fx[:N]
env=np.convolve(np.abs(v),np.ones(4410)/4410,'same'); duck=1-.45*np.clip(env/.12,0,1)
fade=np.minimum(1,(D-np.arange(N)/sr)/.6)
mix=v*.9+mus*.24*duck*fade+fx*.55*fade; sf.write('travail/mix.wav',np.tanh(mix*.9),sr)
subprocess.run(['ffmpeg','-v','error','-y','-i','travail/mix.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=8','-ar','48000','-ac','2',OUT],check=True)
print('bande-son : %.1f s'%D)
