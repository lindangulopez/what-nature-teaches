#!/usr/bin/env python3
"""Builds the invented example management plan for the commitments mode of Tender Desk, in English, French, Portuguese, Swahili and isiZulu.

  python3 tender-desk/examples/plan.py                writes plan.pdf, plan.fr.pdf, plan.pt.pdf, plan.sw.pdf and plan.zu.pdf (needs Google Chrome)
  python3 tender-desk/examples/plan.py plan.fr.pdf    writes only the files named
  python3 tender-desk/examples/plan.py --json         prints what the app should find in each, for plan_check.cjs

The mine, the holder, the places and the numbers are invented; the mine is the one of the land example tender.
The sources on the last page are real. Chapters 1 and 2 describe the project, with "will" (and its futures in the other
languages) on purpose: the app should start at chapter 3, the programme. In it, C(...) marks a commitment
the app must find, N(...) a sentence it must leave out, and plain strings are not checked.
The French, Portuguese, Swahili and isiZulu were written with AI and still need a check by a fluent speaker."""
import html, json, os, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from build import CSS, LARSSA, LARSSA_U, GNR, GNR_U
e = html.escape
C = lambda t: ("c", t); N = lambda t: ("n", t)
txt = lambda x: x if isinstance(x, str) else x[1]

EN = dict(
  h1="Environmental Management Programme", sub="Closed Motswedira copper mine: rehabilitation and aftercare",
  box="Fictional document, written for the Tender Desk app. The mine, the holder and the plan do not exist.",
  facts=[("Holder", "Motswedira Land Recovery Trust (fictional)"), ("Site", "Motswedira copper mine, 312 ha"), ("Version", "Draft 2, for comment"), ("Date", "March 2027")],
  contents="Contents", toc=["1. Project description", "2. Environmental setting", "3. Environmental management programme", "4. Closure objectives", "5. Sources"],
  pages=[
    [("h2", "1. Project description"), ("p",
      "The mine closed in 2019 after 41 years of open-pit copper mining.",
      "The rehabilitation will take place on 312 ha: the open pit, two waste rock dumps, a tailings facility and the plant area.",
      "Waste rock will be moved by truck from the eastern dump into the pit, along the old haul road.",
      "The plant buildings will be demolished, and the concrete will be crushed on site.",
      "The work will take about three years, followed by five years of aftercare."),
     ("h2", "2. Environmental setting"), ("p",
      "Mean annual rainfall is 480 mm, most of it falling between November and March. Monthly average temperatures range from 12 °C in July to 27 °C in January.",
      "The veld around the mine is mixed bushveld, with grasses, acacias and marula trees. Cattle and goats from Motswedira village graze up to the mine fence.",
      "The Motswedira stream runs 600 m south of the tailings facility. Groundwater is found at 18 to 25 m below the surface.",
      "Copper and sulphate in the stream were above the water quality guideline in 2021 and 2022, downstream of the tailings facility.")],
    [("h2", "3. ENVIRONMENTAL MANAGEMENT PROGRAMME"), ("p", N("This chapter lists the measures for rehabilitation and aftercare, with who carries them out and when.")),
     ("h2", "3.1 Topsoil and earthworks"), ("p", N("Most of the topsoil was lost when the dumps were built. What is left lies on the plant area and along the haul road.")),
     ("table", ["Impact", "Measure", "Responsible", "Timing"],
      ["Loss of topsoil", C("Strip the remaining topsoil to a depth of 300 mm before any earthworks."), "Earthworks contractor", "Year 1"],
      ["Loss of topsoil", C("Store topsoil in stockpiles no higher than 2 m, away from drainage lines."), "Earthworks contractor", "Year 1"],
      ["Erosion of slopes", C("Shape the waste rock dumps to slopes of no more than 18 degrees."), "Earthworks contractor", "Years 1 and 2"],
      ["Erosion of slopes", C("Spread topsoil to a depth of at least 200 mm on the shaped slopes."), "Earthworks contractor", "Years 1 and 2"]),
     ("h2", "3.2 Revegetation"), ("ul",
      C("Sow a mix of local grasses within one month of spreading topsoil."),
      C("Plant nurse shrubs of local species at 400 per hectare on the dump slopes."),
      C("Collect seed from the veld around the mine, and buy no seed from outside the region."),
      C("The holder will replace dead plants each autumn for the first three years."))],
    [("h2", "3.3 Water"), ("p", N("The tailings facility covers 46 ha and has no liner.")),
     ("ul", C("Divert clean stormwater around the tailings facility."),
      C("Seepage from the tailings facility will be collected in the lined pond and pumped back."),
      C("No water from the pit shall be released to the stream.")),
     ("h2", "3.4 Monitoring"), ("p", N("The table shows what is measured, where and how often.")),
     ("table", ["What", "Where", "How often"],
      [C("Surface water quality: pH, sulphate and copper"), "Three points on the Motswedira stream", "Monthly"],
      [C("Groundwater level and quality"), "Four boreholes around the tailings facility", "Quarterly"],
      [C("Vegetation cover and species"), "Twelve fixed plots on the rehabilitated areas", "Annually, at the end of the rainy season"],
      [C("Erosion of the dump slopes"), "All shaped slopes", "Quarterly, and after each storm of more than 40 mm"]),
     ("p", C("If a result exceeds its limit, the ECO will report it to the holder within 48 hours, and the sample will be taken again within a week."))],
    [("h2", "3.5 People around the site"), ("ul",
      C("The holder will meet the Motswedira village committee every three months during the work."),
      C("Employ people from Motswedira village for at least 60% of the rehabilitation jobs."),
      C("Keep the cattle out of rehabilitated areas until the grass cover reaches 50%.")),
     ("h2", "3.6 Roles and reporting"), ("ul",
      C("The holder shall appoint an independent Environmental Control Officer (ECO) before the work starts."),
      C("The ECO will inspect the site weekly during earthworks and monthly afterwards."),
      C("Train all workers on this programme before they start on site."),
      C("The holder will submit an annual rehabilitation report to the Department by 31 March each year."),
      C("An external audit of this programme will be carried out every two years."))],
    [("h2", "4. Closure objectives"), ("p", "The aim of the rehabilitation is safe, stable land that the village can use for grazing."),
     ("table", ["Objective", "Target"], ["Stable slopes", "No erosion gully deeper than 0.5 m"], ["Living cover", "60% of the cover of a nearby reference site"], ["Stream water", "Copper and sulphate in the stream within the guideline"]),
     ("h2", "5. Sources"), ("p", "The sources below are real. The mine, the numbers and the targets in this plan are invented."), ("sources",)]],
  licence="Linda Angulo Lopez, CC BY 4.0.", footer="Fictional document for learning. Not a real plan. Page {n}", title="Fictional plan: closed Motswedira copper mine")

FR = dict(
  h1="Programme de gestion environnementale", sub="Mine de cuivre fermée de Motswedira : réhabilitation et suivi après travaux",
  box="Document fictif, écrit pour l'application Tender Desk. La mine, le titulaire et le plan n'existent pas.",
  facts=[("Titulaire", "Fonds de restauration des terres de Motswedira (fictif)"), ("Site", "Mine de cuivre de Motswedira, 312 ha"), ("Version", "Projet 2, pour commentaires"), ("Date", "Mars 2027")],
  contents="Sommaire", toc=["1. Description du projet", "2. État initial de l'environnement", "3. Programme de gestion environnementale", "4. Objectifs de fermeture", "5. Sources"],
  pages=[
    [("h2", "1. Description du projet"), ("p",
      "La mine a fermé en 2019, après 41 ans d'exploitation du cuivre à ciel ouvert.",
      "La réhabilitation portera sur 312 ha : la fosse, deux verses à stériles, un parc à résidus et la zone de l'usine.",
      "Les stériles seront transportés par camion de la verse est vers la fosse, par l'ancienne piste de roulage.",
      "Les bâtiments de l'usine seront démolis, et le béton sera concassé sur place.",
      "Les travaux dureront environ trois ans, suivis de cinq ans de suivi."),
     ("h2", "2. État initial de l'environnement"), ("p",
      "Les précipitations annuelles moyennes sont de 480 mm, tombées surtout entre novembre et mars. Les températures moyennes mensuelles vont de 12 °C en juillet à 27 °C en janvier.",
      "La savane autour de la mine est un bushveld mixte, avec des graminées, des acacias et des marulas. Les bovins et les chèvres du village de Motswedira paissent jusqu'à la clôture de la mine.",
      "La rivière Motswedira coule à 600 m au sud du parc à résidus. La nappe se trouve entre 18 et 25 m de profondeur.",
      "Le cuivre et les sulfates dans la rivière dépassaient la valeur guide de qualité de l'eau en 2021 et 2022, en aval du parc à résidus.")],
    [("h2", "3. PROGRAMME DE GESTION ENVIRONNEMENTALE"), ("p", N("Ce chapitre présente les mesures de réhabilitation et de suivi, avec qui les met en œuvre et quand.")),
     ("h2", "3.1 Terre végétale et terrassements"), ("p", N("La plus grande partie de la terre végétale a été perdue lors de la construction des verses. Ce qui reste se trouve sur la zone de l'usine et le long de la piste de roulage.")),
     ("table", ["Impact", "Mesure", "Responsable", "Calendrier"],
      ["Perte de terre végétale", C("Décaper la terre végétale restante sur 300 mm d'épaisseur avant tout terrassement."), "Entreprise de terrassement", "Année 1"],
      ["Perte de terre végétale", C("Stocker la terre végétale en tas de 2 m de haut au plus, loin des axes de drainage."), "Entreprise de terrassement", "Année 1"],
      ["Érosion des talus", C("Remodeler les verses à stériles avec des pentes de 18 degrés au plus."), "Entreprise de terrassement", "Années 1 et 2"],
      ["Érosion des talus", C("Étaler au moins 200 mm de terre végétale sur les talus remodelés."), "Entreprise de terrassement", "Années 1 et 2"]),
     ("h2", "3.2 Revégétalisation"), ("ul",
      C("Semer un mélange de graminées locales dans le mois qui suit l'étalement de la terre végétale."),
      C("Planter des arbustes nourriciers d'espèces locales, à raison de 400 par hectare, sur les talus des verses."),
      C("Récolter les semences dans la savane autour de la mine, et n'acheter aucune semence hors de la région."),
      C("Le titulaire remplacera les plants morts chaque automne pendant les trois premières années."))],
    [("h2", "3.3 Eau"), ("p", N("Le parc à résidus couvre 46 ha et n'a pas de membrane d'étanchéité.")),
     ("ul", C("Dévier les eaux pluviales propres autour du parc à résidus."),
      C("Les eaux d'infiltration du parc à résidus seront collectées dans le bassin étanche et pompées vers le parc."),
      C("Aucune eau de la fosse ne doit être rejetée dans la rivière.")),
     ("h2", "3.4 Suivi"), ("p", N("Le tableau indique ce qui est mesuré, où et à quelle fréquence.")),
     ("table", ["Paramètre", "Lieu", "Fréquence"],
      [C("Qualité des eaux de surface : pH, sulfates et cuivre"), "Trois points sur la rivière Motswedira", "Mensuelle"],
      [C("Niveau et qualité des eaux souterraines"), "Quatre piézomètres autour du parc à résidus", "Trimestrielle"],
      [C("Couverture végétale et espèces"), "Douze placettes fixes sur les zones réhabilitées", "Annuelle, à la fin de la saison des pluies"],
      [C("Érosion des talus des verses"), "Tous les talus remodelés", "Trimestrielle, et après chaque orage de plus de 40 mm"]),
     ("p", C("Si un résultat dépasse sa limite, le RSE le signalera au titulaire dans les 48 heures, et l'échantillon sera prélevé de nouveau dans la semaine."))],
    [("h2", "3.5 Populations riveraines"), ("ul",
      C("Le titulaire rencontrera le comité du village de Motswedira tous les trois mois pendant les travaux."),
      C("Employer des habitants du village de Motswedira pour au moins 60 % des emplois de réhabilitation."),
      C("Tenir le bétail hors des zones réhabilitées jusqu'à ce que le couvert herbacé atteigne 50 %.")),
     ("h2", "3.6 Rôles et rapports"), ("ul",
      C("Le titulaire doit nommer un responsable du suivi environnemental (RSE) indépendant avant le début des travaux."),
      C("Le RSE inspectera le site chaque semaine pendant les terrassements, puis chaque mois."),
      C("Former tous les travailleurs à ce programme avant leur arrivée sur le site."),
      C("Le titulaire remettra un rapport annuel de réhabilitation au ministère avant le 31 mars de chaque année."),
      C("Un audit externe de ce programme sera réalisé tous les deux ans."))],
    [("h2", "4. Objectifs de fermeture"), ("p", "Le but de la réhabilitation est une terre sûre et stable, que le village peut utiliser pour le pâturage."),
     ("table", ["Objectif", "Cible"], ["Talus stables", "Aucune ravine de plus de 0,5 m de profondeur"], ["Couvert vivant", "60 % du couvert d'un site de référence voisin"], ["Eau de la rivière", "Cuivre et sulfates dans la rivière sous la valeur guide"]),
     ("h2", "5. Sources"), ("p", "Les sources ci-dessous sont réelles. La mine, les chiffres et les cibles de ce plan sont inventés."), ("sources",)]],
  licence="Linda Angulo Lopez, CC BY 4.0.", footer="Document fictif, pour apprendre. Ce n'est pas un vrai plan. Page {n}", title="Plan fictif : mine de cuivre fermée de Motswedira")

PT = dict(
  h1="Programa de Gestão Ambiental", sub="Mina de cobre encerrada de Motswedira: reabilitação e acompanhamento pós-obra",
  box="Documento fictício, escrito para a aplicação Tender Desk. A mina, o titular e o plano não existem.",
  facts=[("Titular", "Fundo de Recuperação de Terras de Motswedira (fictício)"), ("Local", "Mina de cobre de Motswedira, 312 ha"), ("Versão", "Rascunho 2, para comentários"), ("Data", "Março de 2027")],
  contents="Índice", toc=["1. Descrição do projeto", "2. Situação de referência ambiental", "3. Programa de gestão ambiental", "4. Objetivos de encerramento", "5. Fontes"],
  pages=[
    [("h2", "1. Descrição do projeto"), ("p",
      "A mina encerrou em 2019, após 41 anos de extração de cobre a céu aberto.",
      "A reabilitação abrangerá 312 ha: a corta, duas escombreiras, uma barragem de rejeitados e a área da fábrica.",
      "Os estéreis serão transportados de camião da escombreira leste para a corta, pela antiga estrada de acarreio.",
      "Os edifícios da fábrica serão demolidos, e o betão será britado no local.",
      "As obras durarão cerca de três anos, seguidas de cinco anos de acompanhamento."),
     ("h2", "2. Situação de referência ambiental"), ("p",
      "A precipitação média anual é de 480 mm, sobretudo entre novembro e março. As temperaturas médias mensais variam entre 12 °C em julho e 27 °C em janeiro.",
      "A savana em redor da mina é bushveld misto, com gramíneas, acácias e canhoeiros. O gado bovino e as cabras da aldeia de Motswedira pastam até à vedação da mina.",
      "O rio Motswedira corre 600 m a sul da barragem de rejeitados. A água subterrânea encontra-se entre 18 e 25 m de profundidade.",
      "O cobre e os sulfatos no rio ultrapassaram o valor de referência de qualidade da água em 2021 e 2022, a jusante da barragem de rejeitados.")],
    [("h2", "3. PROGRAMA DE GESTÃO AMBIENTAL"), ("p", N("Este capítulo apresenta as medidas de reabilitação e acompanhamento, com quem as executa e quando.")),
     ("h2", "3.1 Solo superficial e terraplenagens"), ("p", N("A maior parte do solo superficial perdeu-se quando as escombreiras foram construídas. O que resta está na área da fábrica e ao longo da estrada de acarreio.")),
     ("table", ["Impacte", "Medida", "Responsável", "Calendário"],
      ["Perda de solo superficial", C("Decapar o solo superficial restante até 300 mm de profundidade antes de qualquer terraplenagem."), "Empreiteiro de terraplenagens", "Ano 1"],
      ["Perda de solo superficial", C("Armazenar o solo superficial em pilhas com 2 m de altura no máximo, longe das linhas de drenagem."), "Empreiteiro de terraplenagens", "Ano 1"],
      ["Erosão dos taludes", C("Modelar as escombreiras com taludes de 18 graus no máximo."), "Empreiteiro de terraplenagens", "Anos 1 e 2"],
      ["Erosão dos taludes", C("Espalhar pelo menos 200 mm de solo superficial nos taludes modelados."), "Empreiteiro de terraplenagens", "Anos 1 e 2"]),
     ("h2", "3.2 Revegetação"), ("ul",
      C("Semear uma mistura de gramíneas locais no mês seguinte ao espalhamento do solo superficial."),
      C("Plantar arbustos protetores de espécies locais, à razão de 400 por hectare, nos taludes das escombreiras."),
      C("Recolher sementes na savana em redor da mina, e não comprar sementes de fora da região."),
      C("O titular substituirá as plantas mortas em cada outono durante os três primeiros anos."))],
    [("h2", "3.3 Água"), ("p", N("A barragem de rejeitados ocupa 46 ha e não tem revestimento impermeável.")),
     ("ul", C("Desviar as águas pluviais limpas em redor da barragem de rejeitados."),
      C("As infiltrações da barragem de rejeitados serão recolhidas na bacia revestida e bombeadas de volta."),
      C("Nenhuma água da corta deve ser descarregada no rio.")),
     ("h2", "3.4 Monitorização"), ("p", N("O quadro indica o que é medido, onde e com que frequência.")),
     ("table", ["Parâmetro", "Local", "Frequência"],
      [C("Qualidade das águas superficiais: pH, sulfatos e cobre"), "Três pontos no rio Motswedira", "Mensal"],
      [C("Nível e qualidade das águas subterrâneas"), "Quatro piezómetros em redor da barragem de rejeitados", "Trimestral"],
      [C("Cobertura vegetal e espécies"), "Doze parcelas fixas nas áreas reabilitadas", "Anual, no fim da época das chuvas"],
      [C("Erosão dos taludes das escombreiras"), "Todos os taludes modelados", "Trimestral, e após cada tempestade de mais de 40 mm"]),
     ("p", C("Se um resultado ultrapassar o seu limite, o fiscal ambiental informará o titular no prazo de 48 horas, e a amostra será recolhida de novo no prazo de uma semana."))],
    [("h2", "3.5 Comunidades vizinhas"), ("ul",
      C("O titular reunirá com o comité da aldeia de Motswedira a cada três meses durante as obras."),
      C("Empregar pessoas da aldeia de Motswedira em pelo menos 60 % dos postos de trabalho da reabilitação."),
      C("Manter o gado fora das áreas reabilitadas até a cobertura herbácea atingir 50 %.")),
     ("h2", "3.6 Funções e relatórios"), ("ul",
      C("O titular deve nomear um fiscal ambiental independente antes do início das obras."),
      C("O fiscal ambiental inspecionará o local todas as semanas durante as terraplenagens e, depois, todos os meses."),
      C("Formar todos os trabalhadores sobre este programa antes de começarem no local."),
      C("O titular entregará um relatório anual de reabilitação ao ministério até 31 de março de cada ano."),
      C("Uma auditoria externa deste programa será realizada a cada dois anos."))],
    [("h2", "4. Objetivos de encerramento"), ("p", "O objetivo da reabilitação é uma terra segura e estável, que a aldeia possa usar para pastagem."),
     ("table", ["Objetivo", "Meta"], ["Taludes estáveis", "Nenhuma ravina com mais de 0,5 m de profundidade"], ["Cobertura viva", "60 % da cobertura de um local de referência próximo"], ["Água do rio", "Cobre e sulfatos no rio abaixo do valor de referência"]),
     ("h2", "5. Fontes"), ("p", "As fontes abaixo são reais. A mina, os números e as metas deste plano são inventados."), ("sources",)]],
  licence="Linda Angulo Lopez, CC BY 4.0.", footer="Documento fictício para aprender. Não é um plano real. Página {n}", title="Plano fictício: mina de cobre encerrada de Motswedira")

SW = dict(
  h1="Programu ya Usimamizi wa Mazingira", sub="Mgodi wa shaba uliofungwa wa Motswedira: ukarabati wa ardhi na utunzaji baada ya kazi",
  box="Hati ya kubuni, imeandikwa kwa ajili ya programu ya Tender Desk. Mgodi, mmiliki na mpango huu havipo.",
  facts=[("Mmiliki", "Mfuko wa Kurejesha Ardhi wa Motswedira (wa kubuni)"), ("Eneo", "Mgodi wa shaba wa Motswedira, hekta 312"), ("Toleo", "Rasimu ya 2, kwa maoni"), ("Tarehe", "Machi 2027")],
  contents="Yaliyomo", toc=["1. Maelezo ya mradi", "2. Hali ya mazingira", "3. Programu ya usimamizi wa mazingira", "4. Malengo ya kufunga mgodi", "5. Vyanzo"],
  pages=[
    [("h2", "1. Maelezo ya mradi"), ("p",
      "Mgodi ulifungwa mwaka 2019 baada ya miaka 41 ya uchimbaji wa shaba kwenye shimo la wazi.",
      "Ukarabati utafanyika kwenye hekta 312: shimo, marundo mawili ya miamba taka, bwawa la mabaki na eneo la kiwanda.",
      "Miamba taka itasafirishwa kwa malori kutoka rundo la mashariki hadi shimoni, kupitia barabara ya zamani.",
      "Majengo ya kiwanda yatabomolewa, na saruji itasagwa papo hapo.",
      "Kazi itachukua takriban miaka mitatu, ikifuatiwa na miaka mitano ya utunzaji."),
     ("h2", "2. Hali ya mazingira"), ("p",
      "Wastani wa mvua kwa mwaka ni milimita 480, nyingi ikinyesha kati ya Novemba na Machi. Wastani wa joto kwa mwezi ni kati ya nyuzi 12 mwezi Julai na nyuzi 27 mwezi Januari.",
      "Uoto unaozunguka mgodi ni pori mchanganyiko lenye nyasi, mishita na miti ya marula. Ng'ombe na mbuzi wa kijiji cha Motswedira hulisha hadi kwenye uzio wa mgodi.",
      "Mto Motswedira unapita mita 600 kusini mwa bwawa la mabaki. Maji ya chini ya ardhi yanapatikana kwa kina cha mita 18 hadi 25.",
      "Shaba na salfeti katika mto zilizidi kiwango cha ubora wa maji mwaka 2021 na 2022, upande wa chini wa bwawa la mabaki.")],
    [("h2", "3. PROGRAMU YA USIMAMIZI WA MAZINGIRA"), ("p", N("Sura hii inaorodhesha hatua za ukarabati na utunzaji, pamoja na nani anazitekeleza na lini.")),
     ("h2", "3.1 Udongo wa juu na kazi za ardhi"), ("p", N("Sehemu kubwa ya udongo wa juu ilipotea wakati marundo yalipojengwa. Kilichobaki kiko kwenye eneo la kiwanda na kando ya barabara.")),
     ("table", ["Athari", "Hatua", "Anayehusika", "Muda"],
      ["Kupotea kwa udongo wa juu", C("Ondoa udongo wa juu uliobaki kwa kina cha milimita 300 kabla ya kazi yoyote ya ardhi."), "Mkandarasi wa kazi za ardhi", "Mwaka 1"],
      ["Kupotea kwa udongo wa juu", C("Hifadhi udongo wa juu katika marundo yasiyozidi urefu wa mita 2, mbali na njia za maji."), "Mkandarasi wa kazi za ardhi", "Mwaka 1"],
      ["Mmomonyoko wa miteremko", C("Tengeneza marundo ya miamba taka yawe na miteremko isiyozidi nyuzi 18."), "Mkandarasi wa kazi za ardhi", "Mwaka 1 na 2"],
      ["Mmomonyoko wa miteremko", C("Tandaza udongo wa juu kwa kina cha angalau milimita 200 kwenye miteremko iliyotengenezwa."), "Mkandarasi wa kazi za ardhi", "Mwaka 1 na 2"]),
     ("h2", "3.2 Kurejesha mimea"), ("ul",
      C("Panda mchanganyiko wa nyasi za asili ndani ya mwezi mmoja baada ya kutandaza udongo wa juu."),
      C("Pandikiza vichaka walezi vya spishi za asili, 400 kwa hekta, kwenye miteremko ya marundo."),
      C("Kusanya mbegu kutoka porini karibu na mgodi, na usinunue mbegu kutoka nje ya eneo hili."),
      C("Mmiliki atabadilisha mimea iliyokufa kila msimu wa vuli kwa miaka mitatu ya kwanza."))],
    [("h2", "3.3 Maji"), ("p", N("Bwawa la mabaki lina ukubwa wa hekta 46 na halina tabaka la kuzuia maji.")),
     ("ul", C("Elekeza maji safi ya mvua yazunguke bwawa la mabaki."),
      C("Maji yanayovuja kutoka bwawa la mabaki yatakusanywa kwenye bwawa lenye tabaka na kusukumwa kurudi."),
      C("Hakuna maji kutoka shimoni yatakayoruhusiwa kuingia mtoni.")),
     ("h2", "3.4 Ufuatiliaji"), ("p", N("Jedwali linaonyesha kinachopimwa, wapi na mara ngapi.")),
     ("table", ["Nini", "Wapi", "Mara ngapi"],
      [C("Ubora wa maji ya mto: pH, salfeti na shaba"), "Sehemu tatu kwenye mto Motswedira", "Kila mwezi"],
      [C("Kiwango na ubora wa maji ya chini ya ardhi"), "Visima vinne kuzunguka bwawa la mabaki", "Kila robo mwaka"],
      [C("Mfuniko wa mimea na spishi"), "Viwanja kumi na viwili vya kudumu kwenye maeneo yaliyokarabatiwa", "Kila mwaka, mwishoni mwa msimu wa mvua"],
      [C("Mmomonyoko wa miteremko ya marundo"), "Miteremko yote iliyotengenezwa", "Kila robo mwaka, na baada ya kila dhoruba ya zaidi ya milimita 40"]),
     ("p", C("Iwapo matokeo yatazidi kikomo chake, afisa wa mazingira atamjulisha mmiliki ndani ya saa 48, na sampuli itachukuliwa tena ndani ya wiki moja."))],
    [("h2", "3.5 Watu wanaozunguka eneo"), ("ul",
      C("Mmiliki atakutana na kamati ya kijiji cha Motswedira kila baada ya miezi mitatu wakati wa kazi."),
      C("Ajiri watu wa kijiji cha Motswedira kwa angalau asilimia 60 ya kazi za ukarabati."),
      C("Zuia ng'ombe wasiingie kwenye maeneo yaliyokarabatiwa hadi nyasi zifunike asilimia 50.")),
     ("h2", "3.6 Majukumu na ripoti"), ("ul",
      C("Mmiliki lazima ateue afisa huru wa mazingira kabla kazi haijaanza."),
      C("Afisa wa mazingira atakagua eneo kila wiki wakati wa kazi za ardhi, na kila mwezi baadaye."),
      C("Fundisha wafanyakazi wote kuhusu programu hii kabla hawajaanza kazi kwenye eneo."),
      C("Mmiliki atawasilisha ripoti ya mwaka ya ukarabati kwa Wizara kabla ya tarehe 31 Machi kila mwaka."),
      C("Ukaguzi wa nje wa programu hii utafanyika kila baada ya miaka miwili."))],
    [("h2", "4. Malengo ya kufunga mgodi"), ("p", "Lengo la ukarabati ni ardhi salama na imara, ambayo kijiji kinaweza kuitumia kwa malisho."),
     ("table", ["Lengo", "Kiwango"], ["Miteremko imara", "Hakuna korongo lenye kina cha zaidi ya mita 0.5"], ["Mfuniko hai", "Asilimia 60 ya mfuniko wa eneo la marejeo lililo karibu"], ["Maji ya mto", "Shaba na salfeti katika mto chini ya kiwango"]),
     ("h2", "5. Vyanzo"), ("p", "Vyanzo vilivyo hapa chini ni halisi. Mgodi, takwimu na malengo ya mpango huu ni ya kubuni."), ("sources",)]],
  licence="Linda Angulo Lopez, CC BY 4.0.", footer="Hati ya kubuni kwa kujifunza. Si mpango halisi. Ukurasa {n}", title="Mpango wa kubuni: mgodi wa shaba uliofungwa wa Motswedira")

ZU = dict(
  h1="Uhlelo Lokuphathwa Kwemvelo", sub="Imayini yethusi evaliwe yaseMotswedira: ukubuyiselwa komhlaba nokunakekelwa ngemuva komsebenzi",
  box="Lona ngumbhalo oqanjiwe, obhalelwe uhlelo lokusebenza i-Tender Desk. Imayini, umnikazi nohlelo akukho ngempela.",
  facts=[("Umnikazi", "Isikhwama Sokubuyiselwa Komhlaba SaseMotswedira (esiqanjiwe)"), ("Indawo", "Imayini yethusi yaseMotswedira, amahektha angu-312"), ("Inguqulo", "Uhlaka 2, lokuphawula"), ("Usuku", "Mashi 2027")],
  contents="Okuqukethwe", toc=["1. Incazelo yephrojekthi", "2. Isimo semvelo", "3. Uhlelo lokuphathwa kwemvelo", "4. Izinhloso zokuvala", "5. Imithombo"],
  pages=[
    [("h2", "1. Incazelo yephrojekthi"), ("p",
      "Imayini yavalwa ngo-2019 ngemuva kweminyaka engu-41 kumbiwa ithusi emgodini ovulekile.",
      "Ukubuyiselwa kuzokwenziwa emahektheni angu-312: umgodi, izinqwaba ezimbili zamatshe angasetshenziswa, idamu lezinsalela kanye nendawo yefektri.",
      "Amatshe azothuthwa ngamaloli esuka enqwabeni esempumalanga aye emgodini, ngomgwaqo omdala.",
      "Izakhiwo zefektri zizodilizwa, futhi ukhonkolo uzogaywa khona lapho.",
      "Umsebenzi uzothatha cishe iminyaka emithathu, kulandele iminyaka emihlanu yokunakekela."),
     ("h2", "2. Isimo semvelo"), ("p",
      "Isilinganiso semvula yonyaka singamamilimitha angu-480, eminingi yayo ina phakathi kukaNovemba noMashi. Amazinga okushisa aphakathi asukela ku-12 °C ngoJulayi aye ku-27 °C ngoJanuwari.",
      "Ihlathi elizungeze imayini liyi-bushveld exubile, elinotshani, imitholo nemithi yemarula. Izinkomo nezimbuzi zesigodi saseMotswedira zidla kuze kufike othangweni lwemayini.",
      "Umfula iMotswedira ugeleza amamitha angu-600 eningizimu yedamu lezinsalela. Amanzi angaphansi komhlaba atholakala ekujuleni kwamamitha angu-18 kuya ku-25.",
      "Ithusi ne-sulphate emfuleni kwadlula izinga lekhwalithi yamanzi ngo-2021 nango-2022, ngezansi kwedamu lezinsalela.")],
    [("h2", "3. UHLELO LOKUPHATHWA KWEMVELO"), ("p", N("Lesi sahluko sibala izinyathelo zokubuyisela nokunakekela, nokuthi ngubani ozenzayo nanini.")),
     ("h2", "3.1 Umhlabathi ongaphezulu nemisebenzi yomhlaba"), ("p", N("Ingxenye enkulu yomhlabathi ongaphezulu yalahleka lapho kwakhiwa izinqwaba. Okusele kusendaweni yefektri nasemaceleni komgwaqo.")),
     ("table", ["Umthelela", "Isinyathelo", "Obhekele", "Isikhathi"],
      ["Ukulahleka komhlabathi ongaphezulu", C("Susa umhlabathi ongaphezulu osele ekujuleni kwamamilimitha angu-300 ngaphambi kwanoma yimuphi umsebenzi womhlaba."), "Usonkontileka womsebenzi womhlaba", "Unyaka 1"],
      ["Ukulahleka komhlabathi ongaphezulu", C("Gcina umhlabathi ongaphezulu ezinqwabeni ezingeqi amamitha angu-2 ukuphakama, kude nemizila yamanzi."), "Usonkontileka womsebenzi womhlaba", "Unyaka 1"],
      ["Ukuguguleka kwemithambeka", C("Lungisa izinqwaba zamatshe zibe nemithambeka engeqi kumadigri angu-18."), "Usonkontileka womsebenzi womhlaba", "Iminyaka 1 no-2"],
      ["Ukuguguleka kwemithambeka", C("Sakaza umhlabathi ongaphezulu okungenani ongamamilimitha angu-200 emithambekeni elungisiwe."), "Usonkontileka womsebenzi womhlaba", "Iminyaka 1 no-2"]),
     ("h2", "3.2 Ukubuyisela izitshalo"), ("ul",
      C("Hlwanyela ingxube yotshani bendawo phakathi nenyanga eyodwa ngemuva kokusakaza umhlabathi ongaphezulu."),
      C("Tshala izihlahlana ezivikelayo zezinhlobo zendawo, ezingu-400 ehektheni ngalinye, emithambekeni yezinqwaba."),
      C("Qoqa imbewu ehlathini elizungeze imayini, futhi ungathengi imbewu evela ngaphandle kwesifunda."),
      C("Umnikazi uzoshintsha izitshalo ezifile njalo ekwindla eminyakeni emithathu yokuqala."))],
    [("h2", "3.3 Amanzi"), ("p", N("Idamu lezinsalela lingamahektha angu-46 futhi alinalo ungqimba oluvimba amanzi.")),
     ("ul", C("Phambukisa amanzi emvula ahlanzekile azungeze idamu lezinsalela."),
      C("Amanzi avuzayo edamini lezinsalela azoqoqwa echibini elinongqimba bese empompelwa emuva."),
      C("Akuvunyelwe ukuthi amanzi asemgodini akhishelwe emfuleni.")),
     ("h2", "3.4 Ukuqapha"), ("p", N("Ithebula libonisa okulinganiswayo, lapho nokuthi kangaki.")),
     ("table", ["Ini", "Kuphi", "Kangaki"],
      [C("Ikhwalithi yamanzi omfula: i-pH, i-sulphate nethusi"), "Izindawo ezintathu emfuleni iMotswedira", "Nyanga zonke"],
      [C("Izinga nekhwalithi yamanzi angaphansi komhlaba"), "Imigodi yamanzi emine ezungeze idamu lezinsalela", "Njalo ngekota"],
      [C("Ukumbozwa yizitshalo nezinhlobo zazo"), "Iziqephu eziyishumi nambili ezingaguquki ezindaweni ezibuyiselwe", "Minyaka yonke, ekupheleni kwenkathi yemvula"],
      [C("Ukuguguleka kwemithambeka yezinqwaba"), "Yonke imithambeka elungisiwe", "Njalo ngekota, nangemuva kwesiphepho ngasinye esingaphezu kwamamilimitha angu-40"]),
     ("p", C("Uma umphumela weqa umkhawulo wawo, isikhulu semvelo sizokwazisa umnikazi kungakapheli amahora angu-48, futhi isampula lizothathwa futhi kungakapheli isonto."))],
    [("h2", "3.5 Abantu abazungeze indawo"), ("ul",
      C("Umnikazi uzohlangana nekomiti lesigodi saseMotswedira njalo ezinyangeni ezintathu ngesikhathi somsebenzi."),
      C("Qasha abantu besigodi saseMotswedira okungenani kumaphesenti angu-60 emisebenzi yokubuyisela."),
      C("Gcina izinkomo zingangeni ezindaweni ezibuyiselwe kuze kube utshani bumboza amaphesenti angu-50.")),
     ("h2", "3.6 Izindima nemibiko"), ("ul",
      C("Umnikazi kufanele aqoke isikhulu semvelo esizimele ngaphambi kokuqala komsebenzi."),
      C("Isikhulu semvelo sizohlola indawo njalo ngesonto ngesikhathi somsebenzi womhlaba, bese kuba njalo ngenyanga ngemuva kwalokho."),
      C("Qeqesha bonke abasebenzi ngalolu hlelo ngaphambi kokuthi baqale emsebenzini."),
      C("Umnikazi uzothumela umbiko wonyaka wokubuyisela eMnyangweni ngaphambi komhla zingu-31 kuMashi unyaka ngamunye."),
      C("Ukuhlolwa okuzimele kwalolu hlelo kuzokwenziwa njalo eminyakeni emibili."))],
    [("h2", "4. Izinhloso zokuvala"), ("p", "Inhloso yokubuyisela ngumhlaba ophephile nozinzile, isigodi esingawusebenzisela ukuklabisa."),
     ("table", ["Inhloso", "Okuhlosiwe"], ["Imithambeka ezinzile", "Ayikho imisele yokuguguleka ejulile ngaphezu kwamamitha angu-0.5"], ["Ukumbozwa okuphilayo", "Amaphesenti angu-60 okumbozwa kwendawo eyisibonelo eseduze"], ["Amanzi omfula", "Ithusi ne-sulphate emfuleni ngaphansi kwezinga"]),
     ("h2", "5. Imithombo"), ("p", "Imithombo engezansi ingeyangempela. Imayini, izinombolo nezinhloso zalolu hlelo kuqanjiwe."), ("sources",)]],
  licence="Linda Angulo Lopez, CC BY 4.0.", footer="Umbhalo oqanjiwe wokufunda. Akulona uhlelo lwangempela. Ikhasi {n}", title="Uhlelo oluqanjiwe: imayini yethusi evaliwe yaseMotswedira")

VERSIONS = {"plan.pdf": ("en", EN), "plan.fr.pdf": ("fr", FR), "plan.pt.pdf": ("pt", PT), "plan.sw.pdf": ("sw", SW), "plan.zu.pdf": ("zu", ZU)}

def block(b):
    k, *xs = b
    if k == "h2": return f"<h2>{e(xs[0])}</h2>"
    if k == "p": return "".join(f"<p>{e(txt(x))}</p>" for x in xs)
    if k == "ul": return "<ul>" + "".join(f"<li>{e(txt(x))}</li>" for x in xs) + "</ul>"
    if k == "table": return "<table><tr>" + "".join(f"<th>{e(h)}</th>" for h in xs[0]) + "</tr>" + "".join("<tr>" + "".join(f"<td>{e(txt(c))}</td>" for c in r) + "</tr>" for r in xs[1:]) + "</table>"
    if k == "sources": return "".join(f'<p class="src"><strong>{e(a)}.</strong><br><a href="{e(u)}">{e(u)}</a></p>' for a, u in [(LARSSA, LARSSA_U), (GNR, GNR_U)]) + '<p class="src">Tender Desk: <a href="https://lindangulopez.github.io/what-nature-teaches/tender-desk/">lindangulopez.github.io/what-nature-teaches/tender-desk/</a></p>'

def build(lang, L):
    p1 = (f'<h1>{e(L["h1"])}</h1><p class="sub">{e(L["sub"])}</p><p class="box">{e(L["box"])}</p><table>' + "".join(f"<tr><th>{e(a)}</th><td>{e(b)}</td></tr>" for a, b in L["facts"]) + "</table>"
          + f'<h2>{e(L["contents"])}</h2>' + "".join(f"<p>{e(t)} {'.' * 60} {n}</p>" for t, n in zip(L["toc"], [2, 2, 3, 6, 6])))
    bodies = [p1] + ["".join(block(b) for b in pg).replace("<h2>", '<h2 style="margin-top:0">', 1) for pg in L["pages"]]
    bodies[-1] += f'<p class="src">{e(L["licence"])}</p>'
    page = lambda body, n: f'<section>{body}<footer>{e(L["footer"].format(n=n))}</footer></section>'
    return f'<!doctype html><html lang="{lang}"><meta charset="utf-8"><title>{e(L["title"])}</title><style>{CSS}ul{{margin:0 0 3mm;padding-left:6mm}}li{{margin:0 0 1.5mm}}</style>' + "".join(page(b, i) for i, b in enumerate(bodies, 1)) + "</html>"

def marked(L, kind):
    out = []
    def walk(x):
        if isinstance(x, tuple) and len(x) == 2 and x[0] == kind and isinstance(x[1], str): out.append(x[1])
        elif isinstance(x, (list, tuple)): [walk(y) for y in x]
    walk(L["pages"]); return out

if __name__ == "__main__":
    if "--json" in sys.argv: print(json.dumps({f: {"start": 3, "commit": marked(L, "c"), "other": marked(L, "n")} for f, (_, L) in VERSIONS.items()}, ensure_ascii=False)); sys.exit()
    only = sys.argv[1:]
    for name, (lang, L) in VERSIONS.items():
        if only and name not in only: continue
        with tempfile.TemporaryDirectory() as d:
            src = os.path.join(d, "p.html"); open(src, "w", encoding="utf-8").write(build(lang, L))
            out = os.path.join(HERE, name)
            subprocess.run(["google-chrome", "--headless", "--disable-gpu", "--no-pdf-header-footer", f"--user-data-dir={d}/p", f"--print-to-pdf={out}", "file://" + src], check=True, capture_output=True, timeout=90)
            print(out)
