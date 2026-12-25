# Restoring land after mining

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25578077.svg)](https://doi.org/10.5281/zenodo.25578077)

*En français : [README.fr.md](README.fr.md).*

Mine rehabilitation with nature and with the people who live on the land, by Linda Angulo Lopez, functional ecologist.

**The site:** https://lindangulopez.github.io/what-nature-teaches/

**Cite:** Angulo Lopez, L. (2026). *What nature teaches: restoring land after mining* (v1.0.0). Zenodo. https://doi.org/10.5281/zenodo.25578078

## What is here

- **Ground Truth** (`game/`): a free strategy game, twelve seasons to restore land after mining, with the community's consent.
- **Tender Desk** (`tender-desk/`): a free app that reads mine rehabilitation tenders and plans on your own device. Notes for developers: [tender-desk/README.md](tender-desk/README.md).
- **The pages**: offers and fees, free talks, the summer camp, news, and support.
- **Seven languages**: English and French are written by hand. Portuguese, Swahili, isiZulu, Arabic and Amharic were translated with AI and still need a check by a fluent speaker.
- **A network across Africa**: 20 hubs, two a year from 2027 to 2036, each with five spokes ([issue #14](https://github.com/lindangulopez/what-nature-teaches/issues/14)).

Plain HTML, CSS and JavaScript, published with GitHub Pages. No framework, nothing to install.

## Where things are

| Folder | What |
|---|---|
| `index.html` | Home page: offers, fees, sign-up |
| `emp/`, `restoration/`, `value-chains/`, `ground-truth-session/`, `decolonising-technology/` | One page per offer, with fees |
| `talks/`, `summer-camp/` | The free talks; the Fontainebleau summer camp |
| `vocational-training/` | Vocational training in mine rehabilitation, in preparation: sponsors and training partners wanted |
| `news/` | News and blog: talks, the partners call report and its map |
| `support/` | Sponsors, language checkers and the hub network |
| `about/` | Biography |
| `game/`, `tender-desk/` | The two tools |
| `fr/` | French pages, edited by hand |
| `pt/`, `sw/`, `zu/`, `ar/`, `am/` | Generated pages: **do not edit by hand** |
| `i18n/` | Texts for the generated pages, and `build.py` |
| `img/`, `media/` | Images, maps, icons and videos |
| `style.css`, `privacy.html`, `terms.html` | Styles; privacy note; terms of use |

## Help check a language

Volunteer work, ideally on GitHub, credited by name if you wish. See the [support page](https://lindangulopez.github.io/what-nature-teaches/support/#validators), [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).

1. Fork this repository on GitHub (the "Fork" button at the top right), then edit the files in your fork, on GitHub or on your computer.
2. Change only the texts in your language (see [where the texts are](CONTRIBUTING.md#where-the-texts-are)). Keep everything inside `<1>…</1>` tags, numbers and names as they are.
3. Open a pull request from your fork, with your language in its title, for example "Swahili: corrections to the home page". Say in the description which pages you checked.
4. Not on GitHub? Use the [form](https://arcg.is/ej8ba1) and write "validator" and your language in the message; the texts come to you as a document.

## For the maintainer

- **Generated pages**: after editing an English page, run `python3 i18n/build.py list` to see the missing texts, add them to `i18n/*.txt`, then run `python3 i18n/build.py`. It writes nothing if a text is missing or a shared anchor would disappear. The translated heading anchors are in `i18n/anchors.json`: don't change them by hand.
- **Tender Desk**: after a change, raise the `?v=` number in `tender-desk/index.html`.
- **Publish**: Settings, Pages, "Deploy from a branch", branch `main`, folder `/ (root)`.
- **Form**: sign-up and booking both use one Survey123 form, https://arcg.is/ej8ba1.
- **Talks**: when a talk is out, change its status label to a link to the video.

## Shared links: do not change

These addresses are in LinkedIn posts and other shared material. Do not rename, move or remove them, and do not reuse their anchors for something else:

- `/ground-truth-session/` (the video stays at the top, `#video`), `/game/`, `/#book` (the "Work with me" section of the home page)
- `/emp/`, `/fr/pge/` and their anchors (`#offer`, `#video`, `#pilot`, `#limits`, `#fees`, `#why`), and the other offer pages with their `fr/` twins
- `media/emp.mp4`, the form https://arcg.is/ej8ba1, https://github.com/lindangulopez/footprint-watch-demo

## Licence and metadata

Copyright (c) 2026 Linda Angulo Lopez. From 19 December 2026, three sets of terms apply:

| What | Terms |
|---|---|
| Code: HTML, CSS, JavaScript and Python, including the game, the Tender Desk app and the translation scripts | [MIT](LICENSE) |
| Texts in all languages, the maps and game board in `img/`, `tender-desk/example-tender.pdf` and `tender-desk/examples/` | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): reuse them with credit to Linda Angulo Lopez and a link to the site |
| Videos, their captions and poster images in `media/`, and the narration and voice in them | All rights reserved. You may link to them. Ask before you copy, edit or publish them elsewhere, or use the voice in any way, including to train or clone a voice |

`codemeta.json` describes the software (CodeMeta 4.0), and `CITATION.cff` gives the citation (GitHub's "Cite this repository"; Zenodo reads it for each release).

These parts are by other people and keep their own licences:

- PDF.js, in `tender-desk/vendor/`: Apache 2.0, see `tender-desk/vendor/LICENSE-pdfjs`
- Photos: Paris by Yann Caradec (CC BY-SA 2.0); the forest of Fontainebleau by Thesupermat (CC BY-SA 3.0); the Indian Ocean at Margate by Bernard Dupont (CC BY-SA 2.0); zebras in Pilanesberg National Park by South African Tourism (CC BY 2.0). Some also appear in the videos
- Map and satellite data: Natural Earth (public domain); © OpenStreetMap contributors (ODbL); modified Copernicus Sentinel-2 data (2019, 2026); list of operating mines from the South African Department of Mineral and Petroleum Resources

