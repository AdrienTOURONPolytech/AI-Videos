"""Commun à tous les outils : chaque script peut être lancé de n'importe où, les chemins partent du dossier de la vidéo."""
import os,re,unicodedata
from pathlib import Path
VIDEO=Path(__file__).resolve().parents[1]; MODELES=VIDEO.parent/'modeles'; os.chdir(VIDEO); os.makedirs('travail',exist_ok=True)
CHIFFRES={'un':'1','deux':'2','trois':'3','quatre':'4','cinq':'5','dix':'10','soixante':'60'}   # la transcription écrit les nombres en chiffres : à compléter selon le texte
HOMOPHONES={'papy':'papi','meusure':'mesure','mésure':'mesure'}
def cle(mot):
    """mot réduit à ses lettres, pour comparer le texte et la transcription"""
    x=re.sub(r"[^a-z0-9àâéèêëîïôùûç]","",unicodedata.normalize('NFC',mot).lower()); return CHIFFRES.get(x,x)
def whisper(fils=2):
    from faster_whisper import WhisperModel
    return WhisperModel(str(MODELES/'whisper'),device='cpu',compute_type='int8',cpu_threads=fils)
