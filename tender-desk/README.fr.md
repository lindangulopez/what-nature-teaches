# Tender Desk : notes pour les développeurs

*In English: [README.md](README.md). Retour au [README principal](../README.fr.md).*

## L'application

Tender Desk, une application gratuite pour répondre aux appels d'offres de réhabilitation minière en Afrique. Elle fonctionne dans le navigateur, avec des menus en anglais, français, espagnol, portugais, swahili, isiZulu, arabe (de droite à gauche) et amharique, et garde le travail sur l'appareil de la personne. Ses règles (`core.js`) lisent les appels d'offres en anglais, français, espagnol, portugais, arabe, swahili, amharique et isiZulu (premier jet). La vérification du site lit les huit langues (`SITE_WORDS` ; toutes sauf l'anglais, le français et le portugais sont un premier jet). `node tender-desk/examples/site_check.cjs` vérifie :
  - que chaque langue trouve, à la même page, les points que trouve l'anglais dans les appels d'offres d'exemple, qui mentionnent à eux tous les 14 points ;
  - que chaque plan d'exemple mentionne les 14 points ;
  - que chaque engagement d'un plan reçoit les mêmes points du site dans chaque langue.

  Les règles en espagnol, arabe, swahili, amharique et isiZulu doivent encore être vérifiées par une personne qui parle couramment la langue. Un appel d'offres dans une autre langue est refusé, de même qu'un appel d'offres de plus de 150 pages (`LIMIT` dans `app.js`).

  L'étape 1 propose aussi un mode engagements pour les plans de gestion environnementale, en anglais, français, espagnol, portugais, swahili, isiZulu, arabe et amharique (`TD.commitments`, une série de règles par langue dans `C_PACKS` ; toutes sauf l'anglais sont un premier jet, testé sur les plans d'exemple seulement) :
  - jusqu'à 300 pages, lues par tranches de 100, avec une indication de l'endroit où commence le programme de gestion ;
  - une étape de vérification du site qui montre lesquels des 14 points du site le plan mentionne ;
  - un export dans la langue des menus (`ccsvRows` dans `app.js` ; les citations restent dans la langue du plan) qui donne à chaque engagement ses points du site (`TD.siteTags`) et ajoute une ligne par point : le nombre d'engagements, « Mentionné, sans engagement » ou « Absent du plan » ;
  - un plan d'exemple en huit langues (`tender-desk/examples/plan.pdf`, `plan.fr.pdf` et ainsi de suite jusqu'à `plan.am.pdf`). Le plan arabe liste ses mesures au lieu de tableaux, que les PDF en arabe mélangent. Les plans sont produits par `plan.py`, traduits avec l'IA et pas encore vérifiés. L'application ouvre celui de la langue des menus, et `?example=plan&lang=ar` ou `lang=am` ouvre ceux-là. `node tender-desk/examples/plan_check.cjs` vérifie que chacun de ses engagements est trouvé, et rien d'autre.

  Après une modification, augmentez le numéro `?v=` dans son `index.html`
## Appels d'offres d'exemple, `examples/`

Cinq appels d'offres fictifs, un pour chaque mesure du jeu (land, water, trust, knowledge, wealth : santé de la terre, eau propre, confiance de la communauté, savoirs partagés, richesse locale).
  - Chacun existe en anglais (`land.pdf`), en français, en espagnol, en portugais et en swahili (`land.fr.pdf`, `land.es.pdf`, `land.pt.pdf`, `land.sw.pdf`), et aussi en arabe, en amharique et en isiZulu (`land.ar.pdf`, `land.am.pdf`, `land.zu.pdf` et ainsi de suite).
  - Les boutons de langue de la page d'accueil l'ouvrent avec `tender-desk/?example=land&tender=ar` et ainsi de suite. Le jeu y renvoie avec `tender-desk/?example=land&lang=pt`, et l'application ouvre la version dans la langue des menus (l'anglais s'il n'y en a pas dans cette langue).
  - `node tender-desk/examples/check.cjs` vérifie que Tender Desk trouve chaque clause d'exigence de chaque exemple, dans chaque langue, et rien d'autre : lancez-le après avoir modifié les règles de recherche dans `tender-desk/core.js`.
  - Pour modifier une clause, éditez `build.py` (anglais) ou les fichiers `lang_*.py` du même dossier, puis lancez `build.py`.
  - Les traductions ont été écrites avec l'IA et doivent encore être vérifiées par une personne qui parle couramment la langue.
## L'appel d'offres de Musanza, `example-tender.pdf`

L'appel d'offres de Musanza (« Tout un site minier »), un appel fictif pour la réhabilitation de toute une mine de cuivre fermée en Zambie. Il n'a pas de page dans le jeu, mais ses clauses couvrent les cinq mesures du jeu : terre végétale et espèces indigènes, qualité de l'eau, réunions avec le village, données de terrain ouvertes, travailleurs locaux.
  - Il existe en anglais et en français, espagnol, portugais, swahili, isiZulu, arabe et amharique (`example-tender.fr.pdf` et ainsi de suite ; traductions faites avec l'IA, pas encore vérifiées).
  - `tender-desk/?example=site` l'ouvre dans la langue des menus. `?example=site&lang=sw` l'ouvre en swahili, avec des menus en swahili. `?example=site&tender=ar` l'ouvre en arabe, même avec d'autres menus (`&tender=ar&lang=en`).
  - Le site y renvoie depuis la page d'accueil (le bouton à côté de « Mode engagements »), la page de départ du jeu, le panneau latéral et le bilan du jeu, et la page de la séance Ground Truth.
  - Pour le modifier, éditez `tender-desk/examples/musanza.py` (les huit langues sont dans ce fichier) et lancez-le. `check.cjs` vérifie que Tender Desk trouve ses 22 exigences dans chaque langue, et `site_check.cjs` que chaque langue trouve ses points du site à la même page que l'anglais.
  - La note minimale est numérotée 7.1, comme 6.1 dans les appels d'offres du jeu, pour qu'elle commence une clause à elle.
