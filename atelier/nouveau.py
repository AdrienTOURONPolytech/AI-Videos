"""nouveau.py NN [NN...] : crée le dossier d'une vidéo (NN-slug/) à partir du bloc @NN-slug de textes/*.txt"""
import re,json,os,sys,glob
W=os.path.dirname(os.path.abspath(__file__)); os.chdir(W); B={}
for f in glob.glob('textes/*.txt'):
    for b in open(f).read().lstrip('@').split('\n@'): B[b[:2]]=b
for n in sys.argv[1:]:
    tete,corps=B[n].split('\n\n',1); slug,theme,titre,_,musique,tournant=tete.split('\n')[0].split('|'); P=[]
    for par in corps.strip().split('\n\n'): L=[l.split(': ',1) for l in par.strip().split('\n')]; P.append([[k for k,_ in L],[t for _,t in L]])
    ks=[k for K,_ in P for k in K]; assert len(set(ks))==len(ks),'clé en double'
    for d in ('outils','scenes','prises','travail/images','travail/controle'): os.makedirs(f'{slug}/{d}',exist_ok=True)
    json.dump(P,open(f'{slug}/textes.json','w'),ensure_ascii=False); json.dump([[k,t] for K,T in P for k,t in zip(K,T)],open(f'{slug}/script.json','w'),ensure_ascii=False)
    for o in glob.glob('outils/*')+glob.glob('base/*'):
        d=f"{slug}/{'outils' if o.startswith('outils') else 'scenes'}/{os.path.basename(o)}"
        if os.path.isfile(o) and not os.path.lexists(d): os.link(o,d)
    if not os.path.exists(f'src/{n}.js'): print(f"à écrire : src/{n}.js, qui commence par  export const CFG={{turn:'{tournant}',musique:'{musique}'}};  puis  export const SHOTS={{…}}")
    print(slug,'|',titre,'|',len(P),'paragraphes,',len(ks),'plans :',' '.join(ks))
