# Contributing

Thank you for helping. This is a small, open site on restoring land after mining, with a free strategy game, [Ground Truth](https://lindangulopez.github.io/what-nature-teaches/game/), and a free bid app, [Tender Desk](https://lindangulopez.github.io/what-nature-teaches/tender-desk/). It is plain HTML, CSS and JavaScript: no framework and nothing to install to read or edit it.

The rule of the game is Ubuntu: nothing about the land without the people who live on it. The same goes for this project. Be kind, assume good faith, and say so when you do not know. Everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md) (Contributor Covenant 2.1).

## Ways to help

- **Check a language you speak well.** Most texts in Portuguese, Swahili, isiZulu, Arabic and Amharic were written with AI and have not been checked yet. This is the most useful help, and the easiest place to start. The Spanish was also written with AI: Linda checks it, and corrections are welcome.
- **Report a problem.** A wrong word, a broken link, a page that is hard to read on a phone, a tender the app reads badly: open an [issue](https://github.com/lindangulopez/what-nature-teaches/issues/new/choose) and pick "Something is broken" or "Language check".
- **Share an idea or ask a question.** Use the [discussions](https://github.com/lindangulopez/what-nature-teaches/discussions), for example [how to start contributing](https://github.com/lindangulopez/what-nature-teaches/discussions/11) or [which language should come next](https://github.com/lindangulopez/what-nature-teaches/discussions/13).
- **Work together** on a talk, a workshop or a game session: see [Collaboration](https://github.com/lindangulopez/what-nature-teaches/discussions/12).

Issues labelled [translation](https://github.com/lindangulopez/what-nature-teaches/labels/translation) and [good first issue](https://github.com/lindangulopez/what-nature-teaches/labels/good%20first%20issue) are a good start. The [project board](https://github.com/users/lindangulopez/projects/19/views/2) shows what is open, in progress and done, and the [milestones](https://github.com/lindangulopez/what-nature-teaches/milestones) show the plan to 2037. Say in a comment that you are working on one, so that two people do not do the same work.

## Not on GitHub?

Use the [form](https://arcg.is/ej8ba1) and write "validator" and your language in the message. The texts come to you as a document, and your corrections are added for you.

## Your first change, on the GitHub website

You need a free GitHub account, nothing else.

1. Click **Fork** at the top right of this page. You get your own copy of the project.
2. In your copy, open the file for your language (see the table below) and click the pencil icon to edit it.
3. Change only the texts in your language. Keep tags such as `<1>…</1>`, numbers and names as they are.
4. Click **Commit changes**, with a short message such as "Swahili: home page, first section".
5. Click **Contribute**, then **Open pull request**. Put your language in the title, for example "Swahili: corrections to the home page", and say in the description which pages or files you checked.

Every pull request gets a reply. If something needs to change, the reply says what and why.

## Where the texts are

| What | Languages | File | How it is written |
|---|---|---|---|
| Site pages | Spanish, Portuguese, Swahili, isiZulu, Arabic, Amharic | `i18n/es.txt`, `i18n/pt.txt`, `i18n/sw.txt`, `i18n/zu.txt`, `i18n/ar.txt`, `i18n/am.txt` | Blocks of `#id`, then the text. The English text with the same `#id` is in `i18n/en.txt` |
| Site pages in French | French | `fr/` | Ordinary HTML pages, edited by hand |
| Ground Truth game | French, Spanish, Portuguese, Swahili, isiZulu, Arabic, Amharic | French: `game/game.js` (`FR`); the others: `game/text.js` | `"English text": "translation",` |
| Tender Desk menus | French, Swahili, isiZulu, Portuguese, Arabic, Amharic, Spanish | `tender-desk/text.js` | One list per text: `["English", "French", "Swahili", "isiZulu", "Portuguese", "Arabic", "Amharic", "Spanish"]` |
| Words Tender Desk looks for in tenders | French, Spanish, Portuguese, Arabic, Swahili, Amharic, isiZulu | `tender-desk/core.js`, `PACKS` (requirements) and `SITE_WORDS` (the 14 site points) | Words separated by `\|`. `rule`: words that mark a requirement ("must", "closing date"); the three `groups`: eligibility, format and deadline, price; `knock`: words for clauses that exclude a bid |
| Example tenders that the game links to (land, water, trust, knowledge, wealth) | English, French, Spanish, Portuguese, Swahili, isiZulu, Arabic, Amharic | `tender-desk/examples/build.py` (English), `lang_fr.py`, `lang_es.py`, `lang_pt.py`, `lang_sw.py`, `lang_zu.py`, `lang_ar.py`, `lang_am.py` | Python lists of sentences, one clause per line |
| The Musanza tender, "A whole mine site" (`tender-desk/example-tender.pdf` and its translations) | English, French, Spanish, Portuguese, Swahili, isiZulu, Arabic, Amharic | `tender-desk/examples/musanza.py`, all eight languages in one file (section names and the fixed clauses of section 3 come from `build.py` and the `lang_*.py` files) | Python lists of sentences, one clause per line |

If the code in `core.js` is hard to read, list the wrong and the missing words in your pull request or in an issue: they will be added for you.

**Do not edit** `es/`, `pt/`, `sw/`, `zu/`, `ar/` and `am/` by hand: these pages are generated from the English pages and the files in `i18n/`, and any change there is lost at the next build.

## When you check a language

- Read the English text first, then yours: the meaning matters more than the words.
- Use the words people use in your country. Say which country in the pull request (for example Portuguese from Portugal, Mozambique or Angola).
- In the tenders and in Tender Desk, use the words real tenders use: "must" in a tender is not the same as "should".
- When a word is uncertain, leave it and say so in the pull request. A note is better than a guess.

## Working on your computer

You need Git and Python 3. Google Chrome is needed only to build the example tender PDFs, and Node.js only to run the tender checks.

```bash
git clone https://github.com/<your-name>/what-nature-teaches.git
cd what-nature-teaches
python3 -m http.server 8000      # then open http://localhost:8000
```

After a change to an English page or to a file in `i18n/`:

```bash
python3 i18n/build.py list       # texts that still need a translation, and tags or numbers that differ
python3 i18n/build.py            # writes the pages in es/, pt/, sw/, zu/, ar/ and am/
python3 search/build.py          # the search lists: run it last, after the pages
```

After a change to an example tender:

```bash
python3 tender-desk/examples/build.py      # the five game tenders, in tender-desk/examples/
python3 tender-desk/examples/musanza.py    # the Musanza tender, tender-desk/example-tender*.pdf
node tender-desk/examples/check.cjs        # Tender Desk still finds every requirement, and nothing else
node tender-desk/examples/site_check.cjs   # every language finds the same site points as the English
```

If a check fails after your change, say so in the pull request: a word that Tender Desk does not know yet can be added to `core.js` for you.

After a change to a file in `tender-desk/`, raise the `?v=` number in `tender-desk/index.html`, so that browsers load the new version.

## Before you open a pull request

- One language or one topic per pull request.
- `python3 i18n/build.py list` ends with "0 problems", if you changed the site texts.
- You opened the page you changed in a browser, on a phone-sized window too.
- You said which pages or files you checked, and anything you were unsure about.
- If you used an AI tool, say so and say how: it is fine, as long as you checked the result.

## Credit and licence

Contributions are credited by name if you wish: say how you would like to be named in the pull request.

By contributing, you agree that your contribution is shared under the same terms as the rest of the project: code under the [MIT licence](LICENSE), and texts, maps and example tenders under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The videos and the voice in them are not open for reuse: please do not change files in `media/`. See "Licence and metadata" in the [README](README.md#licence-and-metadata).

All contributions are currently volunteer work, ideally made here on GitHub, through an issue or a pull request. If you do not use GitHub, the [form](https://arcg.is/ej8ba1) works too.
