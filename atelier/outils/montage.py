"""Monte la narration : découpe les prises choisies phrase par phrase, resserre les pauses et cale les plans dessus.
Lit montage.json, script.json, prises/ ; écrit scenes/meta.json, travail/voix_brute.wav et travail/bords.json.

montage.json
  accel         lecture accélérée (1.05 = 5 % plus vite et un peu plus aigu, sans déformer la voix)
  prises        pour chaque paragraphe de textes.py : [voix, numéro de prise]
  silence(s)    pause après une phrase, en secondes (valeur générale, puis par plan)
  bords         retouches relevées avec bords.py, par plan : [décalage du début, décalage de la fin ou nom du plan
                suivant sur lequel la caler, traîne posée dans la pause, fondu de fin]. À refaire si on change de prise.
  ancres        mots sur lesquels les gestes du plan doivent tomber
  fins_ancrees  plans dont la dernière image doit tomber sur la fin de la phrase
"""
import base,json,re,difflib
import numpy as np,soundfile as sf,librosa
from base import cle,HOMOPHONES
from textes import P
C=json.load(open('montage.json')); ACC=C['accel']; SR=44100; S=dict(json.load(open('script.json')))

def plages(m):
    """suites de True : [(premier, dernier+1)]"""
    b=np.flatnonzero(np.diff(np.concatenate([[0],np.asarray(m,int),[0]]))); return [(int(x),int(z)) for x,z in zip(b[::2],b[1::2])]
def niveau(y,trame,pas): return librosa.feature.rms(y=y,frame_length=trame,hop_length=pas)[0]

# 1. heure de chaque mot dans chaque paragraphe
phrases=[]
for i,(voix,s) in enumerate(C['prises']):
    J0=json.load(open(f'prises/{voix}_{s}_{i}.mots.json')); deb=sum(len(x.split()) for x in P[i][1])/J0['duree']   # ramène chaque paragraphe vers 157 Hz, sans dépasser 4,1 mots par seconde
    ACC=float(__import__('os').environ['ACC']) if 'ACC' in __import__('os').environ else max(1.0,min(1.16,157/J0['hauteur'],max(1.05,4.1/deb)))
    cles,T=P[i]; T=[re.sub(r'<[^>]*>','',x) for x in T]; f=f'prises/{voix}_{s}_{i}'
    y,r0=sf.read(f+'.wav'); y=librosa.resample(y.astype('float32'),orig_sr=r0*ACC,target_sr=SR)
    natif=[(w,(t-.092)/ACC) for w,t in json.load(open(f+'.json')) if cle(w)]
    dit,voulu=[cle(w) for w,_ in natif],[cle(w) for t in T for w in re.sub(r"[?!:]","",t).split() if cle(w)]; assert dit==voulu,(i,dit,voulu)
    # l'heure vient de la transcription ; pour un mot mal reconnu, on interpole (les heures données par le modèle dérivent jusqu'à 0,7 s)
    entendu=[]
    for w,a,b in json.load(open(f+'.mots.json'))['mots']:
        if w.strip().startswith(("'","-","’")) and entendu: entendu[-1][0]+=cle(w)   # « l » + « 'hôpital »
        elif cle(w): entendu.append([cle(w),(a-.013)/ACC])
    t=[None]*len(natif)
    for bl in difflib.SequenceMatcher(None,dit,[HOMOPHONES.get(w,w) for w,_ in entendu],autojunk=False).get_matching_blocks():
        for q in range(bl.size): t[bl.a+q]=entendu[bl.b+q][1]
    surs=[j for j,x in enumerate(t) if x is not None]; manque=[natif[j][0] for j,x in enumerate(t) if x is None]
    if manque: print('paragraphe',i,': mots placés par interpolation :',manque)
    for j in range(len(t)):
        if t[j] is None:
            av=max([q for q in surs if q<j],default=None); ap=min([q for q in surs if q>j],default=None)
            if av is None: t[j]=t[ap]-(natif[ap][1]-natif[j][1])
            elif ap is None: t[j]=t[av]+(natif[j][1]-natif[av][1])
            else: L=[len(natif[q][0])+1.5 for q in range(av,ap)]; t[j]=t[av]+(t[ap]-t[av])*sum(L[:j-av])/sum(L)
    # un mot qui suit un vrai silence démarre exactement à la reprise du son
    e=niveau(y,882,220); h=220/SR
    for a,b in plages(e<np.percentile(e,95)*.045):
        a,b=a*h,b*h
        if b-a>=.1 and b<len(y)/SR-.05:
            j=int(np.argmin([abs(x-b) for x in t]))
            if abs(t[j]-b)<.2: t[j]=b
    for j in range(1,len(t)): t[j]=max(t[j],t[j-1]+.05)
    c=0
    for k,txt in zip(cles,T):
        m=len([w for w in re.sub(r"[?!:]","",txt).split() if cle(w)]); c+=m
        if k: phrases.append((k,i,c-m,c,y,t))

# 2. découpe et montage, phrase par phrase
N=len(phrases); morceaux=[]; meta=[]; pos=.12; bords=[]
for x,(k,i,a,b,y,t) in enumerate(phrases):
    dur=len(y)/SR; e=niveau(y,441,110); hh=110/SR; fort=np.percentile(e,95); seg=[]
    for j,l in plages(e>fort*.045):   # sons, en recollant ceux séparés de moins de 30 ms
        if seg and j*hh-seg[-1][1]<.03: seg[-1][1]=l*hh; seg[-1][2]=max(seg[-1][2],e[j:l].max()/fort)
        else: seg.append([j*hh,l*hh,e[j:l].max()/fort])
    seg=[g for g in seg if not(g[1]-g[0]>=.1 and g[2]<.2)]   # sans les respirations (longues et faibles)
    creux=lambda u0,u1:min((np.sqrt(np.mean(y[int(u*SR):int((u+.025)*SR)]**2)),u+.012) for u in np.arange(u0,u1,.004))
    reprises=[g[0] for q,g in enumerate(seg) if q==0 or g[0]-seg[q-1][1]>=.1]
    reprise=lambda u:min([d for d in reprises if abs(d-u)<=.3],key=lambda d:abs(d-u),default=None)
    def debut(u):   # (instant de coupe, vrai si la voix enchaîne sans pause : on garde alors l'enchaînement tel quel)
        r=reprise(u)
        if r is not None: return max(0,r-.018),False
        niv,ou=creux(max(0,u-.18),u+.05); return ou,True   # pas de vrai silence ici : on garde l'enchaînement naturel, sans pause ajoutée
    s0,lie0=debut(t[a]); lie1=False; suite=reprise(t[b]) if b<len(t) else dur
    if suite is None: s1,lie1=debut(t[b])
    else: s1=min(dur,max(g[1] for g in seg if g[0]<suite-.01 and (g[0]>=s0-.05 or g[1]>s0+.1))+.055)
    if lie1: print('enchaîné sans pause :',k,'->',phrases[x+1][0])
    d0,d1,traine,fondu=C['bords'].get(k,(0,0,0 if lie1 else .07,.045)); s0+=d0; s1=debut(t[b])[0]+C['bords'][d1][0] if isinstance(d1,str) else min(dur,s1+d1); s2=min(dur,s1+traine); s2=max(s1,min(s2,debut(t[b])[0])) if b<len(t) else s2
    bords.append([k,i,round(s0,3),round(s1,3),bool(lie0),bool(lie1)])
    z=y[int(s0*SR):int(s2*SR)].copy(); f,g=int((.03 if s0<.012 else .008)*SR),int(fondu*SR)   # une prise qui démarre déjà en plein son est adoucie
    if not lie0: z[:f]*=np.linspace(0,1,f)
    if not lie1: z[-g:]*=np.linspace(1,0,g)
    tt=[u-s0 for u in t[a:b]]; e=niveau(z,882,220); h=220/SR
    for j,l in reversed(plages(e<np.percentile(e,95)*.045)):   # silences internes de plus de 0,30 s ramenés à 0,30 s
        if (l-j)*h>.30 and j>0 and l<len(e): c0,c1=j*h+.15,l*h-.15; z=np.concatenate([z[:int(c0*SR)],z[int(c1*SR):]]); tt=[u-(c1-c0) if u>c0 else u for u in tt]
    tt=[max(0,u) for u in tt]; tt[0]=.02
    for j in range(1,len(tt)): tt[j]=max(tt[j],tt[j-1]+.05)
    D=len(z)/SR-(s2-s1); mots=[re.sub(r'[.,?!:]+$','',w) for w in S[k].split() if cle(w)]; assert len(mots)==len(tt),(k,mots,len(tt))
    meta.append(dict(k=k,text=S[k],s=round(pos,3),e=round(pos+D,3),words=[[w,round(pos+u,3)] for w,u in zip(mots,tt)]))
    morceaux.append((pos,z,lie1)); pos+=D+(0 if lie1 else C['silences'].get(k,C['silence']))
json.dump(bords,open('travail/bords.json','w')); FIN=meta[-1]['e']+.9

# 3. recalage des plans : « w » relie le temps du plan monté au temps sur lequel ses gestes ont été écrits (rythme_origine.json)
try: ORIG=json.load(open('scenes/rythme_origine.json'))
except FileNotFoundError: ORIG=meta   # plans écrits directement sur cette narration : rien à recaler
finO=ORIG[-1]['e']+.9
for x,(m,o) in enumerate(zip(meta,ORIG)):
    n0=m['s']-.09 if x else 0; o0=o['s']-.09 if x else 0; n1=(meta[x+1]['s']-.09 if x<N-1 else FIN)-n0; o1=(ORIG[x+1]['s']-.09 if x<N-1 else finO)-o0; w=[[0,0]]
    if ORIG is not meta:
        for a in C['ancres'].get(m['k'],[]): j=next(q for q,(z,_) in enumerate(o['words']) if z.lower()==a.lower()); w.append([m['words'][j][1]-n0,o['words'][j][1]-o0])
        if m['k'] in C['fins_ancrees']: w.append([m['e']-n0,o['e']-o0])
    w.append([n1,o1]); w=[[round(a,3),round(b,3)] for a,b in w]; assert all(b[0]-a[0]>.05 and b[1]-a[1]>.03 for a,b in zip(w,w[1:])),(m['k'],w); m['w']=w
json.dump(meta,open('scenes/meta.json','w'),ensure_ascii=False)

# 4. même niveau partout, sans marche à l'intérieur d'un enchaînement
v=np.zeros(int((FIN+1)*SR)); eff=lambda q:np.sqrt(np.mean(q[np.abs(q)>.02]**2)); groupes=[]
for j in range(N):
    if j and morceaux[j-1][2]: groupes[-1].append(j)
    else: groupes.append([j])
for G in groupes:
    q=eff(np.concatenate([morceaux[j][1] for j in G]))
    for j in G: s,z,_=morceaux[j]; v[int(round(s*SR)):int(round(s*SR))+len(z)]+=z/q*.12
sf.write('travail/voix_brute.wav',v[:int(FIN*SR)],SR)
parole=sum(m['e']-m['s'] for m in meta); r=[float((b[1]-a[1])/(b[0]-a[0])) for m in meta for a,b in zip(m['w'],m['w'][1:])]
print('narration montée : %.1f s, dont %.1f s de parole (%.1f mots par seconde) | gestes joués entre %.2f et %.2f fois leur vitesse'%(FIN,parole,sum(len(m['words']) for m in meta)/parole,min(r),max(r)))
