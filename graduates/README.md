# People and graduates

Public profiles of the people of the 21 hubs who asked to be published. A person can belong to several hubs, have several roles, and have no certificate, one or many.

**To publish yours or ask for a role:** start from the [people page](https://lindangulopez.github.io/what-nature-teaches/graduates/#publish).

**Roles:** `leader`, `co-leader` (up to two per hub), `spoke-leader` (up to three per spoke of a hub), `contributor` (up to ten per spoke of a hub), `language`, `facilitator`, `member`. They are defined in `src/build.mjs`, which refuses anyone above these limits, and designated by Linda. See the [governance page](https://lindangulopez.github.io/what-nature-teaches/governance/).

**To add a profile (maintainer):**

0. Each request on GitHub is checked by `.github/workflows/profile-check.yml`, which pings Linda. She adds the label `approved`, or closes the request. An edit takes the approval off.
1. Check that the person is an adult, agrees to be published, and left out phone numbers, addresses and emails.
2. Save each certificate as `certificates/<number>.png` and commit it. The profile shows the hash of that commit, as the public record.
3. Add the profile to `src/graduates.json`. `request` is the number of the approved request, `"form"` for one that came through the form, or `"contribution"` when Linda acknowledges a contribution to the project (`hubCard` then shows the thank-you on the page of a hub, in each language of that hub: run `node hubs/src/build.mjs` too): the build stops if the request is not approved. Only `slug` (the folder name), `request`, `name` and at least one role or certificate are required. `hubs` is a list, or `"all"`. Copy each `fingerprint` from the certificate: the build stops if it does not match the number, the name and the grade (`certName` holds the name on the certificate if the profile shows another one).
   `{"slug": "ama-example", "request": 123, "name": "", "roles": [{"role": "contributor", "spoke": "Wetland filter", "hubs": ["accra", "nairobi"]}], "certificates": [{"number": "", "hub": "accra", "grade": 80, "date": "2027-01-31", "fingerprint": ""}], "languages": [], "skills": [], "about": "", "looking": "", "link": "https://"}`
   `place` (optional, on a role in one hub of 2027) is one of the two places of that hub for that topic, as in `hubs/src/hubs.mjs`, for example `"place": "Saint Andrew, Barbados"`.
   `title` and `does` (optional, on a role) replace its usual name and the words before the hubs, for example `"title": "Volunteer website tester", "does": "Tests the website for"`.
   `quote` (optional) shows the person's own public words, exactly as written: `"quote": {"text": "", "source": "public comment on LinkedIn, 28 December 2026"}`.
   `avatar` is the code from the [avatar page](https://lindangulopez.github.io/what-nature-teaches/graduates/avatar/), for example `"avatar": "3-1-0-0-0-0-0-0-0-0-0-0-0"`; `avatar.js` draws it.
4. Run `node graduates/src/build.mjs`, then commit. It also writes the open positions page in French (`fr/places-a-prendre/`), Spanish (`es/open-positions/`), Portuguese (`pt/open-positions/`), Swahili (`sw/open-positions/`), isiZulu (`zu/open-positions/`), Arabic (`ar/open-positions/`) and Amharic (`am/open-positions/`): their texts are in `src/open-<language>.mjs`, and the build stops if one is missing.

**To remove a profile:** delete its entry, its certificates and its folder, then run the build again. The page `index.html` and the profile folders are generated: do not edit them by hand.
