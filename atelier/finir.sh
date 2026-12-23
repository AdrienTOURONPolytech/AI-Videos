#!/bin/bash
# finir.sh NN : bande-son, rendu, assemblage, contrôles
cd "$(dirname "$0")"; R=$PWD; export VID=$R/v/$1; PY=$R/v/venv/bin/python; O=$R/outils; cd $VID; mkdir -p travail/images; rm -f travail/images/0?.mp4
$PY $O/montage.py && bash $O/traiter.sh travail/voix_brute.wav travail/voix.wav || exit 1
node $O/rendu.js fx && $PY $O/mixage.py || exit 1; a=()
for i in 0 1 2 3; do node $O/rendu.js morceau $i 4 > travail/rendu_$i.log 2>&1 & a+=($!); done
for p in "${a[@]}"; do wait $p || { echo ECHEC; tail -n 3 travail/rendu_?.log; exit 1; }; done
$PY $O/assembler.py && bash $O/controle.sh; ls -la travail/video.mp4
