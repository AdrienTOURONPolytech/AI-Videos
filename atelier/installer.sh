#!/bin/bash
# Installe ce qu'il faut pour refaire les vidéos : environnement Python (venv/, environ 6 Go) et modèles de voix (modeles/, 4,6 Go).
# Il faut déjà : Python 3.13, ffmpeg, Node 20 ou plus avec Playwright et son Chromium. Tout est présent dans une session Claude Code en ligne,
# à condition que l'environnement autorise huggingface.co et us.aws.cdn.hf.co. Relancer le script reprend là où il s'était arrêté.
set -euo pipefail
cd "$(dirname "$0")"
[ -d venv ] || python3 -m venv venv
venv/bin/pip install -q -r requirements.txt
venv/bin/pip install -q --no-deps moshi==0.2.13 distillmos==0.9.1 xls-r-sqa==0.1.0   # --no-deps : moshi réclame de vieilles versions de torch et numpy, mais marche avec celles-ci
prend() { mkdir -p "$(dirname "modeles/$1")"; [ -s "modeles/$1" ] || { echo "téléchargement : $1"; curl -fL --retry 4 -C - -sS -o "modeles/$1.part" "https://huggingface.co/$2"; mv "modeles/$1.part" "modeles/$1"; }; }
K=kyutai/tts-1.6b-en_fr/resolve/f65439609986c392cb12df63938abcc550c3fb15
for f in config.json tokenizer_spm_8k_en_fr_audio.model tokenizer-e351c8d8-checkpoint125.safetensors dsm_tts_1e68beda@240.safetensors; do prend "kyutai/$f" "$K/$f"; done
prend kyutai/voix/fabieng.safetensors "kyutai/tts-voices/resolve/323332d33f997de8394f24a193e1a76df720e01a/unmute-prod-website/fabieng-enhanced-v2.wav.1e68beda@240.safetensors"
W=Systran/faster-whisper-small/resolve/536b0662742c02347bc0e980a01041f333bce120
for f in config.json tokenizer.json vocabulary.txt model.bin; do prend "whisper/$f" "$W/$f"; done
M=mobiuslabsgmbh/faster-whisper-large-v3-turbo/resolve/main   # réécoute fine de la vidéo finie (ecoute.py)
for f in config.json preprocessor_config.json tokenizer.json vocabulary.json model.bin; do prend "turbo/$f" "$M/$f"; done
sha256sum -c --quiet modeles.sha256 && echo "Installation terminée, modèles vérifiés."
