/* Checks that Tender Desk finds every requirement clause of every example tender, in every language, and nothing else.
     node tender-desk/examples/check.cjs            all examples
     node tender-desk/examples/check.cjs water.ar   only the files whose name contains "water.ar"
   The clauses come from build.py (closing date, sections 2 to 5, 6.1 and the questions deadline) and, for the Musanza tender
   (example-tender.pdf and its translations), from musanza.py. The PDF is read as the page reads it:
   pdf.js, then the right-to-left rebuild of app.js for Arabic. A clause counts as found when each of its sentences is in a found requirement, and no requirement may hold two clauses. */
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const HERE = __dirname, pdfjsLib = require(path.join(HERE, "../vendor/pdf.js")), { TD } = require(path.join(HERE, "../core.js"));
const app = fs.readFileSync(path.join(HERE, "../app.js"), "utf8"), rtlText = new Function(app.match(/^function rtlText[\s\S]*?^}/m)[0] + "\nreturn rtlText;")();
const arabic = items => { const t = items.map(x => x.str).join("").replace(/\s/g, ""); return t && (t.match(/[\u0600-\u06ff\ufb50-\ufdff\ufe70-\ufefc]/g) || []).length > 0.3 * t.length; };
const expected = JSON.parse(execFileSync("python3", ["-c", `
import sys, json; sys.path.insert(0, ${JSON.stringify(HERE)}); import build, musanza
out = {name: musanza.expected(l) for name, l in musanza.versions()}
for name, t, u in build.versions():
    tech = sum(p for k, p in t["score"] if k != u["price"]); need = round(tech * .625 / 5) * 5
    out[name] = [u["closing"] + " " + t["closing"]] + t["bid"] + [x.format(pages=t["pages"]) for x in u["how"]] + t["work"] + t["people"] + [u["need"].format(need=need, tech=tech), u["q"].format(date=t["questions"])]
print(json.dumps(out, ensure_ascii=False))`], { encoding: "utf8" }));
const key = s => s.normalize("NFKC").replace(/ىل/g, "لى").replace(/[^\p{L}\p{N}]/gu, "");
const probe = k => k.length <= 24 ? k : k.slice(Math.floor(k.length / 2) - 12, Math.floor(k.length / 2) + 12);
(async () => {
  let bad = 0; const only = process.argv.slice(2);
  for (const [f, clauses] of Object.entries(expected)) {
    if (only.length && !only.some(o => f.includes(o))) continue;
    const doc = await pdfjsLib.getDocument({ data: new Uint8Array(fs.readFileSync(path.join(HERE, f))), isEvalSupported: false, verbosity: 0 }).promise, pages = [];
    for (let i = 1; i <= doc.numPages; i++) { const items = (await (await doc.getPage(i)).getTextContent()).items; pages.push(arabic(items) ? rtlText(items) : items.map(x => x.str + (x.hasEOL ? "\n" : "")).join("").replace(/[ \t]+/g, " ")); }
    const got = TD.extract(pages), gk = got.map(r => key(r.quote)), owner = new Map(), miss = [], merged = [];
    clauses.forEach((c, n) => {
      const hits = c.split(/(?<=[.።؟!])\s+/u).map(key).filter(k => k.length > 8).map(k => { const i = gk.findIndex(g => g.includes(k)); return i < 0 ? gk.findIndex(g => g.includes(probe(k))) : i; });
      if (hits.some(i => i < 0)) return miss.push(c);
      for (const i of hits) { if (owner.has(i) && owner.get(i) !== n) merged.push(got[i].quote); owner.set(i, n); }
    });
    const used = new Set(owner.keys());
    const extra = got.filter((_, i) => !used.has(i));
    if (miss.length || extra.length || merged.length) bad++;
    console.log(`${f.padEnd(26)} ${(TD.tenderLang(pages) || "?").padEnd(10)} ${clauses.length - miss.length}/${clauses.length}${extra.length ? `, ${extra.length} extra` : ""}${merged.length ? `, ${merged.length} merged` : ""}`);
    miss.forEach(m => console.log("   missed: " + m.slice(0, 120))); extra.forEach(r => console.log("   extra:  " + r.quote.slice(0, 120))); merged.forEach(q => console.log("   two clauses in one: " + q.slice(0, 160)));
  }
  console.log(bad ? `${bad} file(s) with problems` : "All requirements found, nothing extra."); process.exitCode = bad ? 1 : 0;
})();
