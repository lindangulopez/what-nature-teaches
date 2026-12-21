/* Checks the commitments mode on the example plan: the programme start found, every commitment marked C(...) in plan.py found,
   no sentence marked N(...) found, and no found item holding two commitments.
     node tender-desk/examples/plan_check.cjs */
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const HERE = __dirname, pdfjsLib = require(path.join(HERE, "../vendor/pdf.js")), { TD } = require(path.join(HERE, "../core.js"));
const want = JSON.parse(execFileSync("python3", [path.join(HERE, "plan.py"), "--json"], { encoding: "utf8" }));
const key = s => s.replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();
(async () => {
  const doc = await pdfjsLib.getDocument({ data: new Uint8Array(fs.readFileSync(path.join(HERE, "plan.pdf"))), isEvalSupported: false, verbosity: 0 }).promise, pages = [];
  for (let i = 1; i <= doc.numPages; i++) pages.push((await (await doc.getPage(i)).getTextContent()).items.map(x => x.str + (x.hasEOL ? "\n" : "")).join("").replace(/[ \t]+/g, " "));
  const start = TD.programmeStart(pages), got = TD.commitments(pages, start || 1, pages.length), gk = got.map(c => key(c.quote)), bad = [];
  if (start !== want.start) bad.push(`programme start: ${start}, expected ${want.start}`);
  const owner = new Map();
  want.commit.forEach((c, n) => { const i = gk.findIndex(g => g.includes(key(c)) || key(c).includes(g)); if (i < 0) return bad.push("missed: " + c); if (owner.has(i)) bad.push(`two in one: ${got[i].quote}`); owner.set(i, n); });
  want.other.forEach(c => { if (gk.some(g => g.includes(key(c)))) bad.push("found, but not a commitment: " + c); });
  got.forEach((c, i) => { if (!owner.has(i)) bad.push(`extra (${c.kind}): ${c.quote}`); });
  const kinds = {}; got.forEach(c => kinds[c.kind] = (kinds[c.kind] || 0) + 1);
  console.log(`plan.pdf: ${pages.length} pages, programme from page ${start}, ${got.length} found, ${want.commit.length - bad.filter(b => b.startsWith("missed")).length}/${want.commit.length} commitments. ` + JSON.stringify(kinds));
  bad.forEach(b => console.log("  " + b)); console.log(bad.length ? `${bad.length} problems.` : "Every commitment found, nothing extra."); process.exit(bad.length ? 1 : 0);
})();
