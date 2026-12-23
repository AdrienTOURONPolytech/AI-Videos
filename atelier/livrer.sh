#!/bin/bash
# livrer.sh NN : copie la vidéo finie et sa légende dans le dépôt, puis commit et push
set -e; cd "$(dirname "$0")"; S0=$PWD; R=/home/user/AI-Videos; n=$1; nom=$(basename "$(ls $R/scenarios/$n-*.md)" .md); D=$R/tiktok/$nom
[ -e "$D/video.mp4" ] && [ -z "$2" ] && { echo "déjà faite : $nom"; exit 1; }
mkdir -p $D; cp v/$n/travail/video.mp4 $D/video.mp4; cp desc/$n.txt $D/description.txt
python3 $S0/cocher.py $R; cd $R; git add tiktok/$nom README.md; git commit -q -m "Ajoute la vidéo « $(head -n 1 scenarios/$nom.md | sed 's/^# //') »

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01VBsWGC9YRhPAtKNMSb33nd"
for i in 1 2 3 4; do git push -q -u origin HEAD && break; sleep $((2**i)); done; git log --oneline -1; ls -la $D
