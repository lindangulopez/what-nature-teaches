/* Compares the site check across the languages of each example tender (the five game tenders and the Musanza tender,
   ../example-tender.pdf): which of the 14 points it finds, and on which page.
     node tender-desk/examples/site_check.cjs           all examples
     node tender-desk/examples/site_check.cjs -v        also print the words found
   Every language should find the points English finds, on the same page (a point the English misses may still be found elsewhere: shown with +),
   every example plan should mention all 14 points, and its commitments speak of the same points in every language. */
const fs = require("fs"), path = require("path");
const HERE = __dirname, pdfjsLib = require(path.join(HERE, "../vendor/pdf.js")), { TD } = require(path.join(HERE, "../core.js"));
const app = fs.readFileSync(path.join(HERE, "../app.js"), "utf8"), rtlText = new Function(app.match(/^function rtlText[\s\S]*?^}/m)[0] + "\nreturn rtlText;")();
const arabic = items => { const t = items.map(x => x.str).join("").replace(/\s/g, ""); return t && (t.match(/[\u0600-\u06ff\ufb50-\ufdff\ufe70-\ufefc]/g) || []).length > 0.3 * t.length; };
const read = async f => { const doc = await pdfjsLib.getDocument({ data: new Uint8Array(fs.readFileSync(f)), isEvalSupported: false, verbosity: 0 }).promise, pages = [];
  for (let i = 1; i <= doc.numPages; i++) { const items = (await (await doc.getPage(i)).getTextContent()).items; pages.push(arabic(items) ? rtlText(items) : items.map(x => x.str + (x.hasEOL ? "\n" : "")).join("").replace(/[ \t]+/g, " ")); }
  return pages; };
(async () => {
  const verbose = process.argv.includes("-v"); let bad = 0;
  const file = (ex, l) => ex === "musanza" ? `../example-tender${l ? "." + l : ""}.pdf` : `${ex}${l ? "." + l : ""}.pdf`;
  for (const ex of ["land", "water", "trust", "knowledge", "wealth", "musanza"]) {
    const base = TD.siteCheck(await read(path.join(HERE, file(ex))));
    console.log(`${ex.padEnd(10)} English    ${base.map(x => x.page ? "x" : ".").join("")}`);
    for (const l of ["fr", "es", "pt", "sw", "zu", "ar", "am"]) {
      const f = path.join(HERE, file(ex, l)); if (!fs.existsSync(f)) continue;
      const pages = await read(f), lang = TD.tenderLang(pages);
      if (!TD.canCheckSite(pages)) { console.log(`${"".padEnd(10)} ${lang.padEnd(10)} (not checked)`); continue; }
      const s = TD.siteCheck(pages), missed = base.filter((b, i) => b.page && s[i].page !== b.page).map((b, i) => b.name + (s[base.indexOf(b)].page ? ` (page ${s[base.indexOf(b)].page}, not ${b.page})` : ""));
      if (missed.length) bad++;
      console.log(`${"".padEnd(10)} ${lang.padEnd(10)} ${s.map((x, i) => x.page ? (base[i].page ? (x.page === base[i].page ? "x" : "~") : "+") : base[i].page ? "!" : ".").join("")}${missed.length ? "  missed: " + missed.join(", ") : ""}`);
      if (verbose) s.forEach((x, i) => x.page && console.log(`             ${base[i].page ? " " : "+"} ${x.name}: ${x.found.slice(0, 110)}`));
    }
  }
  /* The example plans mention all 14 points, in every language */
  /* and each of their commitments speaks of the same site points as in English (what the commitments export shows) */
  let enTags;
  for (const l of ["", "fr.", "es.", "pt.", "sw.", "zu.", "ar.", "am."]) {
    const pages = await read(path.join(HERE, `plan.${l}pdf`)), s = TD.siteCheck(pages), missed = s.filter(x => !x.page).map(x => x.name);
    const lang = TD.tenderLang(pages), tags = TD.commitments(pages, TD.programmeStart(pages), pages.length).map(c => [TD.siteTags(c.quote, lang).join("; "), c.quote]);
    enTags = enTags || tags;
    const differ = tags.length === enTags.length ? tags.map((t, i) => [i, t]).filter(([i, t]) => t[0] !== enTags[i][0]) : [[-1, ["", "a different number of commitments"]]];
    if (missed.length || differ.length) bad++;
    differ.forEach(([i, t]) => console.log(`   commitment ${i + 1}: "${t[0]}" where English has "${(enTags[i] || [""])[0]}": ${t[1].slice(0, 80)}`));
    console.log(`${`plan.${l}pdf`.padEnd(12)} ${TD.tenderLang(pages).padEnd(10)} ${s.map(x => x.page ? "x" : "!").join("")}${missed.length ? "  missed: " + missed.join(", ") : ""}  commitments tagged ${tags.filter(t => t[0]).length} of ${tags.length}${differ.length ? `, ${differ.length} unlike English` : ""}`);
    if (verbose) s.forEach(x => x.page && console.log(`               ${x.name}: ${x.found.slice(0, 110)}`));
  }
  console.log(bad ? `${bad} version(s) miss a point` : "Every checked language finds what the English finds, on the same page, every plan mentions all 14 points, and every commitment speaks of the same site points as in English."); process.exitCode = bad ? 1 : 0;
})();
