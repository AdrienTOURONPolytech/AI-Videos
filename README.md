# AI-Videos

Vidéos animées verticales (TikTok, Insta), entièrement fabriquées par du code : personnages cubiques en 3D, voix de synthèse, sous-titres mot par mot, musique et bruitages.

| Vidéo | Durée | Fichier |
|---|---|---|
| Dans cette ville, il y a deux types de personnes (décembre 2026) | 1 min 03 | [`dans-cette-ville/dans_cette_ville.mp4`](dans-cette-ville/dans_cette_ville.mp4) |

## Idées de vidéos

50 scénarios humoristiques dans [`scenarios/`](scenarios/), un par fichier, pensés pour des vidéos d'environ une minute. Quand un sujet s'appuie sur des faits réels, la fiche dit ce qui est vrai, ce qui est inventé et d'où ça vient.

**Actualité**

1. [Le Père Noël contre l'administration française](scenarios/01-pere-noel-administration.md)
2. [La semaine qui n'existait pas](scenarios/02-semaine-53.md)
3. [Le casse le plus facile du monde](scenarios/03-mot-de-passe-louvre.md)
4. [Papi a 2 millions d'abonnés](scenarios/04-interdit-aux-moins-de-15-ans.md)
5. [Le wagon interdit aux enfants](scenarios/05-wagon-sans-enfants.md)
6. [Le seul homme avec la clim](scenarios/06-la-clim-du-voisin.md)
7. [Un crédit sur 25 ans pour un plein](scenarios/07-credit-pour-un-plein.md)
8. [Le paquet de chips qui rétrécit](scenarios/08-le-paquet-de-chips.md)
9. [Les Casques bleus au réveillon](scenarios/09-casques-bleus-au-reveillon.md)

**Politique**

10. [L'homme le plus dragué de France](scenarios/10-maire-aux-500-signatures.md)
11. [Maman utilise le 49.3](scenarios/11-maman-utilise-le-49-3.md)
12. [L'école pour faire peuple](scenarios/12-ecole-des-candidats.md)
13. [Le milliardaire qui part (promis)](scenarios/13-le-milliardaire-qui-part.md)
14. [La coloc de la gauche](scenarios/14-la-coloc-de-la-gauche.md)
15. [Ministre pendant 14 heures](scenarios/15-ministre-pendant-14-heures.md)
16. [L'expert en tout](scenarios/16-expert-en-tout.md)
17. [L'état des lieux de l'Élysée](scenarios/17-etat-des-lieux-elysee.md)
18. [Le pote qui te doit une pizza](scenarios/18-le-pote-qui-doit-la-pizza.md)

**Guerre**

19. [La France entre en guerre pour des gâteaux](scenarios/19-la-guerre-des-patisseries.md)
20. [L'armée qui a perdu contre des oiseaux](scenarios/20-les-emeus-ont-gagne.md)
21. [La guerre la plus polie du monde](scenarios/21-la-guerre-du-whisky.md)
22. [La réunion de copropriété mondiale](scenarios/22-onu-la-copropriete.md)
23. [Le pire colis de l'Histoire](scenarios/23-cheval-de-troie-colis.md)
24. [Le péage le plus cher du monde](scenarios/24-peage-d-ormuz.md)
25. [Le jour où la guerre a perdu 3 à 2](scenarios/25-la-treve-de-1914.md)
26. [L'homme qui avait peur de la paix](scenarios/26-le-marchand-d-armes.md)

**Sport**

27. [6-4 : le match où personne n'a défendu](scenarios/27-le-match-sans-defenseurs.md)
28. [Le marathon le plus débile de l'Histoire](scenarios/28-le-marathon-de-1904.md)
29. [Champion, plus champion, re-champion](scenarios/29-champion-plus-champion.md)
30. [La VAR à la maison](scenarios/30-la-var-a-la-maison.md)
31. [Expert en curling, 15 jours tous les 4 ans](scenarios/31-expert-en-curling.md)
32. [Ils ont tous disparu au padel](scenarios/32-la-secte-du-padel.md)
33. [6 heures d'attente, 12 secondes de vélo](scenarios/33-six-heures-pour-douze-secondes.md)
34. [Le vrai ballon d'or](scenarios/34-bernard-le-benevole.md)

**Trends**

35. [Battle d'aura contre un CRS](scenarios/35-battle-d-aura-crs.md)
36. [L'épidémie du 19 novembre](scenarios/36-tous-malades-le-19-novembre.md)
37. [L'influenceur qui aimait soudain la France](scenarios/37-influenceur-de-retour.md)
38. [La morning routine qui commence la veille](scenarios/38-la-morning-routine.md)
39. [40 grammes de protéines](scenarios/39-la-baguette-proteinee.md)
40. [Quitté par son intelligence artificielle](scenarios/40-quitte-par-une-ia.md)
41. [Le lutin farceur se met en grève](scenarios/41-le-lutin-farceur-en-greve.md)
42. [Bonjour, dispo pour 2 € ?](scenarios/42-negociations-vinted.md)

**Art et cinéma**

43. [Ils ont fait la queue pour voir un mur](scenarios/43-la-joconde-mur-vide.md)
44. [Le génie était un âne](scenarios/44-l-ane-peintre.md)
45. [L'affiche de Dune au marqueur](scenarios/45-l-affiche-au-marqueur.md)
46. [Cannes : l'ovation qui ne s'arrête plus](scenarios/46-l-ovation-sans-fin.md)
47. [Super-héros, mais en France](scenarios/47-super-heros-a-la-prefecture.md)
48. [La banane à 6 millions](scenarios/48-la-banane-a-6-millions.md)
49. [Le film que personne n'a jamais commencé](scenarios/49-le-film-jamais-commence.md)
50. [La plus longue story du Moyen Âge](scenarios/50-guillaume-le-conquerant-scrolle.md)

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
