"""rattrapage.py seeds seuil threads vids... : nouvelles prises des seuls paragraphes mal compris ou trop graves"""
import sys,os,json,time,glob
sys.path.insert(0,'outils'); ROOT=os.path.dirname(os.path.abspath(__file__)); os.environ['VID']=ROOT+'/v/01'
import soundfile as sf
from kyutai import charge,dit
from base import MODELES
seeds,seuil,th=[int(x) for x in sys.argv[1].split(',')],float(sys.argv[2]),int(sys.argv[3]); L=[]
for n in sys.argv[4:]:
    V=f'{ROOT}/v/{n}'; C=json.load(open(V+'/montage.json')); T=[' '.join(l.split('|',1)[1].strip() for l in b.strip().split('\n')) for b in open(V+'/texte.txt').read().strip().split('\n\n')]
    for i,(c,(v,s)) in enumerate(zip(C['notes'],C['prises'])):
        h=json.load(open(f'{V}/prises/{v}_{s}_{i}.mots.json'))['hauteur']
        if c<seuil or h<126: L.append((V,i,T[i]))
print(len(L),'paragraphes',flush=True); m=charge(temp=.75,threads=th,pad=-.5)
for s in seeds:
    for a in range(0,len(L),8):
        B=L[a:a+8]; t=time.time(); o,sr=dit(m,[x for *_,x in B],MODELES/'kyutai/voix/fabieng.safetensors',cfg=2.0,seed=s,pad_between=0)
        for (V,i,_),(y,w) in zip(B,o): sf.write(f'{V}/prises/fabieng_{s}_{i}.wav',y,sr); json.dump(w,open(f'{V}/prises/fabieng_{s}_{i}.json','w'),ensure_ascii=False)
        print(s,a,'%.0f s'%(time.time()-t),flush=True)
