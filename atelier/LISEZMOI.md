# Atelier : fabriquer une vidéo

Préparation, une seule fois : copier ce dossier hors du dépôt, puis dedans `./installer.sh; mkdir -p v file; ln -s ../venv v/venv; ln -s ../modeles v/modeles`.

Pour le scénario NN :

1. `textes/NN.txt` : une ligne `clé | phrase` par plan, une ligne vide entre paragraphes. Puis `./nouveau.sh NN`.
2. Voix : `v/venv/bin/python voix.py NN:1,NN:2 2` (voix.py numéro:prise, puis nombre de fils), puis `./monter.sh NN`. Refaire les paragraphes mal compris avec `rattrapage.py`.
3. Plans : `v/NN/scenes/plans.js`, une entrée par clé ; briques dans `moteur/kit.js`, exemples dans `videos/`.
4. Aperçu : `VID=$PWD/v/NN node outils/rendu.js planche` -> `v/NN/travail/planche.jpg`. `faux.py NN` donne un minutage provisoire sans attendre la voix.
5. Rendu et contrôles : `./finir.sh NN`. Ne pas calculer voix et rendus en même temps : ils se ralentissent beaucoup.
6. Légende dans `desc/NN.txt`, puis `./livrer.sh NN` : copie, coche le README, commit et push.
