#!/bin/bash
# monter.sh NN : choix des prises, montage, contrôle des coupes
cd "$(dirname "$0")"; R=$PWD; export VID=$R/v/$1; PY=$R/v/venv/bin/python; mkdir -p $VID/scenes; O=$R/outils; cd $VID
$PY $O/choisir.py | grep -- '->' ; $PY $O/montage.py && bash $O/traiter.sh travail/voix_brute.wav travail/voix.wav && $PY $O/phrases.py
