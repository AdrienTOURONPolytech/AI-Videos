# AI-Videos

Vidéos animées verticales (TikTok, Insta), entièrement fabriquées par du code : personnages cubiques en 3D, voix de synthèse, sous-titres mot par mot, musique et bruitages.

| Vidéo | Durée | Fichier |
|---|---|---|
| Dans cette ville, il y a deux types de personnes (décembre 2026) | 1 min 03 | [`dans-cette-ville/dans_cette_ville.mp4`](dans-cette-ville/dans_cette_ville.mp4) |

## Faire une nouvelle vidéo

Le plus simple : ouvrir une session Claude Code sur ce dépôt et raconter l'histoire. Par exemple :

> Lis le README, puis fais un nouvel épisode de « Dans cette ville » : …

Les étapes, dans l'ordre :

1. **Copier le dossier** `dans-cette-ville/` sous un autre nom. Y supprimer la vidéo, le contenu de `prises/` et `scenes/rythme_origine.json` (ce dernier ne sert qu'à recaler des plans écrits pour une narration précédente).
2. **Écrire le texte** dans `script.json` : une phrase par plan, une dizaine de mots au plus (environ 2 s). Reprendre les mêmes mots dans `outils/textes.py`, groupés par paragraphe et ponctués pour le jeu : « ! » et « ? » donnent l'intonation.
3. **Enregistrer la voix** : `dire.py` produit plusieurs prises, `choisir.py` et `naturel.py` les notent. Reporter les meilleures, paragraphe par paragraphe, dans `montage.json`.
4. **Monter** avec `montage.py`, puis contrôler les coupes avec `bords.py` et `phrases.py`. Corriger au besoin `bords` dans `montage.json`.
5. **Dessiner les plans** dans `scenes/shots.js`, une fonction par clé de `script.json`. Elle place le décor et les personnages, puis renvoie la caméra (`cam`) et l'animation (`up(t)`). Tampons rouges et bulles se déclarent dans `OV`, à la fin du fichier.
6. **Adapter les bruitages** : ils sont listés plan par plan à la fin de `outils/mixage.py`.
7. **Tout fabriquer** avec `refaire.sh`, puis regarder `travail/controle/plans.jpg` (une image par plan).

## Refaire la vidéo existante

```bash
./installer.sh
```

Crée l'environnement Python dans `venv/` et télécharge les modèles de voix dans `modeles/` (environ 11 Go en tout, à faire une seule fois). Les outils à avoir déjà sont indiqués en tête du script.

```bash
./dans-cette-ville/refaire.sh
```

Enchaîne montage de la voix, bande-son, rendu des images, assemblage et contrôles. Le résultat arrive dans `dans-cette-ville/travail/video.mp4`.

## Ce qu'il y a dans un dossier de vidéo

| Fichier | Rôle |
|---|---|
| `script.json` | le texte, une phrase par plan |
| `montage.json` | prises de voix gardées, pauses, retouches des coupes, mots sur lesquels tombent les gestes |
| `prises/` | les prises gardées : son, heure des mots donnée par le modèle (`.json`) et par la transcription (`.mots.json`) |
| `scenes/lib.js` | briques communes : personnages `P(...)`, pancartes, arbres, immeubles, magasins, ville, intérieurs |
| `scenes/shots.js` | les plans, et les personnages types : `melenchon`, `crs`, `droit`, `milli`, `mamie`, `protester` |
| `scenes/main.js` | moteur : lumière, caméra, sous-titres, bulles, tampons |
| `scenes/meta.json` | heure de chaque plan et de chaque mot, écrit par `montage.py` |
| `outils/` | voix, montage, bande-son, rendu, assemblage, contrôles (mode d'emploi en tête de chaque fichier) |
| `travail/` | fichiers intermédiaires, jamais enregistrés dans le dépôt |

## Style retenu

- **Image** : plans d'environ 2 s, un mot jaune à la fois, tampons rouges, bulles blanches, un gag visuel par plan. Décor gris avant le retournement de l'histoire, coloré après.
- **Voix** : claire, rapide et mélodique. Voix `fabieng` de Kyutai TTS, rythme −0,4 à −0,6, accélérée de 5 %. Repères : 157 Hz, 3,9 mots par seconde hors pauses, variation de 4 demi-tons. Une première voix, plus grave (128 Hz) et plus lente (3,1 mots par seconde), avait été refusée.

## Pièges déjà rencontrés

- **Heure des mots** : celle que donne le modèle de voix dérive jusqu'à 0,7 s. Se fier à la transcription (`choisir.py`).
- **Fins de phrase** : un « ch », un « t » ou un « k » final est parfois séparé du mot par un court silence, et saute facilement au montage (« gauche » devenait « gau »). D'où `bords.py`.
- **« Mesure »** avec une majuscule est prononcé à l'anglaise. L'écrire en minuscule, après une phrase française.
- **Rythme de la voix** : à −2, elle devient beaucoup trop rapide pour être comprise.
- **Accélérer** : la lecture accélérée (`accel`) garde un son naturel. Le filtre `rubberband` de ffmpeg abîme nettement la voix.
- **Contrôle à l'oreille** : les outils mesurent, ils n'écoutent pas. Toujours faire écouter le résultat à quelqu'un avant de publier.

## Crédits et licences

- Voix : [Kyutai TTS 1.6B](https://huggingface.co/kyutai/tts-1.6b-en_fr), modèle sous licence CC-BY 4.0. La voix `fabieng` fait partie des [enregistrements de Kyutai utilisables comme CC0](https://huggingface.co/kyutai/tts-voices#unmute-prod-website). Mention à mettre sous les vidéos : « Voix : Kyutai TTS ».
- 3D : [three.js](https://threejs.org) (MIT). Polices : Inter (OFL 1.1) et Permanent Marker (Apache 2.0). Textes des licences dans `scenes/licences/`.
- Musique et bruitages : synthétisés par `mixage.py`, aucun son emprunté.
