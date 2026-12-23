"""Compare un texte et sa transcription à l'oreille : nombres en lettres, lettres muettes ignorées."""
import re,unicodedata,difflib
U='zero un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dixsept dixhuit dixneuf'.split()
D={2:'vingt',3:'trente',4:'quarante',5:'cinquante',6:'soixante'}
def nombre(n):
    if n<20: return U[n]
    if n<70: d,u=divmod(n,10); return D[d]+('' if u==0 else 'etun' if u==1 else U[u])
    if n<80: return 'soixante'+('etonze' if n==71 else nombre(n-60))
    if n<100: return 'quatrevingt'+('' if n==80 else nombre(n-80))
    if n<1000: c,r=divmod(n,100); return ('' if c==1 else U[c])+'cent'+(nombre(r) if r else '')
    if n<10**6: m,r=divmod(n,1000); return ('' if m==1 else nombre(m))+'mille'+(nombre(r) if r else '')
    m,r=divmod(n,10**6); return nombre(m)+'million'+(nombre(r) if r else '')
def lis(t):
    t=t.lower().replace('€',' euros ').replace('%',' pour cent ').replace('°c',' degrés').replace('°',' degrés')
    t=re.sub(r'(\d)[  ](?=\d{3}\b)',r'\1',t); t=re.sub(r'(\d+)\s*h\s*(\d\d)?\b',r'\1 heures \2',t); t=re.sub(r'\bkm\b','kilometres',t); t=re.sub(r'\bcm\b','centimetres',t); t=re.sub(r'(\d+)\s*-\s*(\d+)',r'\1 a \2',t)
    t=re.sub(r'\d+',lambda x:' '+nombre(int(x[0]))+' ',t)
    t=unicodedata.normalize('NFD',t.replace('œ','oe')); t=''.join(c for c in t if not unicodedata.combining(c))
    M=[re.sub('[^a-z]','',w) for w in re.split(r"[\s'’-]+",t)]
    M=[re.sub(r'(ent|es|s|x|t|e|z|r|d)$','',w) if len(w)>3 else w for w in M]   # terminaisons muettes
    return ''.join(M).replace('ph','f').replace('y','i').replace('au','o').replace('eo','o')
def compris(texte,entendu): return difflib.SequenceMatcher(None,lis(texte),lis(entendu),autojunk=False).ratio()
if __name__=='__main__':
    print(nombre(21),nombre(45),nombre(68),nombre(80),nombre(93),nombre(300),nombre(1000000),compris("Vingt et une heures trente : la pizza est froide.","21h30, la pizza est froide."))
