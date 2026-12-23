import os
"""Note des prises : mots compris, hauteur, mélodie. Écrit aussi l'heure de chaque mot (<prise>.mots.json), dont montage.py a besoin.
usage : choisir.py fabieng 41,42      puis reporter les meilleures dans montage.json"""
import sys,re,json,difflib,librosa,warnings; warnings.filterwarnings('ignore')
from base import cle,whisper,entendus,aligne
from textes import P
from hauteur import resume
import glob
voix='fabieng'; nums=sorted({int(x.split('_')[-2]) for x in glob.glob('prises/fabieng_*_?.json')}); NOTES={}; m=whisper(4)
liste=lambda t:[cle(w) for w in t.split() if cle(w)]
for i,(_,T) in enumerate(P):
    for s in nums:
        f=f'prises/{voix}_{s}_{i}'
        import os
        if not os.path.exists(f+'.wav'): continue
        if os.path.exists(f+'.mots.json'): r=json.load(open(f+'.mots.json')); NOTES[i,s]=r; continue
        y,_=librosa.load(f+'.wav',sr=16000); g=list(m.transcribe(y,language='fr',beam_size=2,word_timestamps=True)[0])
        a,b=liste(re.sub(r'<[^>]*>',' ',' '.join(T))),liste(' '.join(x.text for x in g)); S=difflib.SequenceMatcher(None,a,b,autojunk=False); q=resume(f+'.wav')
        ec=[(' '.join(a[x1:x2]),' '.join(b[y1:y2])) for o,x1,x2,y1,y2 in S.get_opcodes() if o!='equal']
        json.dump(dict(mots=[[w.word.strip(),w.start,w.end] for x in g for w in x.words],compris=round(S.ratio(),3),ecarts=ec,hauteur=round(float(q['med']),1),variation=round(float(q['st']),2),duree=round(len(y)/16000,2)),open(f+'.mots.json','w'),ensure_ascii=False)
        print('paragraphe %d prise %d : %3.0f %% des mots | %3.0f Hz, variation %.1f demi-tons | %.1f s %s'%(i,s,100*S.ratio(),q['med'],q['st'],len(y)/16000,ec or ''),flush=True)
    A=liste(' '.join(T))
    for s in nums:
        if not os.path.exists(f'prises/{voix}_{s}_{i}.wav'): continue
        NOTES[i,s]=json.load(open(f'prises/{voix}_{s}_{i}.mots.json')); r=NOTES[i,s]; B=[w for w,_ in entendus(r['mots'])]; al=aligne(A,B); r['compris']=round(sum(x for *_,x in al)/max(len(A),len(B)),3); vu={a_ for a_,_,x in al if x>.8}; r['ecarts']=[w for q,w in enumerate(A) if q not in vu]
# meilleure prise par paragraphe : tous les mots d'abord, puis mélodie et hauteur proches de la voix de référence (157 Hz, 4 demi-tons), et débit vif
prises=[]
for i,(_,T) in enumerate(P):
    n=len(liste(' '.join(T))); note=lambda s:(lambda r:-9*max(0,.985-r['compris'])*3-abs(r['hauteur']-157)/45-max(0,3.8-r['variation'])*.35-abs(n/r['duree']-3.1)*.25)(NOTES[i,s])
    b=max([s for s in nums if (i,s) in NOTES],key=note); prises.append([voix,b]); r=NOTES[i,b]; print('-> par.',i,'prise',b,'%.0f%% %dHz %.1fdt %.1fs'%(100*r['compris'],r['hauteur'],r['variation'],r['duree']),r['ecarts'] or '')
C=json.load(open('montage.json')) if os.path.exists('montage.json') else dict(accel=1.05,silence=.15,silences={},bords={},ancres={},fins_ancrees=[])
C['notes']=[round(NOTES[i,b]['compris'],3) for i,(_,b) in enumerate(prises)]; C['prises']=prises; C['accels']=[round(min(1.11,max(1.03,1.05*152/NOTES[i,b]['hauteur'])),3) for i,(_,b) in enumerate(prises)]; json.dump(C,open('montage.json','w'),ensure_ascii=False)
