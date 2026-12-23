#!/bin/bash
# planche d'essai avec un minutage factice (avant que la voix soit prête)
cd "$(dirname "$0")"
for g in "$@"; do [ -e $g/monte ] || python3 - $g <<'PY'
import json,sys,re
g=sys.argv[1]; t=.12; M=[]
for k,x in json.load(open(f'{g}/script.json')):
    W=[re.sub(r'[.,?!:]+$','',w) for w in x.split() if re.search(r'\w',w)]; s=t; ws=[]
    for w in W: ws.append([w,round(t+.02,3)]); t+=.12+.045*len(w)
    M.append(dict(k=k,text=x,s=round(s,3),e=round(t,3),words=ws)); t+=.2
json.dump(M,open(f'{g}/scenes/meta.json','w'),ensure_ascii=False)
PY
./mk.sh $g controle > $g/essai.log 2>&1; cp $g/travail/controle/planche.jpg $g/essai.jpg; echo "$g $(grep -m1 -E 'Error|introuvable' $g/essai.log)"; done
