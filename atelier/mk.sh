#!/bin/bash
# mk.sh slug etape : prises | monter | controle | rendu
cd "$(dirname "$0")/$1"; PY=../venv/bin/python
python3 ../commun/tete.py $1 || exit 1
ln -f ../commun/mixage.py outils/mixage.py
case $2 in
prises) $PY outils/choisir.py fabieng ${3:-41,42};;
monter) $PY ../auto.py && $PY outils/montage.py && bash outils/traiter.sh travail/voix_brute.wav travail/voix.wav && $PY outils/phrases.py;;
controle) node outils/rendu.js planche 0;;
rendu) set -e; rm -f travail/images/0?.mp4; node outils/rendu.js sons 0; $PY outils/mixage.py; P=(); for i in 0 1 2 3; do nice -n 5 node outils/rendu.js morceau $i 4 > travail/rendu_$i.log 2>&1 & P+=($!); done; for p in "${P[@]}"; do wait $p; done; grep -hE 'ERR|rror' travail/rendu_?.log || true; $PY outils/assembler.py; bash outils/controle.sh;;
esac
