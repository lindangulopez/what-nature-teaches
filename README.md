# Restoring land after mining

Mine rehabilitation with nature and with the people who live on the land: Environmental Management Plans, talks, trainings and one-to-one support by Linda Angulo Lopez, functional ecologist.

Static site for GitHub Pages: plain HTML, CSS and JavaScript. Only the Portuguese, Swahili, isiZulu, Arabic and Amharic pages are generated (see Translations).

- `index.html`: short home page: the offers (links to their pages), a fees table (one-to-one fees and the main fees of each offer), a Special offers card (talks, summer camp), sign-up
- `talks/`, `fr/conferences/`: the three free talks, with two maps
- `summer-camp/`, `fr/stage-ete/`: the Fontainebleau summer camp, summer 2027
- `support/`, `fr/soutenir/`: call for sponsors and grant partners (free talks, the Swahili and isiZulu check, community sessions); English and French only for now, not yet in `i18n/build.py`
- `about/`, `fr/a-propos/`: intro and place cards from the personal knowledge base home page (photos credited on the page), the full biography, links back to https://lindangulopez.github.io/personal_knowledge_base/
- `privacy.html`: privacy note for the sign-up form
- Icons: `favicon.ico` (16, 32, 48), `icon.svg` (the source: a sprout growing from the benches of an old pit), `apple-touch-icon.png` (180), `site.webmanifest`, and PNGs from 16 to 1024 px in `img/icons/`. Social images: `img/social-1200x630.png` (link previews, set as `og:image` on the two home pages) and `img/social-1080x1080.png` (square posts)
- `style.css`: styles (light and dark)
- `emp/index.html` and `fr/pge/index.html`: Environmental Management Plans with GeoAI, offers and fees (EN, FR)
- `restoration/`, `value-chains/`, `ground-truth-session/`, `decolonising-technology/` and their French versions under `fr/` (`restauration/`, `chaines-de-valeur/`, `seance-ground-truth/`, `decoloniser-la-technologie/`): one page per offer, with fees
- `game/index.html`: Ground Truth, a strategy game (restoration, consent, local value chains); plain JavaScript, no build
- `tender-desk/`: Tender Desk, a free app for answering mine rehabilitation tenders in Africa. It runs in the browser, with menus in English, French, Portuguese, Swahili, isiZulu, Arabic (right to left) and Amharic, and keeps the work on the person's device. Its rules (`core.js`) read tenders in English, French, Portuguese, Arabic, Swahili, Amharic and isiZulu (a first draft); the site check reads all seven (`SITE_WORDS`; all but English, French and Portuguese are a first draft; `node tender-desk/examples/site_check.cjs` checks that every language finds the points the English finds in the example tenders, which between them mention all 14 points, that every example plan mentions all 14, and that each plan commitment gets the same site points in every language). The Arabic, Swahili, Amharic and isiZulu rules still need a check by a fluent speaker. A tender in any other language is refused, and so is a tender of more than 150 pages (`LIMIT` in `app.js`). Step 1 also offers a commitments mode for environmental management plans in English, French, Portuguese, Swahili, isiZulu, Arabic and Amharic (`TD.commitments`, one rule pack per language in `C_PACKS`; all but English are a first draft, tested on the example plans only): up to 300 pages, read 100 pages at a time, with a hint where the management programme starts, a site check step showing which of the 14 site points the plan mentions, an export in the menu language (`ccsvRows` in `app.js`; quotes stay in the plan's language) that tags each commitment with its site points (`TD.siteTags`) and adds one row per point: how many commitments, "Mentioned, no commitment" or "Not in the plan", and an example plan in seven languages (`tender-desk/examples/plan.pdf`, `plan.fr.pdf` and so on, up to `plan.am.pdf`; the Arabic one lists its measures instead of tables, which Arabic PDFs mix up; built by `plan.py`, translated with AI and not yet checked; the app opens the one in the menu language, and `?example=plan&lang=ar` or `lang=am` opens those; `node tender-desk/examples/plan_check.cjs` checks that every commitment in it is found, and nothing else). After a change, raise the `?v=` number in its `index.html`
- `tender-desk/examples/`: five invented tenders, one for each measure of the game (land, water, trust, knowledge, wealth). Each is in English (`land.pdf`), French, Portuguese and Swahili (`land.fr.pdf`, `land.pt.pdf`, `land.sw.pdf`); all five are also in Arabic, Amharic and isiZulu (`land.ar.pdf`, `land.am.pdf`, `land.zu.pdf` and so on); these three languages were translated with AI and not yet checked. The language buttons on the home page open it with `tender-desk/?example=land&tender=ar` and so on. `node tender-desk/examples/check.cjs` checks that Tender Desk finds every requirement clause of every example, in every language, and nothing else: run it after changing the search rules in `tender-desk/core.js`. The game links to them with `tender-desk/?example=land&lang=pt`, and the app opens the version in the menu language (English when there is none in that language). To change a clause, edit `build.py` (English) or `lang_fr.py`, `lang_pt.py`, `lang_sw.py` there and run `build.py`. The translations were written with AI and still need a check by a fluent speaker.
- `tender-desk/example-tender.pdf`: the Musanza tender ("A whole mine site"), an invented call for the rehabilitation of a whole closed copper mine in Zambia. It has no game page of its own but holds clauses for all five measures of the game (topsoil and native plants, water quality, village meetings, open field data, local workers). It is in English and in French, Portuguese, Swahili, isiZulu, Arabic and Amharic (`example-tender.fr.pdf` and so on; translated with AI, not yet checked). `tender-desk/?example=site` opens it in the menu language, `?example=site&lang=sw` in Swahili with Swahili menus, `?example=site&tender=ar` in Arabic, also with other menus (`&tender=ar&lang=en`). The site links to it from the home page (the button beside "Commitments mode"), the game start page, the game's side panel and end-of-game report, and the Ground Truth session page. Edit and rebuild it with `python3 tender-desk/examples/musanza.py` (all seven languages are in that file); `check.cjs` checks that Tender Desk finds its 22 requirements in every language, and `site_check.cjs` that every language finds its site points on the same page as the English. The pass mark is numbered 7.1, as 6.1 in the game tenders, so that it starts a clause of its own.
- `pt/`, `sw/`, `zu/`, `ar/`, `am/`: the site in Portuguese, Swahili, isiZulu, Arabic (right to left) and Amharic, generated: do not edit by hand

## Translations

The Portuguese, Swahili, isiZulu, Arabic and Amharic pages are built from the English pages and the texts in `i18n/pt.txt`, `i18n/sw.txt`, `i18n/zu.txt`, `i18n/ar.txt` and `i18n/am.txt`. Arabic pages get `dir="rtl"`; the game inside them stays in English, left to right, until its texts are translated. After editing an English page:

1. `python3 i18n/build.py list` shows the texts that still need a translation.
2. Add them to the two files, then run `python3 i18n/build.py`.

The game's texts are in `game/text.js`, the app's in `tender-desk/text.js`. The Portuguese, Swahili, isiZulu, Arabic and Amharic were written with AI and still need a check by a fluent speaker. French pages in `fr/` are edited by hand. Videos stay in English.

## Check a language

Contributions are currently volunteer work, ideally made on GitHub. Volunteers who speak a language fluently can check it: see the [support page](https://lindangulopez.github.io/what-nature-teaches/support/#validators). Contributions are credited by name if you wish, and are shared under the same terms as the rest of the site (see Licence and metadata).

**How to contribute** (the full steps, for first-time contributors too, are in [CONTRIBUTING.md](CONTRIBUTING.md); everyone follows the [Code of Conduct](CODE_OF_CONDUCT.md))

1. Fork this repository on GitHub (the "Fork" button at the top right), then edit the files in your fork, on GitHub or on your computer.
2. Change only the texts in your language (below). Keep everything inside `<1>…</1>` tags, numbers and names as they are.
3. Open a pull request from your fork, with your language in its title, for example "Swahili: corrections to the home page". Say in the description which pages you checked.
4. Not on GitHub? Use the [form](https://arcg.is/ej8ba1) and write "validator" and your language in the message; the texts come to you as a document.

**Where the texts are**

| What | Languages | File | How it is written |
|---|---|---|---|
| Site pages | Portuguese, Swahili, isiZulu, Arabic, Amharic | `i18n/pt.txt`, `i18n/sw.txt`, `i18n/zu.txt`, `i18n/ar.txt`, `i18n/am.txt` | Blocks of `#id`, then the text. The English text with the same `#id` is in `i18n/en.txt` |
| Ground Truth game | Portuguese, Swahili, isiZulu, Arabic, Amharic | `game/text.js` | `"English text": "translation",` |
| Tender Desk menus | French, Swahili, isiZulu, Portuguese, Arabic, Amharic | `tender-desk/text.js` | One list per text: `["English", "French", "Swahili", "isiZulu", "Portuguese", "Arabic", "Amharic"]` |
| Words Tender Desk looks for in tenders | French, Portuguese, Arabic, Swahili, Amharic, isiZulu | `tender-desk/core.js`, `PACKS` (requirements) and `SITE_WORDS` (site check, all six) | Words separated by `\|`. `rule`: words that mark a requirement ("must", "closing date"); the three `groups`: eligibility, format and deadline, price; `knock`: words for clauses that exclude a bid. If the code is hard to read, list the wrong and the missing words in the pull request or the form, and they will be added for you |

After a merge, the generated pages are rebuilt with `python3 i18n/build.py` (see Translations).

## Publish

In the repository settings, under Pages, choose "Deploy from a branch", branch `main`, folder `/ (root)`.

## The form (sign-up and booking)

One Survey123 form, https://arcg.is/ej8ba1, does both. Fields: what the person would like (news of the talks and summer camp, a talk, a training or workshop, a Ground Truth session), the offer requested (one-to-one scoping, one-to-one follow-up, Environmental Management Plan, a group session, a full-day workshop), organisation, format, language, group size, preferred dates, location, message, name, email and consent, linking to the privacy note.

## Before going live

Both buttons (sign-up and booking) link to the Survey123 form at https://arcg.is/ej8ba1.

## Shared links: do not change

These addresses are in LinkedIn posts and other shared material. Do not rename, move or remove them, and do not reuse their anchors for something else:

- `/ground-truth-session/` (the video stays at the top, `#video`), `/game/`, `/#book` (the "Work with me" section of the home page)
- `/emp/`, `/fr/pge/` and their anchors (`#offer`, `#video`, `#pilot`, `#limits`, `#fees`, `#why`), and the other offer pages with their `fr/` twins
- `media/emp.mp4`, the form https://arcg.is/ej8ba1, https://github.com/lindangulopez/footprint-watch-demo

## Later

When a talk is out, change its status label to a link to the video.

## Licence and metadata

Copyright (c) 2026 Linda Angulo Lopez. From 19 December 2026, three sets of terms apply:

| What | Terms |
|---|---|
| Code: HTML, CSS, JavaScript and Python, including the game, the Tender Desk app and the translation scripts | [MIT](LICENSE) |
| Texts in all languages, the maps and game board in `img/`, `tender-desk/example-tender.pdf` and `tender-desk/examples/` | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): reuse them with credit to Linda Angulo Lopez and a link to the site |
| Videos, their captions and poster images in `media/`, and the narration and voice in them | All rights reserved. You may link to them. Ask before you copy, edit or publish them elsewhere, or use the voice in any way, including to train or clone a voice |

`codemeta.json` describes the software (CodeMeta 4.0).

These parts are by other people and keep their own licences:

- PDF.js, in `tender-desk/vendor/`: Apache 2.0, see `tender-desk/vendor/LICENSE-pdfjs`
- Photos: Paris by Yann Caradec (CC BY-SA 2.0); the forest of Fontainebleau by Thesupermat (CC BY-SA 3.0); the Indian Ocean at Margate by Bernard Dupont (CC BY-SA 2.0); zebras in Pilanesberg National Park by South African Tourism (CC BY 2.0). Some also appear in the videos
- Map and satellite data: Natural Earth (public domain); © OpenStreetMap contributors (ODbL); modified Copernicus Sentinel-2 data (2019, 2026); list of operating mines from the South African Department of Mineral and Petroleum Resources
