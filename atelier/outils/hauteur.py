"""hauteur de voix robuste à un fond grave : passe-bande 230-2600 Hz, autocorrélation normalisée (fondamentale absente tolérée)"""
import base,sys,numpy as np,librosa,warnings; warnings.filterwarnings('ignore')
from scipy.signal import butter,sosfiltfilt
SOS=butter(6,[230,2600],'band',fs=16000,output='sos')
def analyse(y,sr=16000,th=.55):
    y=sosfiltfilt(SOS,y); N=800;H=160   # 50 ms / 10 ms
    F=librosa.util.frame(y,frame_length=N,hop_length=H).T*np.hanning(N); e=np.sqrt((F**2).mean(1)); act=e>np.percentile(e,95)*.12
    S=np.fft.rfft(F,4096); 
    # autocorrélation du spectre aplati (blanchi) : limite l'influence des formants
    P=np.abs(S)**2; env=np.apply_along_axis(lambda c:np.convolve(c,np.ones(121)/121,'same'),1,P)+1e-12; W=P/env; f=np.fft.rfftfreq(4096,1/sr); W[:,(f<230)|(f>2600)]=0
    ac=np.fft.irfft(W,4096); ac=ac/(ac[:,:1]+1e-12); w=np.fft.irfft(np.abs(np.fft.rfft(np.hanning(N),4096))**2); w=w/w[0]; ac=ac/np.maximum(w[None,:],.2)
    lo,hi=int(sr/420),int(sr/70); A=ac[:,lo:hi]; best=A.max(1); out=np.full(len(A),np.nan)
    for i in np.where(act)[0]:
        if best[i]<th: continue
        # plus petit retard dont le pic vaut >=88% du maximum (évite l'octave inférieure)
        a=A[i]; pk=np.where((a[1:-1]>a[:-2])&(a[1:-1]>=a[2:])&(a[1:-1]>=.88*best[i]))[0]+1
        if len(pk): out[i]=sr/(pk[0]+lo)
    return out,act,H/sr
def resume(p,**k):
    y,_=librosa.load(p,sr=16000,**k); f,act,h=analyse(y); v=f[~np.isnan(f)]; m=np.median(v); v=v[(v>m/1.9)&(v<m*1.9)]; st=12*np.log2(v/np.median(v))
    # parole = trames actives, trous <0,18 s comblés
    a=act.copy(); g=0
    idx=np.where(a)[0]
    for x,z in zip(idx[:-1],idx[1:]):
        if z-x<18: a[x:z]=True
    return dict(med=np.median(v),p10=np.percentile(v,10),p90=np.percentile(v,90),st=st.std(),plage=np.percentile(st,95)-np.percentile(st,5),parole=a.sum()*h,n=len(v),dur=len(y)/16000)
if __name__=='__main__':
    for p in sys.argv[1:]:
        r=resume(p); print('%-26s médiane %3.0f Hz (10-90%% : %3.0f-%3.0f) | variation %.1f demi-tons, plage %.0f | parole %.1f s sur %.1f s'%(p,r['med'],r['p10'],r['p90'],r['st'],r['plage'],r['parole'],r['dur']))
