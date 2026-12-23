#!/bin/bash
# revue.sh NN... : contrôles chiffrés + planche commune
cd "$(dirname "$0")"; a=(); for n in "$@"; do echo "$n $(grep sous-titres v/$n/finir.log | cut -c1-120) | $(grep passages v/$n/finir.log)"; ffmpeg -v error -y -i v/$n/travail/controle/plans.jpg -vf "scale=1000:-1,pad=1010:600" c.$n.jpg; a+=(-i c.$n.jpg); done
if [ $# -eq 6 ]; then ffmpeg -v error -y "${a[@]}" -filter_complex "xstack=inputs=6:layout=0_0|w0_0|0_h0|w0_h0|0_h0+h1|w0_h0+h1" ../k.jpg; else ffmpeg -v error -y "${a[@]}" -filter_complex "xstack=inputs=8:layout=0_0|w0_0|0_h0|w0_h0|0_h0+h1|w0_h0+h1|0_h0+h1+h2|w0_h0+h1+h2" ../k.jpg; fi; rm -f c.*.jpg
