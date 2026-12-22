"""Compare l'heure d'affichage de chaque sous-titre à l'heure où le mot est entendu dans la vidéo finie. usage : synchro.py travail/video.mp4"""
import sys,json,subprocess,difflib,librosa,numpy as np,warnings; warnings.filterwarnings('ignore')
from base import cle,whisper,HOMOPHONES
subprocess.run(['ffmpeg','-v','error','-y','-i',sys.argv[1],'-vn','-ac','1','-ar','16000','travail/ecoute.wav'],check=True)
A=[(cle(w),t-.03) for m in json.load(open('scenes/meta.json')) for w,t in m['words']]; y,_=librosa.load('travail/ecoute.wav',sr=16000); B=[]   # un sous-titre s'affiche 0,03 s avant son mot
for g in whisper().transcribe(y,language='fr',word_timestamps=True,beam_size=2)[0]:
    for w in g.words:
        if w.word.strip()[:1] in "'-’" and B: B[-1][0]+=cle(w.word)
        elif cle(w.word): B.append([HOMOPHONES.get(cle(w.word),cle(w.word)),w.start])
S=difflib.SequenceMatcher(None,[a for a,_ in A],[b for b,_ in B],autojunk=False); D=[(A[b.a+q][1]-B[b.b+q][1],*A[b.a+q]) for b in S.get_matching_blocks() for q in range(b.size)]; d=np.array([x[0] for x in D])
print('sous-titres : %d mots retrouvés sur %d | décalage médian %+.2f s | 90 %% des mots à moins de %.2f s'%(len(D),len(A),np.median(d),np.percentile(abs(d),90)))
print('  plus grands décalages :',[(w,round(t,1),round(float(x),2)) for x,w,t in sorted(D,key=lambda z:-abs(z[0]))[:4]])
print('  entendus autrement :',[(' '.join(a for a,_ in A[i:j]),' '.join(b for b,_ in B[k:l])) for o,i,j,k,l in S.get_opcodes() if o!='equal'])
