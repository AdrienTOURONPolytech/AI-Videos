"""Dessine le son autour de chaque début (vert) et fin (rouge) de phrase, dans les prises d'origine -> travail/controle/bords_1.png et bords_2.png
Un « ch », un « t » ou un « k » final qui dépasse la ligne rouge est coupé : corriger « bords » dans montage.json."""
import base,json,os,numpy as np,soundfile as sf,librosa,matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
C=json.load(open('montage.json')); B=json.load(open('travail/bords.json')); Y=[]; os.makedirs('travail/controle',exist_ok=True)
for i,(v,s) in enumerate(C['prises']):
    y,r=sf.read(f'prises/{v}_{s}_{i}.wav'); y=librosa.resample(y.astype('float32'),orig_sr=r*C['accel'],target_sr=16000); Y.append((librosa.amplitude_to_db(np.abs(librosa.stft(y,n_fft=512,win_length=256,hop_length=40)),ref=np.max),len(y)/16000))
moitie=(len(B)+1)//2
for page,L in enumerate((B[:moitie],B[moitie:]),1):
    c_=(len(L)+1)//2; fig,ax=plt.subplots(4,c_,figsize=(2.75*c_,11),squeeze=False)
    for a in ax.flat: a.axis('off')
    for q,(k,i,s0,s1,l0,l1) in enumerate(L):
        S,D=Y[i]
        for r,(u,col,t) in enumerate([(s0,'lime','début '),(s1,'red','fin ')]):
            A=ax[2*(q//c_)+r,q%c_]; A.axis('on'); x0,x1=max(0,u-.42),min(D,u+.42); A.imshow(S[:,int(x0*400):int(x1*400)],origin='lower',aspect='auto',extent=[x0-u,x1-u,0,8000],vmin=-68,vmax=0,cmap='magma'); A.set_xlim(-.42,.42); A.axvline(0,color=col,lw=1.3); A.set_title(t+k+(' (lié)' if (l0,l1)[r] else ''),fontsize=9); A.tick_params(labelsize=6); A.set_facecolor('#334')
    plt.tight_layout(); plt.savefig(f'travail/controle/bords_{page}.png',dpi=62); plt.close()
print('travail/controle/bords_1.png, bords_2.png')
