#!/usr/bin/env python3
"""Builds the five invented example tenders, one for each measure of the game Ground Truth.

  python3 tender-desk/examples/build.py      writes land.pdf, water.pdf, trust.pdf, knowledge.pdf, wealth.pdf (needs Google Chrome),
                                             and the French, Spanish, Portuguese and Swahili versions, land.fr.pdf and so on (texts in lang_*.py);
                                             and the Arabic, Amharic and isiZulu versions (land.ar.pdf, land.am.pdf, land.zu.pdf and so on)
  python3 tender-desk/examples/build.py land.ar.pdf    writes only the files named

Mines, buyers, places and numbers are invented. The sources on the last page are real.
Each section opens with a short sentence, and the last page avoids "must" and "at least", so that
Tender Desk quotes whole clauses and does not mistake the notes for requirements."""
import html, os, subprocess, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))

LARSSA = "Land Rehabilitation Guidelines for Surface Coal Mines (Coaltech, Minerals Council South Africa and LaRSSA, 2019)"
LARSSA_U = "https://www.larssa.co.za/sites/default/files/LaRSSA-Rehab-Guideline-FINAL-v1-August-2019.pdf"
GNR = "South Africa, Financial Provisioning Regulations, GN R1147 of 20 November 2015, Appendix 3"
GNR_U = "https://www.gov.za/sites/default/files/gcis_document/201511/39425rg10526gon1147.pdf"
SL = "Sierra Leone, Environment Protection (Mines and Minerals) Regulations, Statutory Instrument No. 10 of 2013"
SL_U = "https://faolex.fao.org/docs/pdf/sie216529.pdf"
UNEP = "UNEP, mine rehabilitation manual"
UNEP_U = "https://digitallibrary.un.org/record/436317/files/Mine_RehabManuall.pdf"
RJC = "Responsible Jewellery Council, Standards Guidance, COP 40: Mine Rehabilitation and Closure (2013)"
RJC_U = "https://www.responsiblejewellery.com/wp-content/uploads/RJC_Standards_Guidance_2013_eng_Provision_40.pdf"
NWT = "Canada, Guidelines for the Closure and Reclamation of Advanced Mineral Exploration and Mine Sites in the Northwest Territories (2013)"
NWT_U = "https://mvlwb.com/media/873/download"

ZA_BID = ["Bidders must be registered on the Central Supplier Database.",
          "Bidders must submit a valid tax compliance status PIN. Bids without it will be disqualified."]

TENDERS = {
"land": dict(
  ref="GT-LAND-001", measure="Land health", title="Bringing living soil back to the closed Motswedira copper mine, Limpopo, South Africa",
  buyer="Motswedira Land Recovery Trust", closing="30 April 2027, 12:00", length="36 months",
  background=["The Motswedira mine closed in 2011. The site covers 48 hectares: 22 hectares of dry tailings, 20 hectares of bare ground and 6 hectares of thin grass beside a nature reserve.",
              "The purpose of this contract is to help the land heal in steps: grasses that hold the soil first, then shrubs and young trees, then bushveld that renews itself.",
        "Two old shafts on the site are still open, and livestock from Motswedira village graze on the bare ground."],
  bid=ZA_BID + ["The bidder must have completed at least 2 revegetation projects of 10 hectares or more in the last 8 years.",
       "The team must include a plant ecologist and a soil scientist, each with at least 5 years of experience on mined land.",
       "Failure to attend the compulsory site visit on 7 April 2027 will lead to disqualification."],
  pages=20,
  work=["The contractor must test the soil and the tailings before planting, and share the results with the buyer.",
        "The contractor must sow pioneer grasses on all tailings and bare ground in the first rainy season.",
        "Topsoil must be stored in heaps of no more than 3 metres, and grassed if it stays there longer than 6 months.",
        "From the second rainy season, the contractor must plant shrubs and young trees in the shelter of nurse plants on at least 15 hectares.",
        "The contractor must test soil fungi from healthy ground nearby on trial plots of 1 hectare, beside plots without them, before any wider use.",
        "The contractor must put up at least 5 bird perches per hectare on 10 hectares of bare ground, and count the seedlings under them every season.",
        "Only indigenous species shall be planted. The list of species must be agreed with the elders of Motswedira village, who are paid for their time and named as they wish.",
        "The contractor must reach at least 60% plant cover on the tailings by the end of month 36, measured along fixed lines.",
        "The contractor must care for the planted areas during a maintenance period of 24 months after the last planting, and replace plants that die."],
  people=["The contractor must hold a meeting with Motswedira village before work starts and every three months after that.",
          "At least 40% of the workers must come from the surrounding villages.",
          "The contractor shall submit a yearly plan that compares the hectares planned with the hectares done, and explains any gap above 15%."],
  score=[("Method for soil and plants", 45), ("Experience of the team", 20), ("Work with the village", 15), ("Price", 20)],
  questions="16 April 2027",
  actions=[("Pioneer grasses", "4.2, 4.3", "Roots hold the tailings and start a soil."), ("Nurse plants", "4.4", "Older shrubs shade the seedlings."), ("Fungal network", "4.5", "A trial first: see the note on fungi below."), ("Perches for birds", "4.6", "Birds bring the seed, people count the result."), ("Local knowledge", "4.7", "Elders choose the species, with pay and credit.")],
  sources=[(LARSSA, LARSSA_U, "Soil heaps of 2 metres on average and 3 metres at most (section 7.3.4). An annual “nurse crop” that binds the soil for the perennial plants. Soil fungi have value, but research showing it is “currently limited”, hence the trial in 4.5."),
           (GNR, GNR_U, "The yearly comparison of planned and actual area, with gaps above 15% explained. Used here as a model: by early 2026 these rules covered rights approved after 20 November 2015, and older ones had more time.")]),
"water": dict(
  ref="GT-WATER-001", measure="Clean water", title="Cleaning the water of the closed Kambasso mine, Northern Province, Sierra Leone",
  buyer="Kambasso River Recovery Office", closing="14 May 2027, 12:00", length="30 months",
  background=["The Kambasso mine closed in 2016. It left a flooded pit of 5 hectares and 9 hectares of tailings beside the Kambasso stream. Two villages downstream fish and wash there.",
              "The purpose of this contract is to stop tailings from reaching the stream, and to clean the water that leaves the pit.",
        "Artisanal miners still dig for gold by hand in the stream bed below the pit."],
  bid=["Bidders must submit a valid tax clearance certificate. Bids without this certificate will be disqualified.",
       "Bidders must submit a certificate of business registration.",
       "The bidder must have built at least 1 treatment wetland that has worked for 2 years or more.",
       "The team must include a water chemist and a wetland ecologist, each with at least 5 years of experience.",
       "Failure to attend the compulsory site visit on 21 April 2027 will lead to disqualification."],
  pages=20,
  work=["The contractor must measure water quality in the pit, in the stream and at both villages for three months before any building starts.",
        "The contractor must build a wetland filter of at least 2 hectares on the shallow side of the pit, planted with local reeds.",
        "The design must state the flow, the time the water stays in the wetland, its working life and the water quality expected at the outlet.",
        "Water that leaves the wetland must have a pH between 6 and 9, no more than 50 mg/l of suspended solids and no more than 0.6 mg/l of copper at any moment.",
        "Polluted water must not be diluted with clean water to meet these limits.",
        "The bid must describe a second treatment step, ready to use if the wetland alone does not reach the limits.",
        "The contractor must move all tailings within 50 metres of the stream, and sow pioneer grasses on the rest before the first rainy season ends.",
        "The contractor must control erosion on the stream banks with living plants wherever the slope allows it."],
  people=["The contractor must meet both villages before work starts, and agree with them where people can fish and wash during the work.",
          "Water results must be posted in both villages within 14 days of each test, in words that everyone can use.",
          "The contractor must train at least 6 people from the villages to sample the water and look after the wetland.",
          "The contractor shall submit water results every month in the rainy season and every three months in the dry season."],
  score=[("Design of the wetland and second step", 45), ("Experience of the team", 20), ("Work with the villages", 15), ("Price", 20)],
  questions="30 April 2027",
  actions=[("Wetland filter", "4.2 to 4.6", "Plants and microbes slow the water and hold metals."), ("Pioneer grasses", "4.7", "Tailings held by roots stay out of the stream."), ("Listen first", "5.1, 5.2", "The people who use the water hear the results first.")],
  sources=[(SL, SL_U, "Regulation 47 gives the limits used in 4.4 (its yearly averages are stricter). Regulation 48 forbids dilution."),
           (UNEP, UNEP_U, "What the file of a wetland describes: flow, time in the wetland, working life, water quality. It also warns that biological treatment is “not a stand alone solution”, hence the second step in 4.6.")]),
"trust": dict(
  ref="GT-TRUST-001", measure="Community trust", title="Deciding together what happens to the closed Dumazela mine, Mpumalanga, South Africa",
  buyer="Dumazela Community Land Office", closing="28 May 2027, 12:00", length="24 months",
  background=["The Dumazela mine closed in 2015. Three villages with about 2,400 people live around 70 hectares of mined land. Earlier plans were written without them, and work stopped twice.",
              "The purpose of this contract is to agree a plan for the land with the three villages, and to start with work that makes daily life better."],
  bid=ZA_BID + ["The bidder must have led at least 2 land agreements with rural communities in the last 10 years, and give a community contact for each.",
       "The team must include a facilitator who speaks isiZulu or siSwati fluently, and a builder with experience of homes cooled by airflow.",
       "Failure to attend the compulsory meeting with the three villages on 5 May 2027 will lead to disqualification."],
  pages=15,
  work=["The contractor must hold at least 2 meetings in each village before proposing any work on the land.",
        "No work on the land shall start until each village has given its consent in its own way, and the decision is written down and read back.",
        "The contractor must return to each village at least once every three months, and report what was done with each comment.",
        "A liaison committee must be set up in the first two months, with at least two women among its members and a chair chosen by the villages.",
        "The contractor must improve 40 homes so that they stay cool with airflow, shade and thick walls, without machines. The families choose the order of the homes.",
        "Indoor temperature must be measured in 10 improved homes and 10 other homes during one summer.",
        "The contractor must prepare, with a lawyer chosen by the villages, a share agreement that gives them part of the income from any future business on the land.",
        "The contractor must open a complaints register, and answer every complaint within 14 days."],
  people=["Meetings must be held at times when women, young people and shepherds can come.",
          "At least 50% of the building work must go to workers or small businesses from the three villages.",
          "The contractor shall submit a report every three months, approved by the liaison committee before the buyer receives it."],
  score=[("Method for listening and consent", 45), ("Experience of the team", 20), ("Homes and share agreement", 20), ("Price", 15)],
  questions="14 May 2027",
  actions=[("Listen first", "4.1 to 4.4, 4.8", "Consent comes before the work, and is asked again."), ("Cool like a termite mound", "4.5, 4.6", "Homes stay cool with moving air."), ("Community share", "4.7", "The villages own a part and have a say.")],
  sources=[(RJC, RJC_U, "Regular talks with communities, workers and regulators about closure plans, and shared reviews of progress (COP 40.2)."),
           (NWT, NWT_U, "Comments are “clearly and accurately documented and considered” (section 1.4). Good practice from Canada, not law in South Africa."),
           (SL, SL_U, "Regulation 6 describes a liaison committee with two women or more. Borrowed as an idea: it is not law in South Africa.")]),
"knowledge": dict(
  ref="GT-KNOW-001", measure="Shared knowledge", title="An open archive of what heals the land, closed Dzumbathi mine, Limpopo, South Africa",
  buyer="Dzumbathi Land Archive", closing="11 June 2027, 12:00", length="24 months",
  background=["The Dzumbathi mine closed in 2012. Since then villagers, a school and two contractors have tried to restore 35 hectares. Some plots are green, others failed, and nobody wrote down why.",
              "The purpose of this contract is to record what works, with the people who found it, and to keep it open for the next village."],
  bid=ZA_BID + ["The bidder must have delivered at least 1 public data set or archive about land, plants or water in the last 5 years.",
       "The team must include an ecologist, a data manager and an interpreter who speaks Sepedi or Xitsonga fluently.",
       "Failure to attend the compulsory site visit on 19 May 2027 will lead to disqualification."],
  pages=15,
  work=["The contractor must map every plot tried since 2012 and record what was planted, by whom, and what is alive today.",
        "The contractor must hold at least 4 listening sessions with elders, farmers and the school before choosing what to record.",
        "Local knowledge shall be recorded only with the written or spoken consent of the person who shares it, who can withdraw it later.",
        "Each record must name the people who shared it, unless they ask not to be named, and state who may use it and for what.",
        "Knowledge that the elders want to keep private must stay out of the archive.",
        "Field data must be handed over in open formats, with the method, the date and the place of each measurement.",
        "The contractor must set up a monitoring plan with fixed points, a calendar, targets and what to do when a result fails.",
        "The archive must work without an internet connection at the school, and be in English and at least one language of the villages."],
  people=["Elders and interpreters must be paid for their time at the same daily rate as other local experts.",
          "The contractor must train at least 8 young people from the villages to measure the plots and update the archive.",
          "The contractor shall submit a yearly report that shows what was learnt from failures as well as successes."],
  score=[("Method for the archive and monitoring", 40), ("Consent, credit and languages", 25), ("Experience of the team", 20), ("Price", 15)],
  questions="28 May 2027",
  actions=[("Open the archive", "4.1, 4.6 to 4.8", "What works is written down and stays open."), ("Listen first", "4.2", "People decide what is worth recording."), ("Local knowledge", "4.3 to 4.5, 5.1", "Consent, credit and pay come with it.")],
  sources=[(LARSSA, LARSSA_U, "What a monitoring plan contains: places, methods, calendar, targets, corrective action and people in charge (section 13.1)."),
           (NWT, NWT_U, "Traditional Knowledge described as knowledge “built up by a group of people through generations of living in close contact with nature”. Good practice from Canada, not law in South Africa."),
           (GNR, GNR_U, "A yearly plan also names the shortcomings of the past 12 months. Used here as a model.")]),
"wealth": dict(
  ref="GT-WEALTH-001", measure="Local wealth", title="A local processing plant that keeps value at home, closed Lufimba mine, Copperbelt Province, Zambia",
  buyer="Lufimba Community Enterprise Office", closing="25 June 2027, 12:00", length="48 months",
  background=["The Lufimba mine closed in 2017. Traders buy its waste rock unprocessed and truck it away. Lufimba village, with about 1,800 people, earns little from it.",
              "The purpose of this contract is to build and run a small plant that turns tested waste rock into building stone and paving blocks, and to hand part of it to the village.",
        "The mine's environmental permit does not cover a processing plant."],
  bid=["Bidders must submit a valid tax clearance certificate. Bids without this certificate will be disqualified.",
       "Bidders must submit a certificate of incorporation and a valid NAPSA compliance certificate.",
       "The bidder must have run a processing business with 20 workers or more for at least 3 years.",
       "The team must include an engineer, a sales manager and a trainer, each with at least 5 years of experience.",
       "Failure to attend the compulsory site visit on 2 June 2027 will lead to disqualification."],
  pages=20,
  work=["The contractor must test the waste rock for metals and acid before using it. Rock that fails the test shall not be sold or used.",
        "The plant must stand on ground that is already stable, beside the village and at least 100 metres from the stream.",
        "The village must agree to the place, the working hours and the truck route before building starts.",
        "The contractor must process at least 70% of the rock at Lufimba from the second year. No more than 30% may leave unprocessed.",
        "A village trust must own at least 20% of the plant from the first day, with a seat on its board and yearly accounts that everyone can read.",
        "The contractor must sign sales agreements with buyers in at least 2 other African countries by the end of month 36.",
        "Water used in the plant must be reused, and any water released must pass through a wetland filter and be tested every month.",
        "The contractor must set aside money each year to close the plant and restore the ground under it."],
  people=["At least 60% of the workers must come from Lufimba and the villages around it, and at least 40% of the workers must be women.",
          "The contractor must train local managers, so that they can run the plant by the end of month 48.",
          "The contractor shall submit a report every three months on jobs, wages, sales and the share paid to the village trust."],
  score=[("Business plan and markets", 35), ("Jobs, training and village share", 30), ("Care for land and water", 15), ("Price", 20)],
  questions="11 June 2027",
  actions=[("Build local processing", "4.1 to 4.4", "Skills and jobs grow beside the village."), ("Export raw ore", "4.4", "Raw sales are limited, as in the deal you can negotiate in the game."), ("Community share", "4.5", "The village owns a part and has a say."), ("Trade across Africa", "4.6", "Buyers in other African countries make it last."), ("Wetland filter", "4.7", "A plant that uses water cleans it.")],
  sources=[(RJC, RJC_U, "Closure is judged by its lasting effect on the social, economic and institutional life of an area, so planning starts early. Money for closure is set aside (COP 40.3)."),
           ("ZCCM-IH, procurement notices, Zambia", "https://zccm-ih.com.zm/procurement/page/3", "The kinds of certificates in section 2. The shares, jobs and sales targets in this tender are invented: no source fixes them.")]),
}

CSS = """@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font:10.6pt/1.45 "Liberation Sans",Arial,sans-serif;color:#111}
section{position:relative;width:210mm;height:296.5mm;padding:17mm 22mm 20mm;break-after:page;overflow:hidden}section:last-child{break-after:auto}
h1{font-size:18pt;margin:0 0 3mm}h2{font-size:13pt;margin:5.5mm 0 2mm}p{margin:0 0 2.3mm}.sub{font-weight:700}
.box{border:1.5px solid #b3261e;padding:2.5mm 3.5mm;font-weight:700;margin:3mm 0}table{width:100%;border-collapse:collapse;margin:2mm 0 3mm}
td,th{border:1px solid #777;padding:1.5mm 2.3mm;text-align:start;vertical-align:top}footer{position:absolute;left:0;right:0;bottom:9mm;text-align:center;color:#b3261e;font-size:8.5pt}
.src{font-size:9.6pt}a{color:#1d4f8f;overflow-wrap:anywhere}"""
e = html.escape
def clauses(n, items): return "".join(f"<p>{n}.{i} {e(t)}</p>" for i, t in enumerate(items, 1))
EN = dict(
  lang="en", rfp="Request for Proposals", box="Fictional document, written for the game Ground Truth and the Tender Desk app. The mine, the buyer and the tender do not exist. Do not submit a bid.",
  buyer="Buyer", fictional="fictional", closing="Closing date", length="Length of the contract",
  h1="1. Background", h2="2. Who can bid", i2="The points below decide who is considered.",
  h3="3. How to bid", i3="The points below are about the file you send.",
  how=["The proposal must be written in English.", "The technical proposal must not exceed {pages} pages.", "The price must be given in a separate envelope.", "Late bids will not be accepted."],
  h4="4. The work", i4="The points below describe the work itself.",
  h5="5. People and reports", i5="The points below are about the people around the site, and what they receive.",
  h6="6. How bids are scored", i6="The table shows the points.", need="6.1 Bids that score below {need} points out of {tech} on the technical parts will not be considered.",
  part="Part", points="Points", price="Price",
  h7="7. Questions", q="Bidders may send questions in writing until {date}.",
  hg="From the game to this tender", ig="In Ground Truth, these actions help with the measure “{measure}”. This is how each one could read in a tender.",
  ga="Action in the game", gc="Clauses", gw="Why",
  hs="Real sources behind it", is_="The sources below are real. The places, dates, areas and other targets are invented. Some questions are left open on purpose: step 3 of Tender Desk helps you find them.",
  game="Game", licence="Linda Angulo Lopez, CC BY 4.0. Read the current law of the country before a real bid.",
  footer="Fictional document for learning. Not a real tender. Page {n}", title="Fictional tender: ", site="game/")

def build(t, u=EN):
    assert sum(p for _, p in t["score"]) == 100, t["ref"]
    tech = sum(p for k, p in t["score"] if k != u["price"]); need = round(tech * .625 / 5) * 5
    row = lambda a, b: f"<tr><th>{e(a)}</th><td>{e(b)}</td></tr>"
    p1 = f"""<h1>{e(u['rfp'])} {t['ref']}</h1><p class="sub">{e(t['title'])}</p>
<p class="box">{e(u['box'])}</p>
<table>{row(u['buyer'], t['buyer'] + ' (' + u['fictional'] + ')')}{row(u['closing'], t['closing'])}{row(u['length'], t['length'])}</table>
<h2>{e(u['h1'])}</h2>{''.join(f'<p>{e(x)}</p>' for x in t['background'])}
<h2>{e(u['h2'])}</h2><p>{e(u['i2'])}</p>{clauses(2, t['bid'])}"""
    p2 = f"""<h2 style="margin-top:0">{e(u['h3'])}</h2><p>{e(u['i3'])}</p>
{clauses(3, [x.format(pages=t['pages']) for x in u['how']])}
<h2>{e(u['h4'])}</h2><p>{e(u['i4'])}</p>{clauses(4, t['work'])}"""
    p3 = f"""<h2 style="margin-top:0">{e(u['h5'])}</h2><p>{e(u['i5'])}</p>{clauses(5, t['people'])}
<h2>{e(u['h6'])}</h2><p>{e(u['i6'])}</p><p>{e(u['need'].format(need=need, tech=tech))}</p>
<table><tr><th>{e(u['part'])}</th><th>{e(u['points'])}</th></tr>{''.join(f'<tr><td>{e(a)}</td><td>{b}</td></tr>' for a, b in t['score'])}</table>
<h2>{e(u['h7'])}</h2><p>{e(u['q'].format(date=t['questions']))}</p>"""
    p4 = f"""<h2 style="margin-top:0">{e(u['hg'])}</h2><p>{e(u['ig'].format(measure=t['measure']))}</p>
<table><tr><th>{e(u['ga'])}</th><th>{e(u['gc'])}</th><th>{e(u['gw'])}</th></tr>{''.join(f'<tr><td>{e(a)}</td><td>{e(b)}</td><td>{e(c)}</td></tr>' for a, b, c in t['actions'])}</table>
<h2>{e(u['hs'])}</h2><p>{e(u['is_'])}</p>
{''.join(f'<p class="src"><strong>{e(a)}.</strong> {e(c)}<br><a href="{e(x)}">{e(x)}</a></p>' for a, x, c in t['sources'])}
<p class="src">{e(u['game'])}: <a href="https://lindangulopez.github.io/what-nature-teaches/{u['site']}">lindangulopez.github.io/what-nature-teaches/{u['site']}</a><br>Tender Desk: <a href="https://lindangulopez.github.io/what-nature-teaches/tender-desk/">lindangulopez.github.io/what-nature-teaches/tender-desk/</a></p>
<p class="src">{e(u['licence'])}</p>"""
    page = lambda body, n: f"<section>{body}<footer>{e(u['footer'].format(n=n))}</footer></section>"
    return f'<!doctype html><html lang="{u["lang"]}"' + (f' dir="{u["dir"]}"' if u.get("dir") else "") + f'><meta charset="utf-8"><title>{e(u["title"] + t["title"])}</title><style>{CSS}</style>' + "".join(page(b, i) for i, b in enumerate([p1, p2, p3, p4], 1)) + "</html>"

def versions():
    """English, then French, Spanish, Portuguese and Swahili (lang_fr.py, lang_es.py, lang_pt.py, lang_sw.py), then Arabic, Amharic and isiZulu for the tenders they have: file name, tender, page texts"""
    import importlib, sys; sys.path.insert(0, HERE)
    for k, t in TENDERS.items(): yield k + ".pdf", t, EN
    for l in ("fr", "es", "pt", "sw", "ar", "am", "zu"):
        m = importlib.import_module("lang_" + l)
        for k, t in TENDERS.items():
            if k not in m.T: continue
            x = m.T[k]; assert len(x["notes"]) == len(t["sources"]) and [a[1] for a in x["actions"]] == [a[1].replace(" to ", {"fr": " à ", "es": " a ", "pt": " a ", "sw": " hadi ", "ar": " إلى ", "am": " እስከ ", "zu": " kuya ku-"}[l]) for a in t["actions"]], (l, k)
            yield f"{k}.{l}.pdf", dict(t, **{a: b for a, b in x.items() if a != "notes"}, sources=[(a, u, c) for (a, u, _), c in zip(t["sources"], x["notes"])]), m.UI

if __name__ == "__main__":
    import sys; only = sys.argv[1:]
    for name, t, u in versions():
        if only and name not in only: continue
        with tempfile.TemporaryDirectory() as d:
            src = os.path.join(d, "t.html"); open(src, "w", encoding="utf-8").write(build(t, u))
            out = os.path.join(HERE, name)
            subprocess.run(["google-chrome", "--headless", "--disable-gpu", "--no-pdf-header-footer", f"--user-data-dir={d}/p", f"--print-to-pdf={out}", "file://" + src], check=True, capture_output=True, timeout=90)
            print(out)
