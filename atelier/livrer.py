"""livrer.py NN-slug dépôt : copie la vidéo finie et sa description (section « Légende » du scénario), coche le README, fait le commit. Ne pousse pas."""
import sys,os,re,shutil,subprocess
W=os.path.dirname(os.path.abspath(__file__)); g,R=sys.argv[1],os.path.abspath(sys.argv[2]); d=f'{R}/tiktok/{g}'; assert not os.path.exists(d+'/video.mp4'),'cette vidéo existe déjà'
s=open(f'{R}/scenarios/{g}.md').read(); titre=re.match(r'# (.+)',s)[1]; leg=re.search(r'## Légende\n\n(.+?)\n\n## ',s,re.S)[1].strip()
os.makedirs(d,exist_ok=True); shutil.copy(f'{W}/{g}/travail/video.mp4',d+'/video.mp4'); open(d+'/description.txt','w').write(leg+"\n\n\n🎙️ Voix : Kyutai TTS\n(À la publication, activer « Contenu généré par IA ».)\n")
L=open(R+'/README.md').read().split('\n'); n=t=0
for i,l in enumerate(L):
    m=re.match(r'^(\d+)\. \[( |x)\] (\[.*\]\(scenarios/([^)]+)\.md\))( → \[vidéo\]\(.*\))?$',l)
    if not m: continue
    t+=1; ok=all(os.path.exists(f'{R}/tiktok/{m[4]}/{f}') for f in('video.mp4','description.txt')); n+=ok; L[i]=f"{m[1]}. [x] {m[3]} → [vidéo](tiktok/{m[4]}/)" if ok else f"{m[1]}. [ ] {m[3]}"
open(R+'/README.md','w').write(re.sub(r'\*\*\d+ faites sur \d+\*\*',f'**{n} faites sur {t}**','\n'.join(L)))
subprocess.run(['git','-C',R,'add',f'tiktok/{g}','README.md'],check=True); subprocess.run(['git','-C',R,'commit','-qm',f'Ajoute la vidéo « {titre} »'],check=True); print(f'{g} : commit fait, {n} sur {t}. Reste à pousser.')
