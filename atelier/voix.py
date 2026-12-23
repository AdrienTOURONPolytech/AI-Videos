"""voix.py slug prise0 copies [paragraphes] : prises en un seul lot (moteur accéléré), puis transcription, alignement et notes"""
import sys,os,json,time,soundfile as sf,difflib
W=os.path.dirname(os.path.abspath(__file__)); g,N0,C=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); sys.path[:0]=[W,f'{W}/{g}/outils']
from kyutai import charge,dit
from base import MODELES,cle,whisper
from rapide import accelere
from lis import compris
import numpy as np
P=json.load(open(f'{W}/{g}/textes.json')); I=[int(x) for x in sys.argv[4].split(',')] if len(sys.argv)>4 else range(len(P)); J=[(c,i) for c in range(C) for i in I]
m=accelere(charge(temp=.7,threads=4,pad=-.4)); m.max_gen_length=320; t=time.time()
o,sr=dit(m,['<break time="0.4s"/> '+' '.join(P[i][1]) for _,i in J],MODELES/'kyutai/voix/fabieng.safetensors',cfg=2.0,seed=N0,pad_between=0); print('voix : %.0f s'%(time.time()-t),flush=True)
import librosa
from hauteur import resume
from faster_whisper.tokenizer import Tokenizer
from faster_whisper.audio import pad_or_trim
w=whisper(4); tk=Tokenizer(w.hf_tokenizer,True,task='transcribe',language='fr')
for (c,i),(a,mots) in zip(J,o):
    f=f'{W}/{g}/prises/fabieng_{N0+c}_{i}'; sf.write(f+'.wav',a,sr); json.dump(mots,open(f+'.json','w'),ensure_ascii=False); T=' '.join(P[i][1]); y,_=librosa.load(f+'.wav',sr=16000)
    x=w.feature_extractor(y)[...,:-1]; r=w.find_alignment(tk,[tk.encode(' '+T)],w.encode(pad_or_trim(x,3000)),min(x.shape[-1],3000))[0]; tr=' '.join(s.text for s in w.transcribe(y,language='fr',beam_size=2,without_timestamps=True)[0]); q=resume(f+'.wav')
    h=320; e=[np.sqrt(np.mean(y[k:k+h]**2)) for k in range(0,len(y)-h,h)]
    d=dict(mots=[[z['word'].strip(),float(z['start']),float(z['end'])] for z in r],compris=round(compris(T,tr),3),proba=float(sum(z['probability'] for z in r)/len(r)),entendu=tr,hauteur=round(float(q['med']),1),variation=round(float(q['st']),2),duree=round(len(y)/16000,2),abrupt=round(float(e[0]/np.percentile(e,95)),2),note=1)
    json.dump(d,open(f+'.mots.json','w'),ensure_ascii=False); print(i,N0+c,d['compris'],d['hauteur'],'Hz',d['duree'],'s abrupt',d['abrupt'],'' if d['compris']>.97 else tr[:200],flush=True)
