"""Commun à tous les outils : chaque script peut être lancé de n'importe où, les chemins partent du dossier de la vidéo."""
import os,re,unicodedata
from pathlib import Path
VIDEO=Path(__import__('os').environ.get('VID') or Path(__file__).resolve().parents[1]); MODELES=VIDEO.parent/'modeles'; os.chdir(VIDEO); os.makedirs('travail',exist_ok=True)
HOMOPHONES={'reines':'rennes','haute':'hotte','survole':'survol','critère':'critair','rudolf':'rudolph','papi':'papi','père':'pere','papy':'papi','meusure':'mesure','mésure':'mesure'}
def cle(mot):
    """mot réduit à ses lettres, pour comparer le texte et la transcription"""
    x=re.sub(r"[^a-z0-9àâéèêëîïôùûçœ]","",unicodedata.normalize('NFC',mot).lower()); return HOMOPHONES.get(x,x)
def whisper(fils=2):
    from faster_whisper import WhisperModel
    return WhisperModel(str(MODELES/'whisper'),device='cpu',compute_type='int8',cpu_threads=fils)

U='zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize'.split(); D={2:'vingt',3:'trente',4:'quarante',5:'cinquante',6:'soixante'}
def nombre(n):
    """nombre en mots séparés comme dans les textes (« vingt-quatre » = un seul mot)"""
    if n<17: return [U[n]]
    if n<20: return ['dix'+U[n-10]]
    if n<70: d,u=divmod(n,10); return [D[d]] if u==0 else [D[d],'et','un'] if u==1 else [D[d]+U[u]]
    if n<80: return ['soixante'+nombre(n-60)[0]] if n!=71 else ['soixante','et','onze']
    if n<100: return ['quatrevingts'] if n==80 else ['quatrevingt'+nombre(n-80)[0]]
    if n<1000: c,r=divmod(n,100); return ([U[c]] if c>1 else [])+['cents' if c>1 and not r else 'cent']+(nombre(r) if r else [])
    if n<10**6: c,r=divmod(n,1000); return (nombre(c) if c>1 else [])+['mille']+(nombre(r) if r else [])
    return [str(n)]
def entendus(mots):
    """mots de la transcription -> [[clé, seconde]], nombres et heures écrits en lettres, morceaux élidés recollés"""
    L=[]
    for w,a,b in mots:
        w=w.strip(); m=re.fullmatch(r"(\d{1,2})h(\d{2})?[.,!?]*",w)
        if w[:1] in "'-’" and L and not re.search(r'\d',w): L[-1][0]=cle(L[-1][0]+w); continue
        if m: q=nombre(int(m[1]))+['heures']+(nombre(int(m[2])) if m[2] else [])
        elif re.fullmatch(r"[\d.,!?]*\d[\d.,!?]*",w): q=nombre(int(re.sub(r'\D','',w)))
        else: q=[cle(w)] if cle(w) else []
        if L and q and re.fullmatch(r'\d+',w.strip('.,!?')) and len(w.strip('.,'))==3 and L[-1][0].isalpha() and 0: pass
        for j,x in enumerate(q): L.append([x,a+(b-a)*j/len(q)])
    return L
def aligne(A,B):
    """paires (i,j,ressemblance) entre deux listes de mots ; un mot mal entendu mais à la bonne place compte en partie"""
    import difflib; r=[]
    for o,i,k,j,l in difflib.SequenceMatcher(None,A,B,autojunk=False).get_opcodes():
        if o=='equal': r+=[(i+q,j+q,1.) for q in range(k-i)]
        elif o=='replace':
            j0=j
            for q in range(i,k):
                c=[(difflib.SequenceMatcher(None,A[q],B[z]).ratio()-.05*abs((z-j)-(q-i)),z) for z in range(j0,l)]
                if c and max(c)[0]>=.45: s,z=max(c); r.append((q,z,min(1.,s+.12))); j0=z+1
    return r
