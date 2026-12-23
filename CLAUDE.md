# Règles du dépôt

- Garder le dépôt propre : `scenarios/` (les scénarios) et `tiktok/` (les vidéos prêtes à poster), rien d'autre.
- Avant de faire une vidéo, vérifier dans le README qu'elle n'est pas déjà cochée.
- Une vidéo = `tiktok/<nom du scénario>/` avec seulement `video.mp4` et `description.txt`.
- À chaque vidéo ajoutée, dans le même commit : cocher sa case dans le README, ajouter le lien et mettre à jour le compteur.
- Les outils (voix, graphismes, montage) sont dans l'historique. Les sortir hors du dépôt et suivre `LISEZMOI.md` : `git archive a1275720f0 atelier | tar -x -C <dossier temporaire>`. Ne jamais les remettre dans le dépôt.
