#!/bin/bash
# extrait.sh nom slug:plan,plan ... : deux images par plan demandé, sur le minutage courant -> planches/nom.jpg
cd "$(dirname "$0")"; O=$PWD/planches; mkdir -p $O; rm -f $O/x_*.jpg; n=0; nom=$1; shift
for a in "$@"; do g=${a%%:*}; k=${a#*:}; ./mk.sh $g rien; T=$(python3 -c "
import json;M=json.load(open('$g/scenes/meta.json'));D=M[-1]['e']+.9
for i,m in enumerate(M):
    if m['k'] in '$k'.split(','):
        s=m['s']-.09 if i else 0; e=M[i+1]['s']-.09 if i<len(M)-1 else D; print(round(s+(e-s)*.35,2),round(s+(e-s)*.88,2),end=' ')")
rm -f $g/travail/controle/0*.jpg; (cd $g; node outils/rendu.js controle $(echo $T | tr ' ' ',') | grep -iE 'err|introuv'); for f in $g/travail/controle/0*.jpg; do ffmpeg -v error -y -i $f -vf scale=300:-1 $O/x_$(printf %02d $n).jpg; n=$((n+1)); done; done
ffmpeg -v error -y -framerate 1 -i $O/x_%02d.jpg -vf "tile=8x$(((n+7)/8)):padding=3" -frames:v 1 $O/$nom.jpg
