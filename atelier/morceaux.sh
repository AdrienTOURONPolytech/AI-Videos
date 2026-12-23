#!/bin/bash
# morceaux.sh slug cle,cle : après une retouche de quelques plans, recalcule seulement les quarts de vidéo touchés (voix et minutage inchangés), puis réassemble
cd "$(dirname "$0")"; g=$1; ./mk.sh $g rien || exit 1; Q=$(python3 - $g $2 <<'PY'
import json,sys
g,K=sys.argv[1],sys.argv[2].split(','); M=json.load(open(g+'/scenes/meta.json')); D=M[-1]['e']+.9; N=round(D*30); Q=set()
for i,m in enumerate(M):
    if m['k'] in K:
        a=(m['s']-.09)*30 if i else 0; b=(M[i+1]['s']-.09)*30 if i<len(M)-1 else N
        Q|={q for q in range(4) if a<N*(q+1)//4 and b>N*q//4}
print(*sorted(Q))
PY
); cd $g; for q in $Q; do rm -f travail/images/0$q.mp4; nice -n 5 node outils/rendu.js morceau $q 4 > travail/rendu_$q.log 2>&1 & done; wait
grep -hE 'ERR|rror' travail/rendu_?.log; node outils/rendu.js sons 0 && ../venv/bin/python outils/mixage.py && ../venv/bin/python outils/assembler.py && bash outils/controle.sh
