"""tete.py slug : fabrique scenes/shots.js (en-tête + src/NN.js) et relie les modules communs. L'en-tête n'importe que les noms utilisés et non redéfinis."""
import re,os,sys,glob
W=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(W); g=sys.argv[1]; n=re.match(r'\d+',g)[0]
MOD=[m for m in ('kit','autre','lieux1','lieux2','gens','betes','objets') if os.path.exists(f'commun/{m}.js')]
LIB='T,srand,R,pick,rr,cl,lerp,ease,back,M,box,cyl,sph,canvasTex,plane,fit,textBoard,board,SK,PAST,P,tree,house,tower,flag,shop,city,room,PI,sin,cos,abs'.split(',')
def noms(m): return [x for l in open(f'commun/{m}.js') for x in re.findall(r'^export (?:const|let|function) ([A-Za-z0-9_]+)',l)]
def tout():
    vus={}; 
    for m in MOD:
        for x in noms(m):
            if x in vus and x!='PI': raise SystemExit(f'nom en double : {x} ({vus[x]} et {m})')
            vus[x]=m
    return list(dict.fromkeys(LIB+[x for x in vus if not x.startswith('DEMOS')]))
def ecrit(p,s):
    if not os.path.exists(p) or open(p).read()!=s:
        if os.path.lexists(p): os.remove(p)
        open(p,'w').write(s)
if __name__=='__main__':
    src=open(f'src/{n}.js').read(); mots=set(re.findall(r'[A-Za-z_$][\w$]*',src))
    locaux=set(re.findall(r'^\s*(?:export )?(?:const|let|function) ([A-Za-z0-9_]+)',src,re.M))|{y for l in re.findall(r'^(?:const|let) (.*)$',src,re.M) for y in re.findall(r'(?:^|,)([A-Za-z_]\w*)=(?!=)',l) if y not in('x','y','z')}
    util=[x for x in tout() if x in mots and x not in locaux]
    tete="import * as K from './tout.js';const {"+','.join(util)+"}=K;"+("const BM=c=>new K.T.MeshBasicMaterial({color:c});" if 'BM' in mots and 'BM' not in locaux else '')+("const VI=(c,o=.4)=>new K.T.MeshLambertMaterial({color:c,transparent:true,opacity:o});" if 'VI' in mots and 'VI' not in locaux else '')
    d=f'{g}/scenes/'; ecrit(d+'shots.js',tete+'\n'+src); ecrit(d+'tout.js',''.join(f"export * from './{m}.js';\n" for m in MOD))
    for m in MOD+['main']:
        if not os.path.exists(d+m+'.js') or not os.path.samefile(d+m+'.js',f'commun/{m}.js'):
            if os.path.lexists(d+m+'.js'): os.remove(d+m+'.js')
            os.link(f'commun/{m}.js',d+m+'.js')
