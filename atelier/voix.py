"""voix.py seeds vids threads : prises en série, un seul chargement du modèle"""
import sys,os,json,time
sys.path.insert(0,'outils'); ROOT=os.path.dirname(os.path.abspath(__file__)); os.environ['VID']=ROOT+'/v/01'
import soundfile as sf
from kyutai import charge,dit
from base import MODELES
jobs=[j.split(':') for j in sys.argv[1].split(',')]; m=charge(temp=.75,threads=int(sys.argv[2]),pad=-.5)
for n,s in jobs:
    V=f'{ROOT}/v/{n}'; T=[' '.join(l.split('|',1)[1].strip() for l in b.strip().split('\n')) for b in open(V+'/texte.txt').read().strip().split('\n\n')]
    if os.path.exists(f'{V}/prises/fabieng_{s}_{len(T)-1}.json'): continue
    t=time.time(); o,sr=dit(m,T,MODELES/'kyutai/voix/fabieng.safetensors',cfg=2.0,seed=int(s),pad_between=0)
    for i,(a,w) in enumerate(o): sf.write(f'{V}/prises/fabieng_{s}_{i}.wav',a,sr); json.dump(w,open(f'{V}/prises/fabieng_{s}_{i}.json','w'),ensure_ascii=False)
    print(n,s,'%.0f s de voix en %.0f s'%(sum(len(a) for a,_ in o)/sr,time.time()-t),flush=True)
