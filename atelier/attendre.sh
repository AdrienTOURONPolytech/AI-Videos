#!/bin/bash
# attendre.sh NN seed : attend la dernière prise
cd "$(dirname "$0")"; n=$(grep -c '^$' v/$1/texte.txt); until [ -f v/$1/prises/fabieng_$2_$n.json ]; do sleep 3; done
