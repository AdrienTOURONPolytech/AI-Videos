#!/bin/bash
# nouveau.sh 01 02 ... : prépare les dossiers
cd "$(dirname "$0")"
for n in "$@"; do mkdir -p v/$n/prises v/$n/travail; cp textes/$n.txt v/$n/texte.txt; VID=$PWD/v/$n v/venv/bin/python outils/textes.py; done
