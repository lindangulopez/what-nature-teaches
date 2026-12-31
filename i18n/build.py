#!/usr/bin/env python3
"""Builds the pages in es/, pt/, sw/, zu/, ar/ and am/ from the English pages.

  python3 i18n/build.py list    prints the English texts that still lack a translation, and updates i18n/en.txt
  python3 i18n/build.py         writes the pages, unless a text is missing or an anchor (#...) would disappear
  python3 i18n/build.py --drop-anchors    the same, but lets anchors go: only for a section you removed on purpose

Translations: i18n/es.txt, pt.txt, sw.txt, zu.txt, ar.txt and am.txt, blocks of "#id", then the text. <1>..</1> stand for the links and bold of the English text.
English texts: i18n/en.txt, written by this script with the same ids, so a reviewer can compare the two files.
Heading anchors: i18n/anchors.json, English anchor to translated anchor. An anchor stays the same when the wording of its heading changes, so shared links keep working.
The French pages and terms.html are written by hand in each language."""
import hashlib, html, json, os, re, sys, unicodedata
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES = ["index.html", "privacy.html", "about/index.html", "decolonising-technology/index.html", "emp/index.html", "game/index.html", "ground-truth-session/index.html", "restoration/index.html", "summer-camp/index.html", "value-chains/index.html", "support/index.html", "vocational-training/index.html", "governance/index.html"]
FR = {"index.html": "fr/", "privacy.html": "fr/confidentialite.html", "about/index.html": "fr/a-propos/", "decolonising-technology/index.html": "fr/decoloniser-la-technologie/", "emp/index.html": "fr/pge/", "game/index.html": "fr/jeu/", "ground-truth-session/index.html": "fr/seance-ground-truth/", "restoration/index.html": "fr/restauration/", "summer-camp/index.html": "fr/stage-ete/", "value-chains/index.html": "fr/chaines-de-valeur/", "support/index.html": "fr/soutenir/", "vocational-training/index.html": "fr/formation-professionnelle/", "governance/index.html": "fr/gouvernance/"}
SITE = "https://lindangulopez.github.io/what-nature-teaches/"
NAMES = {"en": "EN", "fr": "FR", "es": "ES", "pt": "PT", "sw": "SW", "zu": "ZU", "ar": "AR", "am": "AM"}
FULL = {"en": "English", "fr": "Français", "es": "Español", "pt": "Português", "sw": "Kiswahili", "zu": "isiZulu", "ar": "العربية", "am": "አማርኛ"}
RTL = {"ar"}
PDF = {"es": "kingston", "pt": "maputo", "sw": "nairobi", "zu": "johannesburg", "ar": "cairo", "am": "addis-ababa"}  # the lessons in PDF, in place of the English ones of Accra
BLOCK = re.compile(r'(<(title|h[1-6]|p|li|td|th|caption|figcaption|summary|label|button|option|legend)\b[^>]*>|<(div) class="(?:num|label|time)"[^>]*>)(.*?)(</(?:\2|\3)>)', re.S)
NAVA = re.compile(r'(<a\b[^>]*>)([^<]+)(</a>)')
ATTR = re.compile(r'((?:alt|aria-label|content)=")([^"]*)(")')
KEEP = re.compile(r'<(video|script|style)\b.*?</\1>', re.S)
OWN = {"terms.html"}  # pages written by hand in each language
FALLBACK = re.compile(r'(<video\b(?:(?!</video>).)*<(?:source|track)\b[^>]*>)(.*?)(</video>)', re.S)  # the message under a video, for old browsers
HEAD = re.compile(r'<h(\d)([^>]*)><a class="headerlink" href="#([^"]*)"([^>]*)>(.*?)</a>(.*?)</h\1>', re.S)

def ident(t): return hashlib.sha1(t.encode()).hexdigest()[:8]
def squash(t): return re.sub(r"\s+", " ", t).strip()
def pack(inner):
    """Inline tags become <1>…</1>; returns the text and the tags"""
    tags, stack, out = [], [], []
    for part in re.split(r"(<[^>]+>)", inner):
        if not part.startswith("<"): out.append(part); continue
        if part.startswith("</"): out.append(f"</{stack.pop()}>"); continue
        n = len(tags) + 1; void = re.match(r"<(br|img|input)\b", part)
        tags.append((part, "" if void else "</" + re.match(r"<(\w+)", part)[1] + ">")); out.append(f"<{n}/>" if void else f"<{n}>")
        if not void: stack.append(n)
    return squash("".join(out)), tags
def unpack(text, tags):
    for i, (a, b) in enumerate(tags, 1): text = text.replace(f"<{i}>", a).replace(f"</{i}>", b).replace(f"<{i}/>", a)
    return text
def read(name):
    p = os.path.join(ROOT, "i18n", name); d = {}
    if os.path.exists(p):
        for b in re.split(r"^#", re.sub(r"^; .*\n?", "", open(p, encoding="utf-8").read(), flags=re.M), flags=re.M)[1:]:  # lines that start with "; " are notes, as in en.txt
            k, _, v = b.partition("\n"); d[k.strip()] = squash(v)
    return d
def has_words(t): return bool(re.search(r"[A-Za-z]{2}", re.sub(r"<[^>]*>", "", t)))

def convert(src, say):
    held = []
    def hold(m): held.append(m[0]); return f"\x00{len(held) - 1}\x00"
    def fallback(m):
        t, tags = pack(m[2]); a, b = re.match(r"\s*", m[2])[0], re.search(r"\s*$", m[2])[0]
        return m[1] + a + unpack(say(t), tags) + b + m[3] if has_words(t) else m[0]
    src = FALLBACK.sub(fallback, src)
    src = re.sub(r'(<a class="headerlink"[^>]* title=")([^"]*)', lambda m: m[1] + say(m[2]), src)
    s = KEEP.sub(hold, src)
    def block(m):
        if re.search(r"<(p|li|ul|ol|table|div|figure|select)\b", m[4]): return m[0] if m[2] not in ("li", "td", "label") else m[1] + BLOCK.sub(block, m[4]) + m[5]
        t, tags = pack(m[4]); 
        if not has_words(t) or "\x00" in t: return m[0]
        return hold([m[1] + unpack(say(t), tags) + m[5]])
    s = BLOCK.sub(block, s)
    s = re.sub(r"<nav\b.*?</nav>", lambda n: hold([NAVA.sub(lambda a: a[0] if 'class="lang"' in a[1] else a[1] + say(squash(a[2])) + a[3], n[0])]), s, flags=re.S)
    s = re.sub(r'(<a class="to-top"[^>]*>)([^<]+)', lambda m: hold([m[1] + say(m[2])]), s)
    # whatever text is left outside the usual blocks
    s = re.sub(r">([^<>\x00]*[A-Za-z]{3}[^<>\x00]*)(?=<)", lambda m: ">" + re.match(r"\s*", m[1])[0] + say(squash(m[1])) + re.search(r"\s*$", m[1])[0], s)
    while "\x00" in s: s = re.sub(r"\x00(\d+)\x00", lambda m: held[int(m[1])], s)
    return ATTR.sub(lambda m: m[0] if not re.search(r"[a-z]{3} ", m[2] + " ") or "width=" in m[2] or m[2].startswith("http") else m[1] + say(squash(m[2])) + m[3], s)

def depth(page): return "../" * page.count("/")
def switch(page, lang):
    up = depth(page) + ("../" if lang not in ("en", "fr") else ""); d = page.replace("index.html", "")
    to = {"en": d, "fr": FR[page], **{l: l + "/" + d for l in NAMES if l not in ("en", "fr")}}
    if lang == "fr": up = "../" * FR[page].count("/")
    items = "".join(f'\n          <a href="{(up + to[l]) or "./"}" hreflang="{l}" lang="{l}"' + (' aria-current="page"' if l == lang else "") + f'>{FULL[l]}</a>' for l in NAMES)
    return f'<details class="menu langs">\n        <summary title="{FULL[lang]}"><span class="africa" aria-hidden="true"></span>{NAMES[lang]}</summary>\n        <div>{items}\n        </div>\n      </details>'
def heads(page):
    d = page.replace("index.html", ""); to = {"en": d, "fr": FR[page], **{l: l + "/" + d for l in NAMES if l not in ("en", "fr")}}
    return "\n".join(f'  <link rel="alternate" hreflang="{l}" href="{SITE}{to[l]}">' for l in NAMES)
def menus(s, page, lang):
    s = re.sub(r'[ \t]*<link rel="alternate" hreflang=[^>]*>\n?', "", s)
    s = re.sub(r'([ \t]*<link rel="(?:stylesheet|icon)")', lambda m: heads(page) + "\n" + m[1], s, count=1)
    return re.sub(r'(?:<details class="menu langs">.*?</details>|<a class="lang".*</a>)(?=\s*</nav>)', switch(page, lang), s, count=1, flags=re.S)

POSITIONS = {"es": "open-positions", "pt": "open-positions", "sw": "open-positions", "zu": "open-positions", "ar": "open-positions", "am": "open-positions"}  # the open positions page in that language, written by graduates/src/build.mjs
def relink(s, page, lang):
    """Pages live one level deeper: links to translated pages stay inside the language, the rest goes up one level"""
    here = os.path.dirname(page); known = set(PAGES) | OWN
    def fix(m):
        u = m[2]
        if re.match(r"(https?:|#|mailto:|data:)", u): return m[0]
        path, tail = re.match(r"([^?#]*)(.*)", u, re.S).groups(); full = os.path.normpath(os.path.join(here, path or ".")).replace("\\", "/")
        page_of = full if full.endswith(".html") else ("index.html" if full == "." else full + "/index.html")
        if page_of in known: return m[0]
        if full == "graduates/open" and lang in POSITIONS: return m[1] + "../" * page.count("/") + POSITIONS[lang] + "/" + tail + m[3]
        return m[1] + "../" * (page.count("/") + 1) + full + ("/" if path.endswith("/") else "") + tail + m[3]
    return re.sub(r'((?:href|src|poster)=")([^"]*)(")', fix, s)

def slug(t):
    """Anchor from a heading: Latin letters lose their accents, other scripts keep their letters"""
    t = unicodedata.normalize("NFC", html.unescape(re.sub(r"<[^>]+>", "", t)).lower())
    t = "".join(unicodedata.normalize("NFKD", c) if c < "\u0250" else c for c in t)
    return re.sub(r"\W+", "-", "".join(c for c in t if unicodedata.category(c) != "Mn")).strip("-")
def ids_in(s): return re.findall(r'\sid="([^"]*)"', s)
def anchor(s, known, others):
    """Gives each heading its anchor in the page language. known: English anchor to translated anchor, completed for new headings"""
    moved = {}
    def fix(m):
        en, own = m[3], 'id="' in m[2]
        if en not in known:
            base = n = slug(m[6]) or en; k = 2
            while n in known.values() or n in others: n = f"{base}-{k}"; k += 1
            known[en] = n
        to = known[en]
        if own: moved[en] = to
        rest = re.sub(r'\s*id="[^"]*"', "", m[2]); keep = own or to != en  # without its own id, the English anchor is the one of the section
        return f'<h{m[1]}' + (f' id="{to}"' if keep else "") + f'{rest}><a class="headerlink" href="#{to}"{m[4]}>{m[5]}</a>{m[6]}</h{m[1]}>'
    s = HEAD.sub(fix, s)
    return re.sub(r'(<a\b(?! class="headerlink")[^>]*href="#)([^"]+)', lambda m: m[1] + moved.get(m[2], m[2]), s)
def cross(s, page, anchors, heads_en):
    """Links from one page to a heading of another page, in the same language"""
    def fix(m):
        full = os.path.normpath(os.path.join(os.path.dirname(page), m[2])); to = full if full.endswith(".html") else ("index.html" if full == "." else full + "/index.html")
        return m[1] + m[2] + "#" + (anchors.get(to, {}).get(m[3], m[3]) if m[3] in heads_en.get(to, ()) else m[3]) + m[4]
    return re.sub(r'(href=")((?!https?:|mailto:)[^"#?]+)#([^"]+)(")', fix, s)

NOTE = {"es": 'Esta página se tradujo con IA. Linda Angulo Lopez, que también trabaja en español, todavía tiene que revisarla. Los vídeos están en inglés. En caso de diferencia, prevalece la <a href="{}" hreflang="en">página en inglés</a>.', "ar": 'تُرجمت هذه الصفحة بالذكاء الاصطناعي ولم يراجعها بعد متحدث يتقن العربية. مقاطع الفيديو بالإنجليزية. في حال وجود اختلاف، يُعتمد <a href="{}" hreflang="en">النص الإنجليزي</a>.', "am": 'ይህ ገጽ በAI የተተረጎመ ሲሆን ገና አማርኛን አቀላጥፎ በሚናገር ሰው አልተፈተሸም። ቪዲዮዎቹ በእንግሊዝኛ ናቸው። ልዩነት ካለ <a href="{}" hreflang="en">የእንግሊዝኛው ገጽ</a> ተቀባይነት አለው።', "pt": 'Esta página foi traduzida com IA e ainda não foi verificada por um falante fluente. Os vídeos estão em inglês. Em caso de diferença, vale a <a href="{}" hreflang="en">página em inglês</a>.', "sw": 'Ukurasa huu ulitafsiriwa kwa AI na bado haujakaguliwa na mzungumzaji fasaha. Video ni za Kiingereza. Ikiwa kuna tofauti, <a href="{}" hreflang="en">ukurasa wa Kiingereza</a> ndio unaotumika.', "zu": 'Leli khasi lihunyushwe nge-AI futhi alikahlolwa umuntu okhuluma kahle isiZulu. Amavidiyo angesiNgisi. Uma kukhona umehluko, kusebenza <a href="{}" hreflang="en">ikhasi lesiNgisi</a>.'}
def main():
    texts, where = {}, {}
    def collect(t): texts.setdefault(ident(t), t); return t
    src = {p: open(os.path.join(ROOT, p), encoding="utf-8").read() for p in PAGES}
    for p, s in src.items():
        n = len(texts); convert(re.sub(r'<a class="lang".*?</a>', "", s), collect); where[p] = list(texts)[n:]
    with open(os.path.join(ROOT, "i18n", "en.txt"), "w", encoding="utf-8") as f:
        for p, ids in where.items(): f.write(f"; {p}\n" + "".join(f"#{i}\n{texts[i]}\n" for i in ids))
    tr = {l: read(l + ".txt") for l in NOTE}; bad = 0
    for l, d in tr.items():
        for i, t in texts.items():
            tags = lambda x: sorted(re.findall(r"</?\d+/?>", x)); nums = lambda x: sorted(re.findall(r"\d+", re.sub(r"(?<=\d)[,.\s](?=\d{3}\b)", "", re.sub(r"<[^>]*>", "", html.unescape(x)))))
            if i not in d: bad += 1; print(l, "missing", i, t[:70])
            elif tags(t) != tags(d[i]): bad += 1; print(l, "tags differ", i, t[:70])
            elif nums(t) != nums(d[i]): bad += 1; print(l, "numbers differ", i, nums(t), nums(d[i]), t[:60])
    if bad or "list" in sys.argv: print(f"{len(texts)} texts, {bad} problems"); sys.exit(bool(bad))
    f = os.path.join(ROOT, "i18n", "anchors.json"); anchors = json.load(open(f, encoding="utf-8")) if os.path.exists(f) else {}
    heads_en = {p: {m[3] for m in HEAD.finditer(s) if 'id="' in m[2]} for p, s in src.items()}; pages, lost = {}, []
    for l, d in tr.items():
        mine = anchors.setdefault(l, {})
        for p, s in src.items():
            fixed = set(ids_in(HEAD.sub("", s)))  # anchors of sections, the same in every language
            s = convert(s, lambda t: d.get(ident(t), t)).replace('<html lang="en">', f'<html lang="{l}"' + (' dir="rtl"' if l in RTL else '') + '>'); s = anchor(s, mine.setdefault(p, {}), fixed); pages[l, p] = s
        for p in src:
            s = relink(cross(pages[l, p], p, mine, heads_en), p, l).replace("hubs/accra/training-accra-en.pdf", f"hubs/{PDF[l]}/training-{PDF[l]}-{l}.pdf").replace("hubs/accra/#en-test", f"hubs/{PDF[l]}/#{l}-test"); s = menus(s, p, l)
            s = s.replace("</header>", "</header>\n  <p class=\"tr-note\">" + NOTE[l].format("../" + depth(p) + p.replace("index.html", "")) + "</p>", 1)
            s = s.replace('img/ground-truth-game.jpg"', f'img/ground-truth-game.{l}.jpg"')  # the game board as the game shows it in that language
            s = s.replace('<script src="../../game/game.js">', '<script src="../../game/text.js"></script>\n<script src="../../game/game.js">')
            s = re.sub(r'(tender-desk/)(\?[^"#]*)?((?:#video)?")', lambda m: m[0] if m[2] and "lang=" in m[2] else m[1] + (m[2] + "&amp;" if m[2] else "?") + f"lang={l}" + m[3], s)
            s = s.replace('action="search/"', 'action="../search/"').replace('name="lang" value="en"', f'name="lang" value="{l}"')  # the search of the site, in that language
            pages[l, p] = s; out = os.path.join(ROOT, l, p)
            if os.path.exists(out): lost += [f"{l}/{p}#{i}" for i in ids_in(open(out, encoding="utf-8").read()) if i not in ids_in(s)]
    if lost and "--drop-anchors" not in sys.argv: print("Nothing written. These shared anchors would disappear:", *lost, sep="\n  "); sys.exit(1)
    json.dump(anchors, open(f, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    for (l, p), s in pages.items():
        out = os.path.join(ROOT, l, p); os.makedirs(os.path.dirname(out), exist_ok=True); open(out, "w", encoding="utf-8").write(s)
    for p, s in src.items():
        open(os.path.join(ROOT, p), "w", encoding="utf-8").write(menus(s, p, "en"))
        f = os.path.join(ROOT, FR[p] + ("" if FR[p].endswith(".html") else "index.html")); t = open(f, encoding="utf-8").read(); open(f, "w", encoding="utf-8").write(menus(t, p, "fr"))
    print(f"{len(texts)} texts, {len(PAGES)} pages in each language")
if __name__ == "__main__": main()
