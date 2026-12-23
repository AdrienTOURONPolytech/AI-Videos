"""Bande-son : voix + musique et bruitages synthétisés. Lit travail/voix.wav, scenes/meta.json et travail/sons.json (musique : « nom » ou « début+fin »)."""
import base,json,os,sys,numpy as np,soundfile as sf,subprocess
sys.path.insert(0,os.path.abspath('../commun')); from bruits import SON,noise; import musique as MU
meta=json.load(open('scenes/meta.json')); C=json.load(open('travail/sons.json')); sr=44100
D=meta[-1]['e']+.9; N=int(D*sr); v=sf.read('travail/voix.wav')[0][:N]; v=np.pad(v,(0,N-len(v))); v/=np.abs(v).max()
T=lambda d:np.arange(int(d*sr))/sr; mus=np.zeros(N+4*sr); fx=np.zeros(N+4*sr)
def add(b,s,x,g=1):
    i=max(0,int(s*sr))
    if i<N: n=min(len(x),len(b)-i); b[i:i+n]+=x[:n]*g
f=lambda n:440*2**((n-69)/12)
def pluck(n,d=.5): x=T(d); return (np.sin(2*np.pi*f(n)*x)+.45*np.sin(4*np.pi*f(n)*x)*np.exp(-x*9)+.2*np.sin(8*np.pi*f(n)*x)*np.exp(-x*22))*np.exp(-x*8)*np.minimum(1,x*400)
def bass(n,d=.32): x=T(d); return np.tanh(1.6*np.sin(2*np.pi*f(n)*x))*np.exp(-x*5)*np.minimum(1,x*300)
def kick(): x=T(.22); return np.sin(2*np.pi*(48*x+22*(1-np.exp(-x*28))/7))*np.exp(-x*17)
def loop(a,b,bpm,chords,mel,g,drum):
    q=60/bpm/2; i=0; hat=noise(.05,6000,12000)*np.exp(-T(.05)*80); clap=noise(.14,900,4500)*np.exp(-T(.14)*28)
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
tour,chute=C['tour'],C['chute']; nom=C.get('musique') or 'defaut'
if nom=='defaut':
    loop(0,tour-.05,104,[(57,60,64),(57,60,64),(53,57,60),(52,56,59)],[0,None,2,None,1,None,0,2,3,None,2,None,1,None,None,None],1,False)
    loop(tour,D-.35,122,[(60,64,67),(55,59,62),(57,60,64),(53,57,60)],[2,None,3,2,4,None,3,None,5,None,4,3,2,None,3,None],1,True); mus/=np.abs(mus).max()
else:
    a,_,b=nom.partition('+'); b=b or a
    if tour>1: add(mus,0,MU.joue(a,0,tour-.05,0),.85)
    add(mus,tour if tour>1 else 0,MU.joue(b,tour if tour>1 else 0,D-.35,1),.95)
whoosh=noise(.26,700,5000)*np.sin(np.pi*np.linspace(0,1,int(.26*sr)))**2
for m in meta[1:]: add(fx,m['s']-.2,whoosh,.22/np.abs(whoosh).max())
for s in C['sons']: add(fx,s[0],np.asarray(SON[s[1]](s[3] if len(s)>3 and s[3] else 0)),s[2] if len(s)>2 and s[2] else 1)
if chute is not None: mus[int(chute*sr):int((chute+.35)*sr)]*=.2
mus=mus[:N]; fx=fx[:N]; t=np.arange(N)/sr; calme=np.ones(N)
for a,b in C.get('calme') or []: calme*=1-.96*np.clip(np.minimum((t-a)/.1,(b-t)/.1),0,1)   # plans sans musique
env=np.convolve(np.abs(v),np.ones(4410)/4410,'same'); duck=1-.45*np.clip(env/.12,0,1); fade=np.minimum(1,(D-t)/.6)
duckfx=1-.62*np.clip(env/.12,0,1)   # les bruitages s'effacent nettement sous la voix
if __name__=='__main__':
    mix=v*.9+mus*.24*duck*fade*calme+fx*.55*duckfx*fade; sf.write('travail/mix.wav',np.tanh(mix*.9),sr)
    subprocess.run(['ffmpeg','-v','error','-y','-i','travail/mix.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=8','-ar','48000','-ac','2','travail/bande_son.wav'],check=True)
    r=lambda y:float(np.sqrt(np.mean(y**2))); print('bande-son : %.1f s | musique %s, niveau %.3f'%(D,nom,r(mus)))
