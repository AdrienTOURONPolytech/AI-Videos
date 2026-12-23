#!/bin/bash
# mix.sh slug : relit les bruitages de la source, puis refait seulement le mixage (voix et images inchangées)
cd "$(dirname "$0")"; ./mk.sh $1 rien; cd $1; PY=../venv/bin/python; node outils/rendu.js sons 0; $PY outils/mixage.py && $PY outils/assembler.py && bash outils/controle.sh | grep -E 'sous-t|noirs'; echo "$1 remixée"
