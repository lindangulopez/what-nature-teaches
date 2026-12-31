#!/usr/bin/env python3
"""Build references/index.html from references.json, abstracts.txt and archive.txt.

Run from anywhere: python3 references/src/build.py
abstracts.txt: "<id>|<abstract in our own words>". Every source needs a link and an abstract, or the build stops.
archive.txt:   "<id> <timestamp>" of a copy found in the Internet Archive's Wayback Machine.
No copy of a source is stored here: each entry is a link and an abstract.
"""
import hashlib, html, json, pathlib, re, subprocess

SRC = pathlib.Path(__file__).parent
ROOT = SRC.parent.parent
SITE = "https://lindangulopez.github.io/what-nature-teaches"
KINDS = {"news": "News article", "study": "Study", "law": "Law or regulation", "guide": "Guide", "report": "Report",
         "company": "Company page", "tender": "Tender", "data": "Data or map", "encyclopedia": "Encyclopedia",
         "book": "Book", "policy": "Policy or strategy", "essay": "Essay or speech", "review": "Book review", "project": "Project page"}
SHEETS = {"saint-ann": ("Saint Ann fact sheet", "../hubs/johannesburg/saint-ann-fact-sheet.pdf"),
          "phalaborwa": ("Phalaborwa fact sheet", "../hubs/johannesburg/phalaborwa-fact-sheet.pdf"),
          "kingston": ("Five places for the Kingston hub", "../hubs/kingston/five-places.pdf"),
          "kingston-20": ("20 places for the Kingston hub, fact sheet", "../hubs/kingston/twenty-places-fact-sheet.pdf"),
          "lusaka-20": ("20 places for the Lusaka hub, fact sheet", "../hubs/lusaka/twenty-places-fact-sheet.pdf"),
          "trawling": ("Mining fish, fact sheet", "../hubs/kingston/bottom-trawling-fact-sheet.pdf"),
          "decolonising": ("Decolonising technology, on one page", "../news/decolonising-technology.pdf")}
# A source with the keyword "decolonising technology" links to these pages
DECOLONISING = [("Decolonising technology, the talk on fair value chains", "../news/#decolonising-technology-fair-value-chains"),
                ("Decolonising technology in four questions, the article on LinkedIn", "https://www.linkedin.com/pulse/decolonising-technology-four-questions-linda-angulo-lopez-xs0ae")]
MONTHS = "January February March April May June July August September October November December".split()
COUNTRY = {"South Africa": "johannesburg", "Ghana": "accra", "DR Congo": "kinshasa", "Kenya": "nairobi", "Botswana": "gaborone", "Jamaica": "kingston",
           "Senegal": "dakar", "Ethiopia": "addis-ababa", "Madagascar": "antananarivo", "Nigeria": "abuja", "Zambia": "lusaka", "Namibia": "windhoek",
           "Zimbabwe": "harare", "Rwanda": "kigali", "Côte d'Ivoire": "abidjan", "Guinea": "conakry", "Morocco": "rabat", "Algeria": "algiers",
           "Egypt": "cairo", "Mozambique": "maputo", "Angola": "luanda"}
# Official sites that hubs/src/sites.mjs does not have: [environment, mines]
EXTRA = {"Dominican Republic": ["https://ambiente.gob.do/", "https://mem.gob.do/"], "Sierra Leone": ["", "https://www.nma.gov.sl/"], "Senegal": ["https://www.denv.gouv.sn/", "https://energie.gouv.sn/"]}
e = html.escape


def government():
    """Country -> [environment authority, mining authority], from the official sites of the hub pages."""
    text = (ROOT / "hubs/src/sites.mjs").read_text().split("export const bid")[0]
    hubs = {k: re.findall(r"'([^']*)'", v) for k, v in re.findall(r"^'?([a-z-]+)'?:\[(.*?)\]", text, re.M)}
    return {c: hubs[h][:2] for c, h in COUNTRY.items()} | EXTRA


def day(d):
    if not d:
        return "Date not known"
    p = d.split("-")
    return " ".join(([str(int(p[2]))] if len(p) > 2 else []) + ([MONTHS[int(p[1]) - 1]] if len(p) > 1 else []) + [p[0]])


def pages():
    """English pages of the site, with their title and text."""
    names = subprocess.run(["git", "ls-files", "*.html", "tender-desk/*.js", "tender-desk/*.py"], cwd=ROOT, capture_output=True, text=True).stdout.split("\n")
    out = {}
    hubs = dict(re.findall(r'<li[^>]*><a href="([\w-]+)/"><strong>(.*?)</strong>', (ROOT / "hubs/index.html").read_text()))
    for f in names:
        if not f or re.match(r"(fr|pt|sw|zu|ar|am|references|requests)/", f) or "/fr" in f:
            continue
        text = (ROOT / f).read_text(encoding="utf-8", errors="ignore")
        if f.startswith("tender-desk/") and not f.endswith(".html"):
            link, title = "tender-desk/", "Tender Desk"
        else:
            m = re.search(r"<title>(.*?)</title>", text, re.S)
            hub = re.match(r"hubs/([\w-]+)/index", f)
            link, title = re.sub(r"index\.html$", "", f), html.unescape(m[1]).strip() if m else f
            if hub:
                title = html.unescape(hubs[hub[1]]).split(",")[0] + " hub"
        out.setdefault(link, [title, ""])[1] += html.unescape(text)
    return out


def main():
    sources = json.loads((SRC / "references.json").read_text())["sources"]
    abstracts = dict(l.split("|", 1) for l in (SRC / "abstracts.txt").read_text().splitlines() if l)
    archive = dict(l.split() for l in (SRC / "archive.txt").read_text().splitlines() if l)
    site, gov = pages(), government()
    sources.sort(key=lambda s: s["title"])
    sources.sort(key=lambda s: s["date"] or "0", reverse=True)
    body, year = [], None
    for s in sources:
        key = hashlib.sha1(s["url"].encode()).hexdigest()[:10]
        text = abstracts[key]
        y = s["date"][:4] if s["date"] else "Date not known"
        if y != year:
            body.append(("</section>\n" if year else "") + f'<section class="ref-year"><h2 id="y{y if s["date"] else "-unknown"}">{y}</h2>')
            year = y
        notes = []
        url = s["url"]
        if s.get("gone"):
            url = f'https://web.archive.org/web/{archive[key]}/{url}'
            notes.append("The original link no longer works: this one opens the archived copy.")
        links = []
        offices = next((gov[k] for k in s["keywords"] if k in gov), None)
        if offices and (s["kind"] == "law" or {"law", "mining law"} & set(s["keywords"])):
            links += [f'<a href="{e(o)}">Government: {n}</a>' for n, o in (("mines", offices[1]), ("environment", offices[0])) if o]
        if key in archive:
            t = archive[key]
            links.append(f'<a href="https://web.archive.org/web/{t}/{e(s["url"])}">Archived copy, {day(f"{t[:4]}-{t[4:6]}-{t[6:8]}")}</a>')
        used = [f'<a href="{SHEETS[k][1]}">{SHEETS[k][0]}</a>' for k in s.get("sheets", [])]
        used += [f'<a href="../{e(l)}">{e(t)}</a>' for l, (t, body_) in site.items() if s["url"] in body_]
        if len(used) > 4:
            used = used[:3] + [f"and {len(used) - 3} more pages"]
        if used:
            links.append("Used in: " + ", ".join(used))
        if "decolonising technology" in s["keywords"]:
            links.append("Read with: " + ", ".join(f'<a href="{u}">{t}</a>' for t, u in DECOLONISING))
        body.append(f'''<article class="ref" id="r-{key}">
<h3><a href="{e(url)}">{e(s["title"])}</a></h3>
<p class="small">{e(day(s["date"]))} · {e(s["by"])} · {KINDS[s["kind"]]}</p>
<p>{e(text)}{" <em>" + " ".join(notes) + "</em>" if notes else ""}</p>
<p class="small ref-links">{" · ".join(links)}</p>
<p class="small ref-keys">{" ".join(f'<button type="button">{e(k)}</button>' for k in s["keywords"])}</p>
</article>'''.replace('<p class="small ref-links"></p>\n', ""))
    body.append("</section>")
    page = (SRC / "page.html").read_text().replace("{{COUNT}}", str(len(sources))).replace("{{LIST}}", "\n".join(body))
    (SRC.parent / "index.html").write_text(page)
    print(len(sources), "sources,", len(archive), "archived copies")


main()
