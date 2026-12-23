# Restaurer les terres après la mine

*In English: [README.md](README.md). En cas de différence, le texte anglais fait foi.*

La réhabilitation des mines avec la nature et avec les personnes qui vivent sur ces terres : plans de gestion environnementale, conférences, formations et accompagnement individuel par Linda Angulo Lopez, écologue fonctionnelle.

Site statique pour GitHub Pages : HTML, CSS et JavaScript simples. Seules les pages en portugais, swahili, isiZulu, arabe et amharique sont générées (voir Traductions).

- `index.html` : page d'accueil courte : les offres (avec un lien vers leurs pages), un tableau des tarifs (tarifs de l'accompagnement individuel et principaux tarifs de chaque offre), une carte « Offres spéciales » (conférences, stage d'été), l'inscription
- `talks/`, `fr/conferences/` : les trois conférences gratuites, avec deux cartes
- `summer-camp/`, `fr/stage-ete/` : le stage d'été de Fontainebleau, été 2027
- `news/`, `fr/actualites/` : Actualités et blog : la conférence du 23 décembre 2026, le compte rendu de l'appel aux partenaires avec une carte anonyme des personnes invitées et des 20 pôles prévus avec leur année d'ouverture (`img/invited-partners-23dec.svg`, frontières de Natural Earth, domaine public), et le formulaire d'avis
- `support/`, `fr/soutenir/` : appel aux mécènes et partenaires de financement (conférences gratuites, vérification du swahili et de l'isiZulu, séances avec les communautés) et le réseau de 20 pôles, deux par an de 2027 à 2036, chacun avec cinq relais (suivi dans l'[issue #14](https://github.com/lindangulopez/what-nature-teaches/issues/14)) ; dans les sept langues, les cinq autres produites par `i18n/build.py`
- `about/`, `fr/a-propos/` : présentation et cartes des lieux reprises de la page d'accueil de la base de connaissances personnelle (photos créditées sur la page), biographie complète, liens vers https://lindangulopez.github.io/personal_knowledge_base/
- `privacy.html` : note de confidentialité du formulaire d'inscription
- Icônes : `favicon.ico` (16, 32, 48), `icon.svg` (la source : une pousse qui sort des gradins d'une ancienne fosse), `apple-touch-icon.png` (180), `site.webmanifest`, et des PNG de 16 à 1024 px dans `img/icons/`. Images pour les réseaux : `img/social-1200x630.png` (aperçus de liens, en `og:image` sur les deux pages d'accueil) et `img/social-1080x1080.png` (publications carrées)
- `style.css` : styles (clair et sombre)
- `emp/index.html` et `fr/pge/index.html` : plans de gestion environnementale avec la GeoAI, offres et tarifs (EN, FR)
- `restoration/`, `value-chains/`, `ground-truth-session/`, `decolonising-technology/` et leurs versions françaises sous `fr/` (`restauration/`, `chaines-de-valeur/`, `seance-ground-truth/`, `decoloniser-la-technologie/`) : une page par offre, avec les tarifs
- `game/index.html` : Ground Truth, un jeu de stratégie (restauration, consentement, chaînes de valeur locales) ; JavaScript simple, sans compilation. La version française est `fr/jeu/`
- `tender-desk/` : Tender Desk, une application gratuite pour répondre aux appels d'offres de réhabilitation minière en Afrique. Elle fonctionne dans le navigateur, avec des menus en anglais, français, portugais, swahili, isiZulu, arabe (de droite à gauche) et amharique, et garde le travail sur l'appareil de la personne. Ses règles (`core.js`) lisent les appels d'offres en anglais, français, portugais, arabe, swahili, amharique et isiZulu (premier jet). La vérification du site lit les sept langues (`SITE_WORDS` ; toutes sauf l'anglais, le français et le portugais sont un premier jet). `node tender-desk/examples/site_check.cjs` vérifie :
  - que chaque langue trouve, à la même page, les points que trouve l'anglais dans les appels d'offres d'exemple, qui mentionnent à eux tous les 14 points ;
  - que chaque plan d'exemple mentionne les 14 points ;
  - que chaque engagement d'un plan reçoit les mêmes points du site dans chaque langue.

  Les règles en arabe, swahili, amharique et isiZulu doivent encore être vérifiées par une personne qui parle couramment la langue. Un appel d'offres dans une autre langue est refusé, de même qu'un appel d'offres de plus de 150 pages (`LIMIT` dans `app.js`).

  L'étape 1 propose aussi un mode engagements pour les plans de gestion environnementale, en anglais, français, portugais, swahili, isiZulu, arabe et amharique (`TD.commitments`, une série de règles par langue dans `C_PACKS` ; toutes sauf l'anglais sont un premier jet, testé sur les plans d'exemple seulement) :
  - jusqu'à 300 pages, lues par tranches de 100, avec une indication de l'endroit où commence le programme de gestion ;
  - une étape de vérification du site qui montre lesquels des 14 points du site le plan mentionne ;
  - un export dans la langue des menus (`ccsvRows` dans `app.js` ; les citations restent dans la langue du plan) qui donne à chaque engagement ses points du site (`TD.siteTags`) et ajoute une ligne par point : le nombre d'engagements, « Mentionné, sans engagement » ou « Absent du plan » ;
  - un plan d'exemple en sept langues (`tender-desk/examples/plan.pdf`, `plan.fr.pdf` et ainsi de suite jusqu'à `plan.am.pdf`). Le plan arabe liste ses mesures au lieu de tableaux, que les PDF en arabe mélangent. Les plans sont produits par `plan.py`, traduits avec l'IA et pas encore vérifiés. L'application ouvre celui de la langue des menus, et `?example=plan&lang=ar` ou `lang=am` ouvre ceux-là. `node tender-desk/examples/plan_check.cjs` vérifie que chacun de ses engagements est trouvé, et rien d'autre.

  Après une modification, augmentez le numéro `?v=` dans son `index.html`
- `tender-desk/examples/` : cinq appels d'offres fictifs, un pour chaque mesure du jeu (land, water, trust, knowledge, wealth : santé de la terre, eau propre, confiance de la communauté, savoirs partagés, richesse locale).
  - Chacun existe en anglais (`land.pdf`), en français, en portugais et en swahili (`land.fr.pdf`, `land.pt.pdf`, `land.sw.pdf`), et aussi en arabe, en amharique et en isiZulu (`land.ar.pdf`, `land.am.pdf`, `land.zu.pdf` et ainsi de suite).
  - Les boutons de langue de la page d'accueil l'ouvrent avec `tender-desk/?example=land&tender=ar` et ainsi de suite. Le jeu y renvoie avec `tender-desk/?example=land&lang=pt`, et l'application ouvre la version dans la langue des menus (l'anglais s'il n'y en a pas dans cette langue).
  - `node tender-desk/examples/check.cjs` vérifie que Tender Desk trouve chaque clause d'exigence de chaque exemple, dans chaque langue, et rien d'autre : lancez-le après avoir modifié les règles de recherche dans `tender-desk/core.js`.
  - Pour modifier une clause, éditez `build.py` (anglais) ou les fichiers `lang_*.py` du même dossier, puis lancez `build.py`.
  - Les traductions ont été écrites avec l'IA et doivent encore être vérifiées par une personne qui parle couramment la langue.
- `tender-desk/example-tender.pdf` : l'appel d'offres de Musanza (« Tout un site minier »), un appel fictif pour la réhabilitation de toute une mine de cuivre fermée en Zambie. Il n'a pas de page dans le jeu, mais ses clauses couvrent les cinq mesures du jeu : terre végétale et espèces indigènes, qualité de l'eau, réunions avec le village, données de terrain ouvertes, travailleurs locaux.
  - Il existe en anglais et en français, portugais, swahili, isiZulu, arabe et amharique (`example-tender.fr.pdf` et ainsi de suite ; traductions faites avec l'IA, pas encore vérifiées).
  - `tender-desk/?example=site` l'ouvre dans la langue des menus. `?example=site&lang=sw` l'ouvre en swahili, avec des menus en swahili. `?example=site&tender=ar` l'ouvre en arabe, même avec d'autres menus (`&tender=ar&lang=en`).
  - Le site y renvoie depuis la page d'accueil (le bouton à côté de « Mode engagements »), la page de départ du jeu, le panneau latéral et le bilan du jeu, et la page de la séance Ground Truth.
  - Pour le modifier, éditez `tender-desk/examples/musanza.py` (les sept langues sont dans ce fichier) et lancez-le. `check.cjs` vérifie que Tender Desk trouve ses 22 exigences dans chaque langue, et `site_check.cjs` que chaque langue trouve ses points du site à la même page que l'anglais.
  - La note minimale est numérotée 7.1, comme 6.1 dans les appels d'offres du jeu, pour qu'elle commence une clause à elle.
- `pt/`, `sw/`, `zu/`, `ar/`, `am/` : le site en portugais, swahili, isiZulu, arabe (de droite à gauche) et amharique, généré : ne pas modifier à la main

## Traductions

Les pages en portugais, swahili, isiZulu, arabe et amharique sont produites à partir des pages anglaises et des textes de `i18n/pt.txt`, `i18n/sw.txt`, `i18n/zu.txt`, `i18n/ar.txt` et `i18n/am.txt`. Les pages en arabe reçoivent `dir="rtl"`. Après avoir modifié une page anglaise :

1. `python3 i18n/build.py list` affiche les textes qui doivent encore être traduits.
2. Ajoutez-les à ces fichiers, puis lancez `python3 i18n/build.py`.

Les textes du jeu sont dans `game/text.js` (le français dans `game/game.js`), ceux de l'application dans `tender-desk/text.js`. Le portugais, le swahili, l'isiZulu, l'arabe et l'amharique ont été écrits avec l'IA et doivent encore être vérifiés par une personne qui parle couramment la langue. Les pages françaises de `fr/` sont modifiées à la main. Les vidéos restent en anglais.

## Vérifier une langue

Les contributions se font actuellement de manière bénévole, idéalement sur GitHub. Les bénévoles qui parlent couramment une langue peuvent la vérifier : voir la [page Soutenir](https://lindangulopez.github.io/what-nature-teaches/fr/soutenir/#validators). Les contributions sont créditées par leur nom si vous le souhaitez, et partagées aux mêmes conditions que le reste du site (voir Licence et métadonnées).

**Comment contribuer** (toutes les étapes, y compris pour une première contribution, sont dans [CONTRIBUTING.md](CONTRIBUTING.md), en anglais ; tout le monde suit le [Code de conduite](CODE_OF_CONDUCT.md))

1. Faites un fork de ce dépôt sur GitHub (le bouton « Fork » en haut à droite), puis modifiez les fichiers dans votre fork, sur GitHub ou sur votre ordinateur.
2. Ne modifiez que les textes de votre langue (ci-dessous). Gardez tel quel tout ce qui est entre les balises `<1>…</1>`, ainsi que les nombres et les noms.
3. Ouvrez une pull request depuis votre fork, avec votre langue dans le titre, par exemple « Swahili : corrections de la page d'accueil ». Indiquez dans la description les pages que vous avez vérifiées.
4. Pas sur GitHub ? Utilisez le [formulaire](https://arcg.is/ej8ba1) et écrivez « validator » et votre langue dans le message ; les textes vous sont envoyés sous forme de document.

**Où sont les textes**

| Quoi | Langues | Fichier | Comment c'est écrit |
|---|---|---|---|
| Pages du site | portugais, swahili, isiZulu, arabe, amharique | `i18n/pt.txt`, `i18n/sw.txt`, `i18n/zu.txt`, `i18n/ar.txt`, `i18n/am.txt` | Des blocs `#id`, puis le texte. Le texte anglais avec le même `#id` est dans `i18n/en.txt` |
| Jeu Ground Truth | portugais, swahili, isiZulu, arabe, amharique | `game/text.js` | `"English text": "traduction",` |
| Menus de Tender Desk | français, swahili, isiZulu, portugais, arabe, amharique | `tender-desk/text.js` | Une liste par texte : `["anglais", "français", "swahili", "isiZulu", "portugais", "arabe", "amharique"]` |
| Mots que Tender Desk cherche dans les appels d'offres | français, portugais, arabe, swahili, amharique, isiZulu | `tender-desk/core.js`, `PACKS` (exigences) et `SITE_WORDS` (vérification du site, les six) | Mots séparés par `\|`. `rule` : les mots qui marquent une exigence (« doit », « date de clôture ») ; les trois `groups` : conditions de participation, forme et délais, prix ; `knock` : les mots des clauses qui écartent une offre. Si le code est difficile à lire, indiquez les mots faux et les mots manquants dans la pull request ou le formulaire, et ils seront ajoutés pour vous |

Après une fusion, les pages générées sont reconstruites avec `python3 i18n/build.py` (voir Traductions).

## Publier

Dans les paramètres du dépôt, sous Pages, choisissez « Deploy from a branch », branche `main`, dossier `/ (root)`.

## Le formulaire (inscription et réservation)

Un seul formulaire Survey123, https://arcg.is/ej8ba1, sert aux deux. Champs : ce que la personne souhaite (des nouvelles des conférences et du stage d'été, une conférence, une formation ou un atelier, une séance Ground Truth), l'offre demandée (cadrage individuel, suivi individuel, plan de gestion environnementale, séance de groupe, atelier d'une journée), organisation, format, langue, taille du groupe, dates souhaitées, lieu, message, nom, e-mail et consentement, avec un lien vers la note de confidentialité.

## Avant la mise en ligne

Les deux boutons (inscription et réservation) renvoient au formulaire Survey123 https://arcg.is/ej8ba1.

## Liens partagés : ne pas modifier

Ces adresses figurent dans des publications LinkedIn et d'autres documents partagés. Ne les renommez pas, ne les déplacez pas, ne les supprimez pas, et ne réutilisez pas leurs ancres pour autre chose :

- `/ground-truth-session/` (la vidéo reste en haut, `#video`), `/game/`, `/#book` (la section « Travailler avec moi » de la page d'accueil)
- `/emp/`, `/fr/pge/` et leurs ancres (`#offer`, `#video`, `#pilot`, `#limits`, `#fees`, `#why`), et les autres pages d'offres avec leurs jumelles dans `fr/`
- `media/emp.mp4`, le formulaire https://arcg.is/ej8ba1, https://github.com/lindangulopez/footprint-watch-demo

## Plus tard

Quand une conférence est en ligne, remplacez son étiquette de statut par un lien vers la vidéo.

## Licence et métadonnées

Copyright (c) 2026 Linda Angulo Lopez. Depuis le 19 décembre 2026, trois régimes s'appliquent :

| Quoi | Conditions |
|---|---|
| Le code : HTML, CSS, JavaScript et Python, y compris le jeu, l'application Tender Desk et les scripts de traduction | [MIT](LICENSE) |
| Les textes dans toutes les langues, les cartes et le plateau de jeu dans `img/`, `tender-desk/example-tender.pdf` (et ses traductions) et `tender-desk/examples/` | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr) : réutilisez-les en créditant Linda Angulo Lopez, avec un lien vers le site |
| Les vidéos, leurs sous-titres et leurs images d'affiche dans `media/`, ainsi que la narration et la voix qu'elles contiennent | Tous droits réservés. Vous pouvez y faire un lien. Demandez avant de les copier, de les modifier ou de les publier ailleurs, ou d'utiliser la voix de quelque manière que ce soit, y compris pour entraîner ou cloner une voix |

`codemeta.json` décrit le logiciel (CodeMeta 4.0).

Ces éléments sont l'œuvre d'autres personnes et gardent leur propre licence :

- PDF.js, dans `tender-desk/vendor/` : Apache 2.0, voir `tender-desk/vendor/LICENSE-pdfjs`
- Photos : Paris par Yann Caradec (CC BY-SA 2.0) ; la forêt de Fontainebleau par Thesupermat (CC BY-SA 3.0) ; l'océan Indien à Margate par Bernard Dupont (CC BY-SA 2.0) ; des zèbres dans le parc national de Pilanesberg par South African Tourism (CC BY 2.0). Certaines apparaissent aussi dans les vidéos
- Données cartographiques et satellitaires : Natural Earth (domaine public) ; © les contributeurs d'OpenStreetMap (ODbL) ; données Copernicus Sentinel-2 modifiées (2019, 2026) ; liste des mines en activité du ministère sud-africain des Ressources minérales et pétrolières (Department of Mineral and Petroleum Resources)
