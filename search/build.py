#!/usr/bin/env python3
"""Builds the site search: search/index-<language>.json, one list of sections for each language.

  python3 search/build.py          writes the lists. Run it last, after the pages are built.
  python3 search/build.py --check  says whether the lists are up to date

An entry is [address, page title, heading, text]. The answers of the knowledge tests are left out.
The lessons are the same in every hub, so each language has them once, from the hub in LESSONS."""
import json, pathlib, re, subprocess, sys
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parent.parent
LANGS = ["en", "fr", "es", "pt", "sw", "zu", "ar", "am"]
LESSONS = {"en": "accra", "fr": "kinshasa", "es": "kingston", "pt": "maputo", "sw": "nairobi", "zu": "johannesburg", "ar": "cairo", "am": "addis-ababa"}
SKIP_TAGS = {"script", "style", "svg", "nav", "header", "footer", "select", "form", "dialog", "noscript", "button", "video"}
SKIP_CLASS = {"headerlink", "posts-panel", "posts-search", "hub-test", "hub-tabs", "tr-note", "to-top", "ref-keys", "ref-links", "slots", "cta", "hub-map"}
VOID = {"area", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
BLOCKS = {"p", "li", "td", "th", "h3", "h4", "div", "figcaption", "summary", "br", "dt", "dd"}


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path, self.stack, self.out, self.title, self.now, self.head = path, [], [], "", None, False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in BLOCKS and self.now:
            self.now["text"] += " "
        if tag in VOID:
            return
        up = self.stack[-1] if self.stack else {"skip": False, "lang": "en", "id": ""}
        cls = set((a.get("class") or "").split())
        me = {"tag": tag, "skip": up["skip"] or tag in SKIP_TAGS or bool(cls & SKIP_CLASS) or "hidden" in a, "lang": a.get("lang") or up["lang"], "id": up["id"]}
        if tag in ("section", "article") and a.get("id") or "hub-lang" in cls:
            me["id"] = a["id"]
        self.stack.append(me)
        if (tag in ("h1", "h2") or tag == "h3" and self.path == "references/index.html") and not me["skip"]:
            self.now = {"id": a.get("id") or (me["id"] if tag != "h1" or "hubs/" in self.path else ""), "lang": me["lang"], "head": "", "text": ""}
            self.out.append(self.now)
            self.head = True

    def handle_endtag(self, tag):
        if tag in VOID or not any(s["tag"] == tag for s in self.stack):
            return
        while self.stack.pop()["tag"] != tag:
            pass
        if tag in ("h1", "h2", "h3"):
            self.head = False

    def handle_data(self, data):
        if self.stack and self.stack[-1]["tag"] == "title" and not self.stack[-1]["skip"]:
            self.title += data
        elif self.now and self.stack and not self.stack[-1]["skip"]:
            if self.head:
                self.now["head"] += data
            elif self.stack[-1]["lang"] == self.now["lang"]:
                self.now["text"] += data


def clean(t):
    return re.sub(r"\s+", " ", t).replace(" .", ".").replace(" ,", ",").strip()


def places(path, src):
    """The open volunteer places: one entry for each hub, with its topics, tasks and places."""
    title = clean(re.search(r"<title>(.*?)</title>", src, re.S)[1])
    for hub, body in re.findall(r'<details class="hub-open" id="([^"]+)"[^>]*>(.*?)</details>', src, re.S):
        plain = lambda t: clean(HTMLText.of(t))
        head = plain(re.search(r"<summary>.*?<strong>(.*?)</strong>", body, re.S)[1])
        bits = [plain(re.search(r"<summary>.*?<span>(.*?)</span>", body, re.S)[1])]
        bits += [plain(x) for x in re.findall(r'<li id="place-[^"]*"><strong>(.*?)</strong>', body)]
        bits += [plain(x) for x in re.findall(r"<h3>(.*?)</h3>", body, re.S)]
        bits += [plain(x) for x in re.findall(r"<li>(.*?)</li>", body, re.S)]
        yield [path.replace("index.html", "") + "#" + hub, title, head, ". ".join(dict.fromkeys(b for b in bits if b))]


class HTMLText(HTMLParser):
    @classmethod
    def of(cls, t):
        p = cls()
        p.t = ""
        p.feed(t)
        p.close()
        return p.t

    def handle_data(self, data):
        self.t += data


def build():
    names = subprocess.run(["git", "ls-files", "--cached", "--others", "--exclude-standard", "*.html"], cwd=ROOT, capture_output=True, text=True, check=True).stdout.split("\n")
    index, seen = {l: [] for l in LANGS}, set()
    for path in sorted(filter(None, names)):
        if path.startswith(("search/", "requests/")) or "/src/" in path or not (ROOT / path).exists():
            continue
        src = (ROOT / path).read_text(encoding="utf-8")
        lang = re.search(r'<html lang="(\w+)"', src)
        if not lang or lang[1] not in index:
            continue
        link = re.sub(r"index\.html$", "", path)
        hub = re.fullmatch(r"hubs/([\w-]+)/index\.html", path)
        p = Page(path)
        p.feed(src)
        top = {}
        for s in p.out:
            head, text, l = clean(s["head"]), clean(s["text"]), s["lang"]
            if l not in index:
                continue
            top.setdefault(l, head)
            if hub and s["id"].startswith(f"{l}-") and hub[1] != LESSONS[l] or not head or not text:
                continue
            if hub and (l, head, text) in seen:  # the same words in every hub: once is enough
                continue
            seen.add((l, head, text))
            index[l].append([link + ("#" + s["id"] if s["id"] else ""), top[l] if hub else clean(p.title), head, text])
        if 'class="hub-open"' in src:
            index[lang[1]] += places(path, src)
    for l, sheets in {"en": ("saint-ann", "phalaborwa")}.items():
        for s in sheets:
            f = f"hubs/johannesburg/{s}-fact-sheet.pdf"
            text = subprocess.run(["pdftotext", str(ROOT / f), "-"], capture_output=True, text=True, check=True).stdout
            index[l].append([f, "Fact sheet (PDF)", s.replace("-", " ").title() + " fact sheet", clean(re.sub(r"(?:\b\w\s+){5,}", "", text))])
    for f, name in (("hubs/kingston/twenty-places-fact-sheet.pdf", "20 places for the Kingston hub"), ("hubs/lusaka/twenty-places-fact-sheet.pdf", "20 places for the Lusaka hub"), ("hubs/kingston/bottom-trawling-fact-sheet.pdf", "Mining fish: bottom trawling, from Barbados to Mossel Bay")):
        index["en"].append([f, "Fact sheet (PDF)", name, clean(subprocess.run(["pdftotext", str(ROOT / f), "-"], capture_output=True, text=True, check=True).stdout)])
    text = [clean(subprocess.run(["pdftotext", "-f", n, "-l", n, str(ROOT / "hubs/kingston/five-places.pdf"), "-"], capture_output=True, text=True, check=True).stdout) for n in "12"]
    index["en"].append(["hubs/kingston/five-places.pdf", "Summary (PDF)", "Five places for the Kingston hub", text[0]])
    index["es"].append(["hubs/kingston/five-places.pdf#page=2", "Resumen (PDF)", "Cinco lugares para el polo de Kingston", text[1]])
    return {l: "[\n" + ",\n".join(json.dumps(x, ensure_ascii=False) for x in v) + "\n]\n" for l, v in index.items()}


stale = []
for l, text in build().items():
    f = ROOT / "search" / f"index-{l}.json"
    if "--check" in sys.argv:
        if not f.exists() or f.read_text(encoding="utf-8") != text:
            stale.append(f.name)
    else:
        f.write_text(text, encoding="utf-8")
        print(f"{f.name}: {text.count(chr(10)) - 2} sections, {len(text.encode()) // 1024} KB")
if "--check" in sys.argv:
    print("Out of date: " + ", ".join(stale) + ". Run python3 search/build.py" if stale else "The search lists are up to date")
    sys.exit(bool(stale))
