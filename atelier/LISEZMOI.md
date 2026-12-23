# Atelier : fabriquer une vidéo

Une fois : copier ce dossier hors du dépôt, puis `./installer.sh` (Python, voix et transcription, environ 12 Go). Playwright et ffmpeg sont déjà dans une session Claude Code en ligne.

Pour la vidéo NN :

1. **Texte** : un bloc dans `textes/*.txt`. Ligne de tête `@NN-slug|Thème|Titre|-|musique|plan du tournant`, puis une ligne `clé: phrase` par plan, une ligne vide entre paragraphes. Nombres en toutes lettres. Les textes 52 à 75 y sont déjà. Puis `python3 nouveau.py NN`.
2. **Plans** : `src/NN.js`, une entrée par clé. S'inspirer de `src/51.js` et `src/34.js`. Briques : `commun/kit.js` et `commun/autre.js` ; aperçu de ces dernières avec `node galerie.js planche.jpg autre`. Contrôle sans attendre la voix : `./essai.sh NN-slug`, puis regarder `NN-slug/essai.jpg`. Détail de quelques plans : `./extrait.sh nom NN-slug:cle,cle`.
3. **Voix** : `THP_MEM_ALLOC_ENABLE=1 venv/bin/python voix.py NN-slug 101 3` (trois prises, environ 5 minutes). Viser compris > 0,97, hauteur proche de 157 Hz, abrupt < 0,2. Refaire un paragraphe : `voix.py NN-slug 111 3 2`. Imposer une prise : `"force": {"2": 111}` dans `montage.json`.
4. **Montage et rendu** : `./mk.sh NN-slug monter`, puis `./mk.sh NN-slug rendu` (1 min 30). Regarder `travail/controle/plans.jpg`.
5. **Réécoute** : `venv/bin/python ecoute.py NN-slug`. Si un bruitage couvre un mot, le déplacer dans `src/NN.js`, puis `./mix.sh NN-slug` (images inchangées).
6. **Livraison** : `python3 livrer.py NN-slug <dépôt>`, puis pousser.

À savoir :
- Ne jamais calculer la voix en même temps qu'un rendu : les deux deviennent bien plus lents.
- Musiques : clés de `S` dans `commun/musique.py` (« début+fin », par exemple `horreur+musette`). Bruitages : clés de `SON` dans `commun/bruits.py`. Tout est synthétisé, les airs sont du domaine public.
- `CFG` : `turn` (plan du tournant), `musique`, `chute` (coupe la musique), `calme` (plans sans musique), `fondTampon:1` (tampons lisibles).
- Licences des polices et de three.js : `base/licences/`.
