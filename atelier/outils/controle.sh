#!/bin/bash
# Contrôle une vidéo finie : images noires ou figées, volume, sous-titres, et planche d'une image par plan (travail/controle/plans.jpg).
# usage : controle.sh [vidéo]      (par défaut travail/video.mp4)
O="$(cd "$(dirname "$0")" && pwd)"; cd "$VID"; F=${1:-travail/video.mp4}; mkdir -p travail/controle
N=$(python3 -c "import json; print(len(json.load(open('scenes/meta.json'))))")
I=$(python3 -c "
import json
M=json.load(open('scenes/meta.json')); print('+'.join('eq(n\\\\,%d)'%int(((m['s']-.09)*.3+((M[i+1]['s']-.09) if i<len(M)-1 else m['e']+.9)*.7)*30) for i,m in enumerate(M)))")
ffmpeg -v error -y -i "$F" -vf "select='$I',scale=236:-1,tile=9x$(((N+8)/9)):padding=3" -fps_mode vfr -frames:v 1 travail/controle/plans.jpg &
ffmpeg -hide_banner -nostats -i "$F" -vf "scale=270:-1,blackdetect=d=0.03:pix_th=0.05,freezedetect=n=0.0005:d=0.5" -af ebur128=peak=true:framelog=quiet -f null - > travail/analyse.log 2>&1 &
../venv/bin/python $O/synchro.py "$F"; wait
echo "passages noirs ou figés : $(grep -cE 'black_start|freeze_start' travail/analyse.log) | son :$(grep -E '^ +(I|Peak):' travail/analyse.log | tr -s ' ' | tr '\n' ' ')"
