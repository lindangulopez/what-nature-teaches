/* Compares the site check across the languages of each example tender: which of the 14 points it finds, and on which page.
     node tender-desk/examples/site_check.cjs           all examples
     node tender-desk/examples/site_check.cjs -v        also print the words found
   Every language should find the points English finds (a point the English misses may still be found elsewhere: shown with +),
   and every example plan should mention all 14 points. */
const fs = require("fs"), path = require("path");
const HERE = __dirname, pdfjsLib = require(path.join(HERE, "../vendor/pdf.js")), { TD } = require(path.join(HERE, "../core.js"));
const app = fs.readFileSync(path.join(HERE, "../app.js"), "utf8"), rtlText = new Function(app.match(/^function rtlText[\s\S]*?^}/m)[0] + "\nreturn rtlText;")();
const arabic = items => { const t = items.map(x => x.str).join("").replace(/\s/g, ""); return t && (t.match(/[\u0600-\u06ff\ufb50-\ufdff\ufe70-\ufefc]/g) || []).length > 0.3 * t.length; };
const read = async f => { const doc = await pdfjsLib.getDocument({ data: new Uint8Array(fs.readFileSync(f)), isEvalSupported: false, verbosity: 0 }).promise, pages = [];
  for (let i = 1; i <= doc.numPages; i++) { const items = (await (await doc.getPage(i)).getTextContent()).items; pages.push(arabic(items) ? rtlText(items) : items.map(x => x.str + (x.hasEOL ? "\n" : "")).join("").replace(/[ \t]+/g, " ")); }
  return pages; };
(async () => {
  const verbose = process.argv.includes("-v"); let bad = 0;
  for (const ex of ["land", "water", "trust", "knowledge", "wealth"]) {
    const base = (await Promise.all([[ex + ".pdf"]].map(async ([f]) => TD.siteCheck(await read(path.join(HERE, f))))))[0];
    console.log(`${ex.padEnd(10)} English    ${base.map(x => x.page ? "x" : ".").join("")}`);
    for (const l of ["fr", "pt", "sw", "zu", "ar", "am"]) {
      const f = path.join(HERE, `${ex}.${l}.pdf`); if (!fs.existsSync(f)) continue;
      const pages = await read(f), lang = TD.tenderLang(pages);
      if (!TD.canCheckSite(pages)) { console.log(`${"".padEnd(10)} ${lang.padEnd(10)} (not checked)`); continue; }
      const s = TD.siteCheck(pages), missed = base.filter((b, i) => b.page && !s[i].page).map(b => b.name);
      if (missed.length) bad++;
      console.log(`${"".padEnd(10)} ${lang.padEnd(10)} ${s.map((x, i) => x.page ? (base[i].page ? "x" : "+") : base[i].page ? "!" : ".").join("")}${missed.length ? "  missed: " + missed.join(", ") : ""}`);
      if (verbose) s.forEach((x, i) => x.page && console.log(`             ${base[i].page ? " " : "+"} ${x.name}: ${x.found.slice(0, 110)}`));
    }
  }
  /* The example plans mention all 14 points, in every language */
  for (const l of ["", "fr.", "pt.", "sw.", "zu.", "ar.", "am."]) {
    const pages = await read(path.join(HERE, `plan.${l}pdf`)), s = TD.siteCheck(pages), missed = s.filter(x => !x.page).map(x => x.name);
    if (missed.length) bad++;
    console.log(`${`plan.${l}pdf`.padEnd(12)} ${TD.tenderLang(pages).padEnd(10)} ${s.map(x => x.page ? "x" : "!").join("")}${missed.length ? "  missed: " + missed.join(", ") : ""}`);
    if (verbose) s.forEach(x => x.page && console.log(`               ${x.name}: ${x.found.slice(0, 110)}`));
  }
  console.log(bad ? `${bad} version(s) miss a point` : "Every checked language finds what the English finds, and every plan mentions all 14 points."); process.exitCode = bad ? 1 : 0;
})();
