#!/bin/bash
# rend un par un les numéros déposés dans file/ ; s'arrête quand file/stop existe et que la file est vide
cd "$(dirname "$0")"; while true; do n=$(ls -tr file | grep -v stop | head -n 1); if [ -z "$n" ]; then [ -f file/stop ] && exit; sleep 4; continue; fi; rm file/$n; s=$SECONDS; ./finir.sh $n > v/$n/finir.log 2>&1; echo "$n $((SECONDS-s))s $(tail -n 1 v/$n/finir.log)"; done
