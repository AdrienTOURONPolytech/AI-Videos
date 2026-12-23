#!/bin/bash
# Égalise et compresse la voix. usage : traiter.sh entrée.wav sortie.wav
# coupe sous 80 Hz, creuse 280 Hz (voix moins sourde), remonte 1,7 / 2,7 / 4,3 kHz (présence), puis réduit les écarts de niveau
ffmpeg -v error -y -i "$1" -af "highpass=f=80,equalizer=f=280:t=q:w=1:g=-2.5,equalizer=f=1700:t=q:w=.9:g=5.5,highshelf=f=2700:g=7.5,equalizer=f=4300:t=q:w=1.1:g=4,acompressor=threshold=-22dB:ratio=2.5:attack=8:release=110:makeup=2.5" -ar 44100 "$2"
