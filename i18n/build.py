#!/usr/bin/env python3
"""Builds the Swahili (sw/) and isiZulu (zu/) pages from the English pages.

  python3 i18n/build.py list    prints the English texts that still lack a translation
  python3 i18n/build.py         writes sw/ and zu/

Translations: i18n/sw.txt and i18n/zu.txt, blocks of "#id", then the text. <1>..</1> stand for the links and bold of the English text.
English texts: i18n/en.txt, written by this script with the same ids, so a reviewer can compare the two files."""
import hashlib, html, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES = ["index.html", "privacy.html", "about/index.html", "decolonising-technology/index.html", "emp/index.html", "game/index.html", "ground-truth-session/index.html", "restoration/index.html", "summer-camp/index.html", "talks/index.html", "value-chains/index.html", "support/index.html"]
FR = {"index.html": "fr/", "privacy.html": "fr/confidentialite.html", "about/index.html": "fr/a-propos/", "decolonising-technology/index.html": "fr/decoloniser-la-technologie/", "emp/index.html": "fr/pge/", "game/index.html": "fr/jeu/", "ground-truth-session/index.html": "fr/seance-ground-truth/", "restoration/index.html": "fr/restauration/", "summer-camp/index.html": "fr/stage-ete/", "talks/index.html": "fr/conferences/", "value-chains/index.html": "fr/chaines-de-valeur/", "support/index.html": "fr/soutenir/"}
SITE = "https://lindangulopez.github.io/what-nature-teaches/"
NAMES = {"en": "EN", "fr": "FR", "pt": "PT", "sw": "SW", "zu": "ZU", "ar": "AR", "am": "AM"}
FULL = {"en": "English", "fr": "Français", "pt": "Português", "sw": "Kiswahili", "zu": "isiZulu", "ar": "العربية", "am": "አማርኛ"}
RTL = {"ar"}
BLOCK = re.compile(r'(<(title|h[1-6]|p|li|td|th|caption|figcaption|summary|label|button|option|legend)\b[^>]*>|<(div) class="(?:num|label|time)"[^>]*>)(.*?)(</(?:\2|\3)>)', re.S)
NAVA = re.compile(r'(<a\b[^>]*>)([^<]+)(</a>)')
ATTR = re.compile(r'((?:alt|aria-label|content)=")([^"]*)(")')
KEEP = re.compile(r'<(video|script|style)\b.*?</\1>', re.S)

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
        for b in re.split(r"^#", open(p, encoding="utf-8").read(), flags=re.M)[1:]:
            k, _, v = b.partition("\n"); d[k.strip()] = squash(v)
    return d
def has_words(t): return bool(re.search(r"[A-Za-z]{2}", re.sub(r"<[^>]*>", "", t)))

def convert(src, say):
    held = []
    def hold(m): held.append(m[0]); return f"\x00{len(held) - 1}\x00"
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

def relink(s, page):
    """Pages live one level deeper: links to translated pages stay inside the language, the rest goes up one level"""
    here = os.path.dirname(page); known = set(PAGES)
    def fix(m):
        u = m[2]
        if re.match(r"(https?:|#|mailto:|data:)", u): return m[0]
        path, tail = re.match(r"([^?#]*)(.*)", u, re.S).groups(); full = os.path.normpath(os.path.join(here, path or ".")).replace("\\", "/")
        page_of = full if full.endswith(".html") else ("index.html" if full == "." else full + "/index.html")
        if page_of in known: return m[0]
        return m[1] + "../" * (page.count("/") + 1) + full + ("/" if path.endswith("/") else "") + tail + m[3]
    return re.sub(r'((?:href|src|poster)=")([^"]*)(")', fix, s)

NOTE = {"ar": 'تُرجمت هذه الصفحة بالذكاء الاصطناعي ولم يراجعها بعد متحدث يتقن العربية. مقاطع الفيديو بالإنجليزية. في حال وجود اختلاف، يُعتمد <a href="{}" hreflang="en">النص الإنجليزي</a>.', "am": 'ይህ ገጽ በAI የተተረጎመ ሲሆን ገና አማርኛን አቀላጥፎ በሚናገር ሰው አልተፈተሸም። ቪዲዮዎቹ በእንግሊዝኛ ናቸው። ልዩነት ካለ <a href="{}" hreflang="en">የእንግሊዝኛው ገጽ</a> ተቀባይነት አለው።', "pt": 'Esta página foi traduzida com IA e ainda não foi verificada por um falante fluente. Os vídeos estão em inglês. Em caso de diferença, vale a <a href="{}" hreflang="en">página em inglês</a>.', "sw": 'Ukurasa huu ulitafsiriwa kwa AI na bado haujakaguliwa na mzungumzaji fasaha. Video ni za Kiingereza. Ikiwa kuna tofauti, <a href="{}" hreflang="en">ukurasa wa Kiingereza</a> ndio unaotumika.', "zu": 'Leli khasi lihunyushwe nge-AI futhi alikahlolwa umuntu okhuluma kahle isiZulu. Amavidiyo angesiNgisi. Uma kukhona umehluko, kusebenza <a href="{}" hreflang="en">ikhasi lesiNgisi</a>.'}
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
            if i not in d and l == "zu": continue
            if i not in d: bad += 1; print(l, "missing", i, t[:70])
            elif tags(t) != tags(d[i]): bad += 1; print(l, "tags differ", i, t[:70])
            elif nums(t) != nums(d[i]): bad += 1; print(l, "numbers differ", i, nums(t), nums(d[i]), t[:60])
    if bad or "list" in sys.argv: print(f"{len(texts)} texts, {bad} problems"); sys.exit(bool(bad))
    for l, d in tr.items():
        for p, s in src.items():
            s = convert(s, lambda t: d.get(ident(t), t)).replace('<html lang="en">', f'<html lang="{l}"' + (' dir="rtl"' if l in RTL else '') + '>'); s = relink(s, p); s = menus(s, p, l)
            s = s.replace("</header>", "</header>\n  <p class=\"tr-note\">" + NOTE[l].format("../" + depth(p) + p.replace("index.html", "")) + "</p>", 1)
            s = s.replace('img/ground-truth-game.jpg"', f'img/ground-truth-game.{l}.jpg"')  # the game board as the game shows it in that language
            s = s.replace('<script src="../../game/game.js">', '<script src="../../game/text.js"></script>\n<script src="../../game/game.js">')
            s = re.sub(r'(tender-desk/)(\?[^"#]*)?((?:#video)?")', lambda m: m[0] if m[2] and "lang=" in m[2] else m[1] + (m[2] + "&amp;" if m[2] else "?") + f"lang={l}" + m[3], s)
            out = os.path.join(ROOT, l, p); os.makedirs(os.path.dirname(out), exist_ok=True); open(out, "w", encoding="utf-8").write(s)
    for p, s in src.items():
        open(os.path.join(ROOT, p), "w", encoding="utf-8").write(menus(s, p, "en"))
        f = os.path.join(ROOT, FR[p] + ("" if FR[p].endswith(".html") else "index.html")); t = open(f, encoding="utf-8").read(); open(f, "w", encoding="utf-8").write(menus(t, p, "fr"))
    print(f"{len(texts)} texts, {len(PAGES)} pages in each language")
if __name__ == "__main__": main()
