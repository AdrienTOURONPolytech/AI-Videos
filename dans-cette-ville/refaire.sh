#!/bin/bash
# Refait toute la vidéo à partir de ce dossier -> travail/video.mp4 (compter 6 minutes sur 4 cœurs).
set -euo pipefail
cd "$(dirname "$0")"; PY=../venv/bin/python; mkdir -p travail/images; rm -f travail/images/0?.mp4
$PY outils/montage.py                                            # prises de voix -> narration + rythme des plans (scenes/meta.json)
bash outils/traiter.sh travail/voix_brute.wav travail/voix.wav   # égalisation et compression de la voix
$PY outils/mixage.py                                             # musique et bruitages -> travail/bande_son.wav
echo "rendu des images..."; attente=()
for i in 0 1 2 3; do node outils/rendu.js morceau $i 4 > travail/rendu_$i.log 2>&1 & attente+=($!); done
for p in "${attente[@]}"; do wait "$p" || { echo "un morceau a échoué :"; tail -n 3 travail/rendu_?.log; exit 1; }; done
$PY outils/assembler.py
bash outils/controle.sh
