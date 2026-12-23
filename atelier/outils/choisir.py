"""Note des prises : mots compris, hauteur, mélodie. Écrit aussi l'heure de chaque mot (<prise>.mots.json), dont montage.py a besoin.
usage : choisir.py fabieng 41,42      puis reporter les meilleures dans montage.json"""
import os,sys,re,json,difflib,librosa,warnings; warnings.filterwarnings('ignore')
from base import cle,whisper,HOMOPHONES
from textes import P
from hauteur import resume
voix,nums=sys.argv[1],list(map(int,sys.argv[2].split(','))); m=whisper(2)
liste=lambda t:[HOMOPHONES.get(cle(w),cle(w)) for w in t.replace('-',' ').split() if cle(w)]
for i,(_,T) in enumerate(P):
    for s in nums:
        f=f'prises/{voix}_{s}_{i}'
        if os.path.exists(f+'.mots.json'): continue
        y,_=librosa.load(f+'.wav',sr=16000); g=list(m.transcribe(y,language='fr',beam_size=2,word_timestamps=True)[0])
        a,b=liste(re.sub(r'<[^>]*>',' ',' '.join(T))),liste(' '.join(x.text for x in g)); S=difflib.SequenceMatcher(None,a,b,autojunk=False); q=resume(f+'.wav')
        ec=[(' '.join(a[x1:x2]),' '.join(b[y1:y2])) for o,x1,x2,y1,y2 in S.get_opcodes() if o!='equal']
        json.dump(dict(mots=[[w.word.strip(),w.start,w.end] for x in g for w in x.words],compris=round(S.ratio(),3),ecarts=ec,hauteur=round(float(q['med']),1),variation=round(float(q['st']),2),duree=round(len(y)/16000,2)),open(f+'.mots.json','w'),ensure_ascii=False)
        print('paragraphe %d prise %d : %3.0f %% des mots | %3.0f Hz, variation %.1f demi-tons | %.1f s %s'%(i,s,100*S.ratio(),q['med'],q['st'],len(y)/16000,ec or ''),flush=True)
