"""Contrôle des coupes : chaque phrase montée est retranscrite seule. Un mot rogné ou un reste de la phrase voisine saute aux yeux.
usage : phrases.py      (lit travail/voix.wav)"""
import json,librosa,numpy as np,warnings; warnings.filterwarnings('ignore')
from base import whisper
M=json.load(open('scenes/meta.json')); y,_=librosa.load('travail/voix.wav',sr=16000); w=whisper(2)
for i,m in enumerate(M):
    fin=M[i+1]['s'] if i<len(M)-1 else m['e']+.8; z=y[int(m['s']*16000):int(min(fin-.005,m['e']+.12)*16000)]; z=np.concatenate([np.zeros(6400),z,np.zeros(9600)]).astype('float32')
    r=' '.join(g.text.strip() for g in w.transcribe(z,language='fr',beam_size=4,condition_on_previous_text=False)[0]); print('%02d %-13s %s   <- %s'%(i,m['k'],r,m['text']),flush=True)
