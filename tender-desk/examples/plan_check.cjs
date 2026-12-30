/* Checks the commitments mode on the example plans (English, French, Spanish, Portuguese, Swahili, isiZulu, Arabic, Amharic): the programme start found, every commitment marked C(...) in plan.py found,
   no sentence marked N(...) found, and no found item holding two commitments.
     node tender-desk/examples/plan_check.cjs          all three
     node tender-desk/examples/plan_check.cjs fr       only the files whose name contains "fr" */
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const HERE = __dirname, pdfjsLib = require(path.join(HERE, "../vendor/pdf.js")), { TD } = require(path.join(HERE, "../core.js"));
const wants = JSON.parse(execFileSync("python3", [path.join(HERE, "plan.py"), "--json"], { encoding: "utf8" }));
/* Arabic pages are rebuilt right to left as the app does it (rtlText from app.js) */
const app = fs.readFileSync(path.join(HERE, "../app.js"), "utf8"), rtlText = new Function(app.match(/^function rtlText[\s\S]*?^}/m)[0] + "\nreturn rtlText;")();
const arabic = items => { const t = items.map(x => x.str).join("").replace(/\s/g, ""); return t && (t.match(/[\u0600-\u06ff\ufb50-\ufdff\ufe70-\ufefc]/g) || []).length > 0.3 * t.length; };
const key = s => s.normalize("NFKC").replace(/ىل/g, "لى").replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();
(async () => {
  let all = 0; const only = process.argv.slice(2);
  for (const [f, want] of Object.entries(wants)) {
    if (only.length && !only.some(o => f.includes(o))) continue;
    const doc = await pdfjsLib.getDocument({ data: new Uint8Array(fs.readFileSync(path.join(HERE, f))), isEvalSupported: false, verbosity: 0 }).promise, pages = [];
    for (let i = 1; i <= doc.numPages; i++) { const items = (await (await doc.getPage(i)).getTextContent()).items; pages.push(arabic(items) ? rtlText(items) : items.map(x => x.str + (x.hasEOL ? "\n" : "")).join("").replace(/[ \t]+/g, " ")); }
    const start = TD.programmeStart(pages), got = TD.commitments(pages, start || 1, pages.length), gk = got.map(c => key(c.quote)), bad = [];
    if (!TD.canCommit(pages)) bad.push("the commitments mode does not read this language: " + TD.tenderLang(pages));
    if (start !== want.start) bad.push(`programme start: ${start}, expected ${want.start}`);
    const owner = new Map();
    want.commit.forEach((c, n) => { const i = gk.findIndex(g => g.includes(key(c)) || key(c).includes(g)); if (i < 0) return bad.push("missed: " + c); if (owner.has(i)) bad.push(`two in one: ${got[i].quote}`); owner.set(i, n); });
    want.other.forEach(c => { if (gk.some(g => g.includes(key(c)))) bad.push("found, but not a commitment: " + c); });
    got.forEach((c, i) => { if (!owner.has(i)) bad.push(`extra (${c.kind}): ${c.quote}`); });
    const kinds = {}; got.forEach(c => kinds[c.kind] = (kinds[c.kind] || 0) + 1);
    console.log(`${f.padEnd(12)} ${TD.tenderLang(pages).padEnd(10)} programme from page ${start}, ${want.commit.length - bad.filter(b => b.startsWith("missed")).length}/${want.commit.length} commitments, ${got.length} found ` + JSON.stringify(kinds));
    bad.forEach(b => console.log("    " + b)); all += bad.length;
  }
  console.log(all ? `${all} problems.` : "Every commitment found, nothing extra."); process.exit(all ? 1 : 0);
})();
