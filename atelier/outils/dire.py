"""Enregistre des prises de tout le texte. Chaque numéro donne une interprétation différente : en faire plusieurs, puis garder les meilleures.
usage : dire.py [voix] [rythme] [température] [numéros]     ex. : dire.py fabieng -0.6 0.75 41,42
  rythme : -0.4 à -0.6 = vif ; 0 = posé ; -2 = absurde    compter 3 à 4 minutes par prise -> prises/<voix>_<numéro>_<paragraphe>.wav"""
import sys,json,time,soundfile as sf
from kyutai import charge,dit
from base import MODELES
from textes import P
voix,rythme,temp,nums=(sys.argv[1:]+['fabieng','-0.6','0.75','41'][len(sys.argv)-1:])[:4]; m=charge(temp=float(temp),threads=2,pad=float(rythme))
for s in map(int,nums.split(',')):
    t=time.time(); o,sr=dit(m,[' '.join(T) for _,T in P],MODELES/f'kyutai/voix/{voix}.safetensors',cfg=2.0,seed=s,pad_between=0)
    for i,(a,w) in enumerate(o): sf.write(f'prises/{voix}_{s}_{i}.wav',a,sr); json.dump(w,open(f'prises/{voix}_{s}_{i}.json','w'),ensure_ascii=False)
    print('prise',s,': %.0f s de voix, calculée en %.0f s'%(sum(len(a) for a,_ in o)/sr,time.time()-t),flush=True)
