"""Naturel d'une voix (note automatique DistillMOS sur 5) et hauteur. usage : naturel.py prises/fabieng_41_*.wav   (au-dessus de 4 : bien)"""
import base,sys,io,contextlib,warnings,torch,numpy as np,librosa; warnings.filterwarnings('ignore'); torch.set_num_threads(4)
import distillmos
from hauteur import resume
with contextlib.redirect_stdout(io.StringIO()): m=distillmos.ConvTransformerSQAModel(); m.eval()
for p in sys.argv[1:]:
    y,_=librosa.load(p,sr=16000); L=[y[i:i+16000*6] for i in range(0,max(1,len(y)-16000*3),16000*5)]
    with torch.no_grad(): v=[float(m(torch.from_numpy(z/np.abs(z).max()*.8)[None].float())) for z in L]
    r=resume(p); print('%-24s naturel %.2f (pire passage %.2f) | %3.0f Hz, variation %.1f demi-tons'%(p.split('/')[-1],np.mean(v),min(v),r['med'],r['st']),flush=True)
