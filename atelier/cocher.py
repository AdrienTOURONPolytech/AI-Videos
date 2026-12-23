"""Met à jour les cases du README : cochée si tiktok/<scénario>/video.mp4 existe. usage : cocher.py <dossier du dépôt>"""
import re,sys,pathlib
R=pathlib.Path(sys.argv[1]); f=R/'README.md'; L=[]; faites=total=0
for l in f.read_text().split('\n'):
    m=re.match(r'(\d+)\. (?:\[[ x]\] )?(\[.*?\]\(scenarios/(.*?)\.md\))',l)
    if m:
        ok=(R/'tiktok'/m[3]/'video.mp4').exists(); total+=1; faites+=ok
        l=f"{m[1]}. [{'x' if ok else ' '}] {m[2]}"+(f" → [vidéo](tiktok/{m[3]}/)" if ok else '')
    L.append(l)
t=re.sub(r'\*\*\d+ faites sur \d+\*\*',f'**{faites} faites sur {total}**','\n'.join(L)); f.write_text(t); print(faites,'faites sur',total)
