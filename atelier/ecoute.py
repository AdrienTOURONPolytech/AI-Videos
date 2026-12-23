"""Réécoute les vidéos finies (musique comprise) avec un modèle fin et liste les écarts avec le texte. usage : ecoute.py slug...   -> <slug>/ecoute.txt"""
import sys,os,json,difflib,subprocess,re,time
from lis import lis
from faster_whisper import WhisperModel
import librosa
W=os.path.dirname(os.path.abspath(__file__)); os.chdir(W)
m=WhisperModel(W+'/modeles/turbo',device='cpu',compute_type='int8',cpu_threads=int(os.environ.get('FILS','2')))
for d in sys.argv[1:]:
    t0=time.time(); v=f'{d}/travail/'+os.environ.get('PISTE','video.mp4'); w=f'/tmp/ec_{d[:2]}.wav'
    subprocess.run(['ffmpeg','-v','error','-y','-i',v,'-vn','-ac','1','-ar','16000',w],check=True); y,_=librosa.load(w,sr=16000)
    e=' '.join(s.text.strip() for s in m.transcribe(y,language='fr',beam_size=3,condition_on_previous_text=False)[0])
    T=' '.join(t for _,t in json.load(open(d+'/script.json')))
    f=lambda t:[q for q in re.split(r"\s+",re.sub(r"[«»\"“”…]",' ',t)) if lis(q)]
    # nombres et mots : comparaison sur la chaîne « à l'oreille », puis retour aux mots
    a,b=lis(T),lis(e); S=difflib.SequenceMatcher(None,a,b,autojunk=False); E=[]
    for o,x1,x2,y1,y2 in S.get_opcodes():
        if o!='equal' and max(x2-x1,y2-y1)>1: E.append((x1,x2,y1,y2))
    G=[]
    for q in E:
        if G and q[0]-G[-1][1]<4: G[-1]=(G[-1][0],q[1],G[-1][2],q[3])
        else: G.append(q)
    out=[f"{d[:2]} fidélité {S.ratio():.3f} ({time.time()-t0:.0f} s)"]+[f"   …{a[max(0,x1-8):x1]}[{a[x1:x2]}]{a[x2:x2+6]}…  entendu  …{b[max(0,y1-8):y1]}[{b[y1:y2]}]{b[y2:y2+6]}…" for x1,x2,y1,y2 in G]
    open(d+'/ecoute_'+os.environ.get('PISTE','video.mp4')[:4]+'.txt','w').write(e+'\n'); print('\n'.join(out),flush=True)
