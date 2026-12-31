# Restaurer la terre après la mine

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25578077.svg)](https://doi.org/10.5281/zenodo.25578077)

*In English: [README.md](README.md).*

La réhabilitation minière avec la nature et avec les personnes qui vivent sur la terre, par Linda Angulo Lopez, écologue fonctionnelle. Toutes les étapes d'une mine sont concernées : prospection, planification, travail quotidien et fermeture.

**Le site :** https://lindangulopez.github.io/what-nature-teaches/fr/

**Avec la contribution de :**

- [Mohamed Ahmed Marei](https://lindangulopez.github.io/what-nature-teaches/graduates/mohamed-ahmed-marei/) : relecture de l'arabe, et recherche de texte en arabe dans Tender Desk
- [Angela Wallace](https://lindangulopez.github.io/what-nature-teaches/graduates/angela-wallace/) : test du site, et fiche d'information sur la restauration des terres après la bauxite à Saint Ann, en Jamaïque
- [Naomi Zurcher](https://lindangulopez.github.io/what-nature-teaches/graduates/naomi-zurcher/) : commentaires qui ont amélioré les leçons sur l'eau et les plantes
- [Emmanuel Boakye](https://lindangulopez.github.io/what-nature-teaches/graduates/emmanuel-boakye/), fondateur de l'African Reproducibility Network (AREN) : conseiller stratégique pour les financements et le réseau, aide à la recherche de financements pour la formation professionnelle

**Citer :** Angulo Lopez, L. (2026). *What nature teaches: restoring land after mining* (v1.1.0). Zenodo. https://doi.org/10.5281/zenodo.25664073

## Ce qu'il y a ici

- **Ground Truth** (`game/`, `fr/jeu/`) : un jeu de stratégie gratuit, douze saisons pour restaurer la terre après la mine, avec le consentement de la communauté.
- **Tender Desk** (`tender-desk/`) : une application gratuite qui lit les appels d'offres et les plans de réhabilitation minière sur votre propre appareil. Notes pour les développeurs : [tender-desk/README.fr.md](tender-desk/README.fr.md).
- **Les pages** : offres et tarifs, conférences gratuites, stage d'été, actualités et soutien.
- **Huit langues** : l'anglais et le français sont écrits à la main. L'espagnol a été traduit avec l'IA, et Linda, qui travaille en espagnol, doit encore le vérifier. Le portugais, le swahili, l'isiZulu, l'arabe et l'amharique ont été traduits avec l'IA et doivent encore être vérifiés par une personne qui parle couramment la langue.
- **Formation professionnelle** (`fr/formation-professionnelle/`, `hubs/`) : des leçons gratuites sur la réhabilitation des mines pour 21 pôles, du sol à l'océan, avec un test de 40 questions et un certificat, en ligne et en PDF.
- **Un réseau à travers l'Afrique** : 20 pôles de 2027 à 2037, et un dans les Caraïbes (Kingston, en Jamaïque, 2028), avec des relais qui partent de chaque pôle vers d’autres lieux ([issue #14](https://github.com/lindangulopez/what-nature-teaches/issues/14)).
- **Le lancement, prévu pour 2027** : deux pôles, Accra et Johannesburg, chacun avec deux places de coresponsable, et 20 lieux dans 11 pays et en Guyane : cinq au Ghana, cinq en Afrique du Sud, et dix dans les Caraïbes et ailleurs en Afrique. Kingston et Lusaka suivent en 2028. Partenaires, sponsors et bénévoles sont recherchés ([issue #18](https://github.com/lindangulopez/what-nature-teaches/issues/18)).

HTML, CSS et JavaScript simples, publiés avec GitHub Pages. Pas de framework, rien à installer.

## Où sont les choses

| Dossier | Quoi |
|---|---|
| `index.html`, `fr/index.html` | Page d'accueil : offres, tarifs, inscription |
| `emp/`, `restoration/`, `value-chains/`, `ground-truth-session/`, `decolonising-technology/` (en français : `fr/pge/`, `fr/restauration/`, `fr/chaines-de-valeur/`, `fr/seance-ground-truth/`, `fr/decoloniser-la-technologie/`) | Une page par offre, avec les tarifs |
| `summer-camp/` (`fr/stage-ete/`) | Le stage d'été à Fontainebleau |
| `references/` | Tous les documents utilisés par le site, avec un lien et un court résumé (en anglais), et une recherche par mot-clé. Modifiez `references/src/`, puis lancez `python3 references/src/build.py`. Aucune copie des documents n'est conservée |
| `search/` | Recherche sur tout le site, en huit langues. **Après toute modification d'une page, lancer `python3 search/build.py` en dernier** ; `--check` dit si les listes sont à jour |
| `events/`, `fr/evenements/` | Les prochains événements, avec un fichier d'agenda pour chacun |
| `news/`, `fr/actualites/` | Actualités et blog : conférences, compte rendu de l'appel aux partenaires et sa carte |
| `support/`, `fr/soutenir/` | Mécènes, relecteurs de langue et réseau de pôles |
| `about/`, `fr/a-propos/` | Biographie |
| `game/`, `tender-desk/` | Les deux outils |
| `es/`, `pt/`, `sw/`, `zu/`, `ar/`, `am/` | Pages générées : **ne pas modifier à la main** |
| `i18n/` | Textes des pages générées, et `build.py` |
| `img/`, `media/` | Images, cartes, icônes et vidéos |
| `style.css`, `privacy.html`, `terms.html` | Styles ; note de confidentialité ; conditions d'utilisation |

## Aider à vérifier une langue

Travail bénévole, idéalement sur GitHub, crédité par votre nom si vous le souhaitez. Voir la [page Soutenir](https://lindangulopez.github.io/what-nature-teaches/fr/soutenir/#validators), [CONTRIBUTING.md](CONTRIBUTING.md) (en anglais) et le [Code de conduite](CODE_OF_CONDUCT.md).

1. Faites un fork de ce dépôt sur GitHub (le bouton « Fork » en haut à droite), puis modifiez les fichiers dans votre fork, sur GitHub ou sur votre ordinateur.
2. Ne modifiez que les textes de votre langue (voir [où sont les textes](CONTRIBUTING.md#where-the-texts-are), en anglais). Gardez tel quel tout ce qui est entre les balises `<1>…</1>`, ainsi que les nombres et les noms.
3. Ouvrez une pull request depuis votre fork, avec votre langue dans le titre, par exemple « Swahili : corrections de la page d'accueil ». Indiquez dans la description les pages que vous avez vérifiées.
4. Pas sur GitHub ? Utilisez le [formulaire](https://arcg.is/ej8ba1) et écrivez « validator » et votre langue dans le message ; les textes vous sont envoyés sous forme de document.

## Pour la maintenance

- **Pages générées** : après avoir modifié une page anglaise, lancez `python3 i18n/build.py list` pour voir les textes manquants, ajoutez-les dans `i18n/*.txt`, puis lancez `python3 i18n/build.py`.
- **Tender Desk** : après une modification, augmentez le numéro `?v=` dans `tender-desk/index.html`.
- **Publier** : Settings, Pages, « Deploy from a branch », branche `main`, dossier `/ (root)`.
- **Formulaire** : l'inscription et la réservation utilisent un seul formulaire Survey123, https://arcg.is/ej8ba1.
- **Conférences** : quand une conférence est en ligne, remplacez son étiquette de statut par un lien vers la vidéo.

## Liens partagés : ne pas modifier

Ces adresses figurent dans des publications LinkedIn et d'autres documents partagés. Ne les renommez pas, ne les déplacez pas, ne les supprimez pas, et ne réutilisez pas leurs ancres pour autre chose :

- `/ground-truth-session/` (la vidéo reste en haut, `#video`), `/game/`, `/#book` (la section « Travailler avec moi » de la page d'accueil)
- `/emp/`, `/fr/pge/` et leurs ancres (`#offer`, `#video`, `#pilot`, `#limits`, `#fees`, `#why`), et les autres pages d'offres avec leurs jumelles dans `fr/`
- `media/emp.mp4`, le formulaire https://arcg.is/ej8ba1, https://github.com/lindangulopez/footprint-watch-demo

## Licence et métadonnées

Copyright (c) 2026 Linda Angulo Lopez. Depuis le 19 décembre 2026, trois régimes s'appliquent :

| Quoi | Conditions |
|---|---|
| Le code : HTML, CSS, JavaScript et Python, y compris le jeu, l'application Tender Desk et les scripts de traduction | [MIT](LICENSE) |
| Les textes dans toutes les langues, les cartes et le plateau de jeu dans `img/`, `tender-desk/example-tender.pdf` (et ses traductions) et `tender-desk/examples/` | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr) : réutilisez-les en créditant Linda Angulo Lopez, avec un lien vers le site |
| Les vidéos, leurs sous-titres et leurs images d'affiche dans `media/`, ainsi que la narration et la voix qu'elles contiennent | Tous droits réservés. Vous pouvez y faire un lien. Demandez avant de les copier, de les modifier ou de les publier ailleurs, ou d'utiliser la voix de quelque manière que ce soit, y compris pour entraîner ou cloner une voix |

`codemeta.json` décrit le logiciel (CodeMeta 4.0), `CITATION.cff` donne la citation (« Cite this repository » sur GitHub), et `.zenodo.json` contient les informations pour la notice Zenodo de chaque version publiée. Les nouvelles personnes qui contribuent sont à nommer dans les trois.

Ces éléments sont l'œuvre d'autres personnes et gardent leur propre licence :

- La fiche d'information sur Saint Ann, `hubs/johannesburg/saint-ann-fact-sheet.pdf` : par Angela Wallace. Demandez-lui avant de la réutiliser
- PDF.js, dans `tender-desk/vendor/` : Apache 2.0, voir `tender-desk/vendor/LICENSE-pdfjs`
- Photos : Paris par Yann Caradec (CC BY-SA 2.0) ; la forêt de Fontainebleau par Thesupermat (CC BY-SA 3.0) ; l'océan Indien à Margate par Bernard Dupont (CC BY-SA 2.0) ; des zèbres dans le parc national de Pilanesberg par South African Tourism (CC BY 2.0). Certaines apparaissent aussi dans les vidéos
- Données cartographiques et satellitaires : Natural Earth (domaine public) ; © les contributeurs d'OpenStreetMap (ODbL) ; données Copernicus Sentinel-2 modifiées (2019, 2026) ; liste des mines en activité du ministère sud-africain des Ressources minérales et pétrolières (Department of Mineral and Petroleum Resources)

