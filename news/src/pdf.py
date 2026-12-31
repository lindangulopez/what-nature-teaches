"""Makes a one-page PDF of every news and blog post, in English and French, and links it under the title of the post.

python3 news/src/pdf.py            makes the PDFs of the posts that changed
python3 news/src/pdf.py --all      makes them all again
python3 news/src/pdf.py --check    says which ones are out of date

Needs Google Chrome, ffmpeg, poppler (pdfinfo) and the Python package segno (QR codes).
A post that already has its own one-page sheet, in OWN, keeps it. Run python3 search/build.py afterwards.
"""
import base64, hashlib, html, io, json, re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urljoin

ROOT = Path(__file__).resolve().parents[2]
SITE = "https://lindangulopez.github.io/what-nature-teaches/"
STATE = Path(__file__).with_name("pdf.json")
OWN = {
    "en": {
        "guaico-27-people": "hubs/accra/guaico-fact-sheet.pdf",
        "join-2027": "media/join-2027-handout.pdf",
        "lusaka-twenty-places": "hubs/lusaka/twenty-places-fact-sheet.pdf",
        "bottom-trawling": "hubs/kingston/bottom-trawling-fact-sheet.pdf",
        "kingston-twenty-places": "hubs/kingston/twenty-places-fact-sheet.pdf",
        "saint-ann-fact-sheet": "hubs/johannesburg/saint-ann-fact-sheet.pdf",
    },
    "fr": {"participer-2027": "media/join-2027-handout.fr.pdf"},
}
PAGES = {
    "en": dict(dir="news/", link="1-page PDF", by="By Linda Angulo Lopez, functional ecologist. Written with the help of AI.",
               qr="Read this post online, with its links", play="Watch the video",
               end="Published by What Nature Teaches, CC BY 4.0. A personal project: the views are my own, not those of my employer."),
    "fr": dict(dir="fr/actualites/", link="PDF d'une page", by="Par Linda Angulo Lopez, écologue fonctionnelle. Écrit avec l'aide de l'IA.",
               qr="Lire ce billet en ligne, avec ses liens", play="Voir la vidéo",
               end="Publié par What Nature Teaches, CC BY 4.0. Un projet personnel : les opinions sont les miennes, pas celles de mon employeur."),
}
CSS = """@page{size:A4;margin:0}*{box-sizing:border-box}html{font-size:16px}
body{margin:0;width:210mm;height:296mm;padding:9mm 12mm 6mm;overflow:hidden;display:flex;flex-direction:column;gap:3mm;font:9pt/1.38 "Noto Sans",sans-serif;color:#1f2a1f;background:#faf6ea;-webkit-print-color-adjust:exact}
a{color:#a03a1f}h1,h3{font-family:"Noto Serif",serif;margin:0}header{background:#1f4a30;color:#fff;border-radius:3mm;padding:4mm 6mm;border-bottom:1.2mm solid #a9432c}h1{font-size:18pt;line-height:1.2}
.by{display:flex;justify-content:space-between;gap:6mm;color:#a03a1f;font-weight:700;font-size:8pt}
main{flex:1;min-height:0;font-size:var(--f)}main.two{columns:2;column-gap:7mm;column-fill:auto}main.even{column-fill:balance}
main p{margin:0 0 .65em}main ul,main ol{margin:0 0 .65em;padding-left:1.4em}li{margin-bottom:.3em}h3{font-size:1.2em;line-height:1.25;color:#1f4a30;margin:.5em 0 .35em;break-after:avoid}
figure{margin:0 0 .8em;break-inside:avoid;text-align:center}figure img{max-width:100%;max-height:var(--h);border-radius:2mm}figcaption,.small{font-size:.88em;color:#55604f}
blockquote{margin:0 0 .65em;padding-left:3mm;border-left:1mm solid #d9a520}table{border-collapse:collapse;width:100%}td,th{border:.25mm solid #d9cfae;padding:1mm 1.6mm;text-align:left}
footer{display:flex;gap:4mm;align-items:center;border-top:.3mm solid #d9cfae;padding-top:2.5mm;font-size:7.2pt;line-height:1.4}footer img{width:19mm;height:19mm;display:block}footer p{margin:0}
.tight{padding:6mm 9mm 4mm;gap:2mm}.tight header{padding:2.6mm 5mm}.tight h1{font-size:15pt}.tight main{line-height:1.27;column-gap:5mm}.tight main p,.tight main ul,.tight main ol{margin-bottom:.45em}.tight li{margin-bottom:.12em}.tight h3{font-size:1.12em;margin:.35em 0 .2em}.tight figure{margin-bottom:.4em}.tight footer{padding-top:1.5mm}.tight footer img{width:15mm;height:15mm}
.wrap figure{float:right;width:44mm;margin:0 0 1mm 3mm}"""
# Tries the largest text first, with the pictures at full size, then smaller pictures, then smaller text, then a tighter page, then text beside the pictures.
FIT = """const m=document.querySelector('main'),s=document.documentElement.style;
const fits=()=>m.scrollHeight<=m.clientHeight+1&&m.scrollWidth<=m.clientWidth+1;let done=false;
const run=()=>{const go=(from,to,hs)=>{for(let f=from;f>=to&&!done;f-=.1)for(const h of hs){s.setProperty('--f',f+'pt');s.setProperty('--h',h+'mm');if(fits()){done=true;break}}};
go(12,8.6,[105,85,70]);if(!done){document.body.classList.add('tight');go(9,7.2,[70,60,52])}if(!done){document.body.classList.add('wrap');go(9,6.8,[62,56])}
if(m.classList.contains('two')){m.classList.add('even');if(!fits())m.classList.remove('even')}if(!done)document.title='TOO LONG'};run()"""


def posts(lang):
    src = (ROOT / PAGES[lang]["dir"] / "index.html").read_text(encoding="utf-8")
    return re.findall(r'(<section id="([^"]+)" class="post">.*?</section>)', src, re.S)


def data(path, tmp):
    f = ROOT / path
    if f.suffix == ".svg":
        return "data:image/svg+xml;base64," + base64.b64encode(f.read_bytes()).decode()
    out = Path(tmp) / (hashlib.md5(str(path).encode()).hexdigest() + ".jpg")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f, "-vf", "scale='min(1200,iw)':-2", "-frames:v", "1", "-q:v", "3", out], check=True, stdin=subprocess.DEVNULL)
    return "data:image/jpeg;base64," + base64.b64encode(out.read_bytes()).decode()


def qr(url):
    import segno
    b = io.BytesIO()
    segno.make(url, error="m").save(b, kind="svg", scale=4, border=1, dark="#1f4a30")
    return "data:image/svg+xml;base64," + base64.b64encode(b.getvalue()).decode()


def sheet(lang, pid, sec, tmp):
    t, page = PAGES[lang], SITE + PAGES[lang]["dir"]
    local = lambda u: urljoin(page, u).split("?")[0].replace(SITE, "")
    title = re.sub(r"<[^>]+>", "", re.search(r"<h2.*?</h2>", sec, re.S)[0].replace("¶", "")).strip()
    meta = re.sub(r"<[^>]+>", "", re.search(r'<p class="small">(.*?)</p>', sec, re.S)[1])
    body = sec[sec.index("</p>", sec.index('<p class="small">')) + 4:sec.rindex("</section>")]

    def video(m):
        poster, src = re.search(r'poster="([^"]+)"', m[0])[1], re.search(r'<source src="([^"]+)"', m[0])[1]
        return f'<figure><a href="{src}"><img src="{poster}"></a><figcaption><a href="{src}">▶ {t["play"]}</a></figcaption></figure>'
    body = re.sub(r"<video.*?</video>", video, body, flags=re.S)
    body = re.sub(r' (?:width|height|loading|id|srcset|sizes)="[^"]*"', "", body)
    body = re.sub(r'(<a [^>]*?href=")([^"]+)"', lambda m: m[1] + html.escape(urljoin(page, html.unescape(m[2]))) + '"', body)
    body = re.sub(r'(<img [^>]*?src=")([^"]+)"', lambda m: m[1] + data(local(m[2]), tmp) + '"', body)
    body = re.sub(r'(<p class="cta">)(.*?)(</p>)', lambda m: m[1] + re.sub(r"</a>\s*<a", "</a> · <a", m[2]) + m[3], body, flags=re.S)
    two = len(re.sub(r"<[^>]+>", " ", re.sub(r'"data:[^"]+"', "", body)).split()) > 300
    url = page + "#" + pid
    return f'''<!DOCTYPE html><html lang="{lang}"><head><meta charset="utf-8"><title>{title}</title><style>{CSS}</style></head><body>
<header><h1>{title}</h1></header><div class="by"><span>{t["by"]}</span><span>{meta.split(" · ")[0]}</span></div>
<main class="{"two" if two else "one"}">{body}</main>
<footer><a href="{url}"><img src="{qr(url)}"></a><p><b>{t["qr"]}</b><br><a href="{url}">{url.replace("https://", "")}</a><br>{t["end"]}</p></footer>
<script>{FIT}</script></body></html>'''


def make(job):
    lang, pid, sec, tmp = job
    f = Path(tmp) / f"{lang}-{pid}.html"
    f.write_text(sheet(lang, pid, sec, tmp), encoding="utf-8")
    out = ROOT / PAGES[lang]["dir"] / "pdf" / f"{pid}.pdf"
    out.parent.mkdir(exist_ok=True)
    subprocess.run(["google-chrome", "--headless=new", "--disable-gpu", f"--user-data-dir={tmp}/{lang}-{pid}", "--no-pdf-header-footer", f"--print-to-pdf={out}", f.as_uri()],
                   stdin=subprocess.DEVNULL, capture_output=True, timeout=90, check=True)
    info = subprocess.run(["pdfinfo", out], capture_output=True, text=True, check=True).stdout
    ok = re.search(r"Pages:\s+1\n", info) and "TOO LONG" not in info
    return f"{out.relative_to(ROOT)}: {out.stat().st_size // 1024} KB" + ("" if ok else "  <-- DOES NOT FIT ON ONE PAGE"), bool(ok)


def link(lang, pid, sec):
    """The post with the link to its PDF after the date."""
    own = OWN[lang].get(pid)
    href = "../" * PAGES[lang]["dir"].count("/") + own if own else f"pdf/{pid}.pdf"
    clean = re.sub(r' · <a class="pdf"[^>]*>.*?</a>', "", sec)
    return clean, re.sub(r'(<p class="small">.*?)(</p>)', lambda m: f'{m[1]} · <a class="pdf" href="{href}">{PAGES[lang]["link"]}</a>{m[2]}', clean, count=1, flags=re.S)


def main():
    state = json.loads(STATE.read_text()) if STATE.exists() else {}
    new, jobs, texts = {}, [], {}
    tmp = tempfile.TemporaryDirectory(ignore_cleanup_errors=True)
    for lang, t in PAGES.items():
        texts[lang] = src = (ROOT / t["dir"] / "index.html").read_text(encoding="utf-8")
        for sec, pid in posts(lang):
            clean, linked = link(lang, pid, sec)
            texts[lang] = texts[lang].replace(sec, linked)
            if pid in OWN[lang]:
                continue
            key = t["dir"] + "pdf/" + pid + ".pdf"
            new[key] = hashlib.sha256(clean.encode()).hexdigest()[:16]
            if "--all" in sys.argv or state.get(key) != new[key] or not (ROOT / key).exists():
                jobs.append((lang, pid, clean, tmp.name))
        if "--check" in sys.argv and texts[lang] != src:
            jobs.append((lang, "links", "", ""))
    if "--check" in sys.argv:
        print("Out of date: " + ", ".join(f"{j[0]}/{j[1]}" for j in jobs) if jobs else "The PDFs of the posts are up to date")
        sys.exit(bool(jobs))
    with ThreadPoolExecutor(4) as pool:
        results = list(pool.map(make, jobs))
    print("\n".join(r[0] for r in results))
    if not all(r[1] for r in results):
        sys.exit("Some posts do not fit: nothing was linked")
    for lang, t in PAGES.items():
        (ROOT / t["dir"] / "index.html").write_text(texts[lang], encoding="utf-8")
    STATE.write_text(json.dumps(new, indent=1, ensure_ascii=False) + "\n")
    print(f"{len(jobs)} PDFs made")


main()
