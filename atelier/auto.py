"""Choisit la meilleure prise de chaque paragraphe -> montage.json (garde les réglages déjà présents : bords, silences, force)"""
import json,glob,os,re
P=json.load(open('textes.json')); C=json.load(open('montage.json')) if os.path.exists('montage.json') else {}
C.setdefault('accel',1.05); C.setdefault('silence',.16); C.setdefault('bords',{}); C.setdefault('ancres',{}); C.setdefault('fins_ancrees',[]); C.setdefault('force',{}); C.setdefault('silences',{})
C['prises']=[]
for i,(K,T) in enumerate(P):
    L=[]
    for f in glob.glob(f'prises/fabieng_*_{i}.mots.json'):
        s=int(f.split('_')[-2]); m=json.load(open(f)); n=sum(len(t.split()) for t in T)
        d=m['duree']; r=n/d   # mots par seconde, visé autour de 3,3 avec les pauses
        L.append((m['compris']*22+m.get('proba',0)*2+min(m['variation'],4.5)*.25-max(0,152-m['hauteur'])/12-max(0,m['hauteur']-172)/10-max(0,r-3.9)*1.5-max(0,2.7-r)*2-(6 if m.get('abrupt',0)>.2 else 0),s,m))
    L.sort(key=lambda x:x[0]); C['prises'].append(['fabieng',C['force'].get(str(i),L[-1][1])]); g=next(x for x in L if x[1]==C['prises'][-1][1]); print(i,'prise',g[1],'note %.1f/%d | %.0f%% | %.0f Hz | %s'%(g[0],len(L),100*g[2]['compris'],g[2]['hauteur'],g[2].get('entendu','')))
    if i<len(P)-1: C['silences'].setdefault(K[-1],.26)
json.dump(C,open('montage.json','w'),ensure_ascii=False,indent=1); print('prises :',[s for _,s in C['prises']])
