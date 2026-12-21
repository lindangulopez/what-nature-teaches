#!/usr/bin/env python3
"""Builds the invented example management plan for the commitments mode of Tender Desk (plan.pdf, in English).

  python3 tender-desk/examples/plan.py           writes plan.pdf (needs Google Chrome)
  python3 tender-desk/examples/plan.py --json    prints what the app should find, for plan_check.cjs

The mine, the holder, the places and the numbers are invented; the mine is the one of the land example tender.
The sources on the last page are real. Chapters 1 and 2 describe the project, with "will" on purpose: the app
should start at chapter 3, the programme. In it, C(...) marks a commitment the app must find, N(...) a sentence
it must leave out, and plain strings are not checked."""
import html, json, os, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from build import CSS, LARSSA, LARSSA_U, GNR, GNR_U
e = html.escape
C = lambda t: ("c", t); N = lambda t: ("n", t)
txt = lambda x: x if isinstance(x, str) else x[1]
p = lambda *xs: "".join(f"<p>{e(txt(x))}</p>" for x in xs)
ul = lambda *xs: "<ul>" + "".join(f"<li>{e(txt(x))}</li>" for x in xs) + "</ul>"
def table(head, *rows): return "<table><tr>" + "".join(f"<th>{e(h)}</th>" for h in head) + "</tr>" + "".join("<tr>" + "".join(f"<td>{e(txt(c))}</td>" for c in r) + "</tr>" for r in rows) + "</table>"

P1 = ("<h1>Environmental Management Programme</h1><p class=\"sub\">Closed Motswedira copper mine: rehabilitation and aftercare</p>"
      "<p class=\"box\">Fictional document, written for the Tender Desk app. The mine, the holder and the plan do not exist.</p>"
      + table(["", ""], ["Holder", "Motswedira Land Recovery Trust (fictional)"], ["Site", "Motswedira copper mine, 312 ha"], ["Version", "Draft 2, for comment"], ["Date", "March 2027"])
      + "<h2>Contents</h2>" + "".join(f"<p>{e(a)} {'.' * 60} {b}</p>" for a, b in [("1. Project description", 2), ("2. Environmental setting", 2), ("3. Environmental management programme", 3), ("4. Closure objectives", 6), ("5. Sources", 6)]))
P2 = ("<h2 style=\"margin-top:0\">1. Project description</h2>" + p(
        "The mine closed in 2019 after 41 years of open-pit copper mining.",
        "The rehabilitation will take place on 312 ha: the open pit, two waste rock dumps, a tailings facility and the plant area.",
        "Waste rock will be moved by truck from the eastern dump into the pit, along the old haul road.",
        "The plant buildings will be demolished, and the concrete will be crushed on site.",
        "The work will take about three years, followed by five years of aftercare.")
      + "<h2>2. Environmental setting</h2>" + p(
        "Mean annual rainfall is 480 mm, most of it falling between November and March. Monthly average temperatures range from 12 °C in July to 27 °C in January.",
        "The veld around the mine is mixed bushveld, with grasses, acacias and marula trees. Cattle and goats from Motswedira village graze up to the mine fence.",
        "The Motswedira stream runs 600 m south of the tailings facility. Groundwater is found at 18 to 25 m below the surface.",
        "Copper and sulphate in the stream were above the water quality guideline in 2021 and 2022, downstream of the tailings facility."))
P3 = ("<h2 style=\"margin-top:0\">3. ENVIRONMENTAL MANAGEMENT PROGRAMME</h2>" + p(
        N("This chapter lists the measures for rehabilitation and aftercare, with who carries them out and when."))
      + "<h2>3.1 Topsoil and earthworks</h2>" + p(N("Most of the topsoil was lost when the dumps were built. What is left lies on the plant area and along the haul road."))
      + table(["Impact", "Measure", "Responsible", "Timing"],
              ["Loss of topsoil", C("Strip the remaining topsoil to a depth of 300 mm before any earthworks."), "Earthworks contractor", "Year 1"],
              ["Loss of topsoil", C("Store topsoil in stockpiles no higher than 2 m, away from drainage lines."), "Earthworks contractor", "Year 1"],
              ["Erosion of slopes", C("Shape the waste rock dumps to slopes of no more than 18 degrees."), "Earthworks contractor", "Years 1 and 2"],
              ["Erosion of slopes", C("Spread topsoil to a depth of at least 200 mm on the shaped slopes."), "Earthworks contractor", "Years 1 and 2"])
      + "<h2>3.2 Revegetation</h2>" + ul(
        C("Sow a mix of local grasses within one month of spreading topsoil."),
        C("Plant nurse shrubs of local species at 400 per hectare on the dump slopes."),
        C("Collect seed from the veld around the mine, and buy no seed from outside the region."),
        C("The holder will replace dead plants each autumn for the first three years.")))
P4 = ("<h2 style=\"margin-top:0\">3.3 Water</h2>" + p(N("The tailings facility covers 46 ha and has no liner."))
      + ul(C("Divert clean stormwater around the tailings facility."),
           C("Seepage from the tailings facility will be collected in the lined pond and pumped back."),
           C("No water from the pit shall be released to the stream.")) +
      "<h2>3.4 Monitoring</h2>" + p(N("The table shows what is measured, where and how often."))
      + table(["What", "Where", "How often"],
              [C("Surface water quality: pH, sulphate and copper"), "Three points on the Motswedira stream", "Monthly"],
              [C("Groundwater level and quality"), "Four boreholes around the tailings facility", "Quarterly"],
              [C("Vegetation cover and species"), "Twelve fixed plots on the rehabilitated areas", "Annually, at the end of the rainy season"],
              [C("Erosion of the dump slopes"), "All shaped slopes", "Quarterly, and after each storm of more than 40 mm"])
      + p(C("If a result exceeds its limit, the ECO will report it to the holder within 48 hours, and the sample will be taken again within a week.")))
P5 = ("<h2 style=\"margin-top:0\">3.5 People around the site</h2>" + ul(
        C("The holder will meet the Motswedira village committee every three months during the work."),
        C("Employ people from Motswedira village for at least 60% of the rehabilitation jobs."),
        C("Keep the cattle out of rehabilitated areas until the grass cover reaches 50%."))
      + "<h2>3.6 Roles and reporting</h2>" + ul(
        C("The holder shall appoint an independent Environmental Control Officer (ECO) before the work starts."),
        C("The ECO will inspect the site weekly during earthworks and monthly afterwards."),
        C("Train all workers on this programme before they start on site."),
        C("The holder will submit an annual rehabilitation report to the Department by 31 March each year."),
        C("An external audit of this programme will be carried out every two years.")))
P6 = ("<h2 style=\"margin-top:0\">4. Closure objectives</h2>" + p(
        "The aim of the rehabilitation is safe, stable land that the village can use for grazing.")
      + table(["Objective", "Target"],
              ["Stable slopes", "No erosion gully deeper than 0.5 m"],
              ["Living cover", "60% of the cover of a nearby reference site"],
              ["Stream water", "Copper and sulphate in the stream within the guideline"])
      + "<h2>5. Sources</h2><p>The sources below are real. The mine, the numbers and the targets in this plan are invented.</p>"
      + "".join(f'<p class="src"><strong>{e(a)}.</strong><br><a href="{e(u)}">{e(u)}</a></p>' for a, u in [(LARSSA, LARSSA_U), (GNR, GNR_U)])
      + '<p class="src">Tender Desk: <a href="https://lindangulopez.github.io/what-nature-teaches/tender-desk/">lindangulopez.github.io/what-nature-teaches/tender-desk/</a></p><p class="src">Linda Angulo Lopez, CC BY 4.0.</p>')
PAGES = [P1, P2, P3, P4, P5, P6]

def marked(kind):
    """The texts marked C(...) or N(...), read back from the source of this file"""
    import ast
    tree = ast.parse(open(__file__, encoding="utf-8").read())
    return [n.args[0].value for n in ast.walk(tree) if isinstance(n, ast.Call) and getattr(n.func, "id", "") == kind and n.args and isinstance(n.args[0], ast.Constant)]

if __name__ == "__main__":
    if "--json" in sys.argv: print(json.dumps({"start": 3, "commit": marked("C"), "other": marked("N")}, ensure_ascii=False)); sys.exit()
    page = lambda body, n: f"<section>{body}<footer>Fictional document for learning. Not a real plan. Page {n}</footer></section>"
    doc = f'<!doctype html><html lang="en"><meta charset="utf-8"><title>Fictional plan: closed Motswedira copper mine</title><style>{CSS}ul{{margin:0 0 3mm;padding-left:6mm}}li{{margin:0 0 1.5mm}}</style>' + "".join(page(b, i) for i, b in enumerate(PAGES, 1)) + "</html>"
    with tempfile.TemporaryDirectory() as d:
        src = os.path.join(d, "p.html"); open(src, "w", encoding="utf-8").write(doc)
        out = os.path.join(HERE, "plan.pdf")
        subprocess.run(["google-chrome", "--headless", "--disable-gpu", "--no-pdf-header-footer", f"--user-data-dir={d}/p", f"--print-to-pdf={out}", "file://" + src], check=True, capture_output=True, timeout=90)
        print(out)
