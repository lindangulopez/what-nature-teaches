#!/usr/bin/env python3
"""Builds the Musanza example tender, "A whole mine site", in eight languages.

  python3 tender-desk/examples/musanza.py      writes tender-desk/example-tender.pdf (English) and example-tender.fr.pdf,
                                            .es, .pt, .sw, .zu, .ar and .am beside it (needs Google Chrome)
  python3 tender-desk/examples/musanza.py ../example-tender.fr.pdf    writes only the files named

The mine, the buyer and the numbers are invented. Unlike the five game tenders (build.py), it has no game page and no
sources: it is a plain tender for trying Tender Desk on a whole site. The background avoids requirement words, so that
Tender Desk finds the 22 requirements and nothing else (the pass mark is numbered 7.1, as 6.1 in the game tenders, so that it
starts a clause of its own); check.cjs checks that in every language.
The translations were written with AI and still need a check by a fluent speaker."""
import os, subprocess, tempfile, importlib, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import build
e = build.html.escape

# Section labels shared with the game tenders (build.EN, lang_*.UI); the Musanza tender adds its own headings
def ui(l):
    return build.EN if l == "en" else importlib.import_module("lang_" + l).UI

S = {
"en": dict(title="Rehabilitation of the closed Musanza copper mine, Copperbelt Province, Zambia",
  box="Fictional document, written to test the Tender Desk app. The mine, the buyer and the tender do not exist. Do not submit a bid.",
  buyer="Musanza Land Recovery Office", closing="31 March 2027, 12:00", length="18 months",
  background=["The Musanza mine closed in 2014. The site covers 64 hectares: two waste rock dumps, a dry tailings area and bare ground beside a seasonal stream. Wind carries dust to the village of Musanza, 900 metres away.",
              "The purpose of this contract is to shape the dumps, hold the soil, bring back vegetation and make the land safe for the people who live nearby."],
  bid=["Bidders must submit a valid tax clearance certificate. Bids without this certificate will be disqualified.",
       "Bidders must submit a certificate of incorporation.",
       "The bidder must have completed at least 2 rehabilitation projects of 10 hectares or more in the last 8 years.",
       "The team leader must have at least 7 years of experience in mine rehabilitation.",
       "The team must include a soil scientist and a community liaison officer.",
       "Failure to attend the compulsory site visit on 2 March 2027 will lead to disqualification."],
  work=["The contractor must strip and store topsoil apart from waste rock, and use it again on the site.",
        "The contractor shall plant indigenous species only. Seed must come from within 100 kilometres of the site.",
        "The contractor must reach at least 60% plant cover on the dumps by the end of month 18.",
        "The contractor must test water quality in the stream before the work, every three months during the work, and at the end.",
        "The contractor must control erosion on all slopes steeper than 18 degrees."],
  people=["The contractor must hold a meeting with the village of Musanza before work starts, and every three months after that.",
          "At least 40% of the workers must come from the surrounding villages."],
  reports=["The contractor shall submit a progress report every three months, with maps of the area planted.",
           "The contractor must hand over all field data in an open format."],
  score=[("Method for soil, water and plants", 35), ("Experience of the team", 25), ("Work with communities", 20), ("Price", 20)],
  questions="10 March 2027", h5="5. People", h6="6. Reports", h7="7. How bids are scored", h8="8. Questions",
  footer="Fictional document for testing. Not a real tender. Page {n}"),
"fr": dict(title="Réhabilitation de la mine de cuivre fermée de Musanza, province du Copperbelt, Zambie",
  box="Document fictif, écrit pour tester l'application Tender Desk. La mine, l'acheteur et l'appel d'offres n'existent pas. Ne déposez pas d'offre.",
  buyer="Bureau de restauration des terres de Musanza", closing="31 mars 2027, 12 h 00", length="18 mois",
  background=["La mine de Musanza a fermé en 2014. Le site couvre 64 hectares : deux verses à stériles, une zone de résidus secs et du sol nu le long d'un cours d'eau saisonnier. Le vent porte la poussière jusqu'au village de Musanza, à 900 mètres.",
              "Ce contrat vise à remodeler les verses, tenir le sol, faire revenir la végétation et rendre la terre sûre pour les personnes qui vivent à côté."],
  bid=["Les soumissionnaires doivent fournir une attestation de régularité fiscale valide. Les offres sans cette attestation seront éliminées.",
       "Les soumissionnaires doivent fournir un certificat d'immatriculation de l'entreprise.",
       "Le soumissionnaire doit avoir réalisé au moins 2 projets de réhabilitation de 10 hectares ou plus au cours des 8 dernières années.",
       "Le chef d'équipe doit avoir au moins 7 ans d'expérience en réhabilitation minière.",
       "L'équipe doit comprendre un pédologue et un agent de liaison communautaire.",
       "L'absence à la visite de site obligatoire du 2 mars 2027 entraînera l'élimination."],
  work=["Le titulaire doit décaper et stocker la terre végétale à part des stériles, et la réutiliser sur le site.",
        "Le titulaire doit planter uniquement des espèces indigènes. Les semences doivent provenir d'un rayon de 100 kilomètres autour du site.",
        "Le titulaire doit atteindre au moins 60 % de couvert végétal sur les verses à la fin du mois 18.",
        "Le titulaire doit analyser la qualité de l'eau du cours d'eau avant les travaux, tous les trois mois pendant les travaux, et à la fin.",
        "Le titulaire doit maîtriser l'érosion sur toutes les pentes de plus de 18 degrés."],
  people=["Le titulaire doit tenir une réunion avec le village de Musanza avant le début des travaux, puis tous les trois mois.",
          "Au moins 40 % des travailleurs doivent venir des villages voisins."],
  reports=["Le titulaire doit remettre un rapport d'avancement tous les trois mois, avec des cartes des surfaces plantées.",
           "Le titulaire doit remettre toutes les données de terrain dans un format ouvert."],
  score=[("Méthode pour le sol, l'eau et les plantes", 35), ("Expérience de l'équipe", 25), ("Travail avec les communautés", 20), ("Prix", 20)],
  questions="10 mars 2027", h5="5. Les personnes", h6="6. Rapports", h7="7. Notation des offres", h8="8. Questions",
  footer="Document fictif, pour tester. Ce n'est pas un vrai appel d'offres. Page {n}"),
"es": dict(title="Rehabilitación de la mina de cobre cerrada de Musanza, Provincia del Copperbelt, Zambia",
  box="Documento ficticio, escrito para probar la aplicación Tender Desk. La mina, la entidad contratante y la licitación no existen. No presente ninguna oferta.",
  buyer="Oficina de Restauración de Tierras de Musanza", closing="31 de marzo de 2027, 12:00", length="18 meses",
  background=["La mina de Musanza cerró en 2014. El emplazamiento ocupa 64 hectáreas: dos escombreras de estériles, una zona de relaves secos y suelo desnudo junto a un arroyo estacional. El viento lleva polvo hasta la aldea de Musanza, a 900 metros.",
              "Este contrato tiene por objeto remodelar las escombreras, sujetar el suelo, recuperar la vegetación y hacer que la tierra sea segura para las personas que viven cerca."],
  bid=["Los licitadores deben presentar un certificado válido de estar al corriente de los impuestos. Las ofertas sin este certificado serán descalificadas.",
       "Los licitadores deben presentar un certificado de constitución de la sociedad.",
       "El licitador debe haber terminado al menos 2 proyectos de rehabilitación de 10 hectáreas o más en los últimos 8 años.",
       "La persona que dirige el equipo debe tener al menos 7 años de experiencia en rehabilitación minera.",
       "El equipo debe incluir una persona especialista en suelos y otra encargada de las relaciones con la comunidad.",
       "La ausencia en la visita obligatoria al emplazamiento del 2 de marzo de 2027 supone la descalificación."],
  work=["El adjudicatario debe retirar y almacenar la tierra vegetal separada de los estériles, y volver a usarla en el emplazamiento.",
        "El adjudicatario debe plantar únicamente especies autóctonas. Las semillas deben proceder de un radio de 100 kilómetros alrededor del emplazamiento.",
        "El adjudicatario debe alcanzar al menos un 60 % de cubierta vegetal en las escombreras al final del mes 18.",
        "El adjudicatario debe analizar la calidad del agua del arroyo antes de los trabajos, cada tres meses durante los trabajos y al final.",
        "El adjudicatario debe controlar la erosión en todos los taludes de más de 18 grados."],
  people=["El adjudicatario debe celebrar una reunión con la aldea de Musanza antes de empezar los trabajos, y después cada tres meses.",
          "Al menos el 40 % de los trabajadores debe proceder de las aldeas vecinas."],
  reports=["El adjudicatario debe presentar un informe de avance cada tres meses, con mapas de la superficie plantada.",
           "El adjudicatario debe entregar todos los datos de campo en un formato abierto."],
  score=[("Método para el suelo, el agua y las plantas", 35), ("Experiencia del equipo", 25), ("Trabajo con las comunidades", 20), ("Precio", 20)],
  questions="10 de marzo de 2027", h5="5. Las personas", h6="6. Informes", h7="7. Cómo se puntúan las ofertas", h8="8. Preguntas",
  footer="Documento ficticio, para hacer pruebas. No es una licitación real. Página {n}"),
"pt": dict(title="Reabilitação da mina de cobre encerrada de Musanza, Província do Copperbelt, Zâmbia",
  box="Documento fictício, escrito para testar a aplicação Tender Desk. A mina, a entidade contratante e o concurso não existem. Não apresente proposta.",
  buyer="Gabinete de Recuperação de Terras de Musanza", closing="31 de março de 2027, 12h00", length="18 meses",
  background=["A mina de Musanza encerrou em 2014. O local tem 64 hectares: duas escombreiras de estéreis, uma zona de rejeitados secos e solo nu junto a um curso de água sazonal. O vento leva poeira até à aldeia de Musanza, a 900 metros.",
              "Este contrato tem por objetivo modelar as escombreiras, segurar o solo, trazer de volta a vegetação e tornar a terra segura para as pessoas que vivem perto."],
  bid=["Os concorrentes devem apresentar uma certidão de situação fiscal regularizada válida. As propostas sem esta certidão serão desclassificadas.",
       "Os concorrentes devem apresentar uma certidão de registo da empresa.",
       "O concorrente deve ter concluído pelo menos 2 projetos de reabilitação de 10 hectares ou mais nos últimos 8 anos.",
       "O chefe de equipa deve ter pelo menos 7 anos de experiência em reabilitação mineira.",
       "A equipa deve incluir um especialista em solos e um agente de ligação com as comunidades.",
       "A falta à visita obrigatória ao local de 2 de março de 2027 implica a desclassificação."],
  work=["O adjudicatário deve decapar e armazenar o solo superficial à parte dos estéreis, e voltar a usá-lo no local.",
        "O adjudicatário deve plantar apenas espécies nativas. As sementes devem vir de um raio de 100 quilómetros do local.",
        "O adjudicatário deve atingir pelo menos 60% de cobertura vegetal nas escombreiras no fim do mês 18.",
        "O adjudicatário deve analisar a qualidade da água do curso de água antes da obra, de três em três meses durante a obra, e no fim.",
        "O adjudicatário deve controlar a erosão em todos os taludes com mais de 18 graus."],
  people=["O adjudicatário deve fazer uma reunião com a aldeia de Musanza antes do início dos trabalhos e depois de três em três meses.",
          "Pelo menos 40% dos trabalhadores devem vir das aldeias vizinhas."],
  reports=["O adjudicatário deve apresentar um relatório de progresso de três em três meses, com mapas da área plantada.",
           "O adjudicatário deve entregar todos os dados de campo num formato aberto."],
  score=[("Método para o solo, a água e as plantas", 35), ("Experiência da equipa", 25), ("Trabalho com as comunidades", 20), ("Preço", 20)],
  questions="10 de março de 2027", h5="5. As pessoas", h6="6. Relatórios", h7="7. Avaliação das propostas", h8="8. Perguntas",
  footer="Documento fictício, para testar. Não é um concurso real. Página {n}"),
"sw": dict(title="Ukarabati wa mgodi wa shaba uliofungwa wa Musanza, Jimbo la Copperbelt, Zambia",
  box="Hati ya kubuni, iliyoandikwa kwa ajili ya kujaribu programu Tender Desk. Mgodi, mnunuzi na zabuni hii havipo. Usiwasilishe zabuni.",
  buyer="Ofisi ya Kurejesha Ardhi ya Musanza", closing="31 Machi 2027, saa 6:00 mchana", length="miezi 18",
  background=["Mgodi wa Musanza ulifungwa mwaka 2014. Eneo lina hekta 64: marundo mawili ya miamba taka, eneo la mabaki makavu ya madini na ardhi tupu kando ya kijito cha msimu. Upepo hupeleka vumbi hadi kijiji cha Musanza, umbali wa mita 900.",
              "Lengo la mkataba huu ni kutengeneza marundo, kushika udongo, kurudisha mimea na kuifanya ardhi kuwa salama kwa watu wanaoishi karibu."],
  bid=["Waombaji lazima wawasilishe cheti halali cha kulipa kodi. Zabuni zisizo na cheti hiki zitakataliwa.",
       "Waombaji lazima wawasilishe cheti cha usajili wa biashara.",
       "Mwombaji lazima awe amekamilisha angalau miradi 2 ya ukarabati wa ardhi ya hekta 10 au zaidi katika miaka 8 iliyopita.",
       "Kiongozi wa timu lazima awe na uzoefu wa angalau miaka 7 katika ukarabati wa migodi.",
       "Timu lazima iwe na mtaalamu wa udongo na afisa wa mawasiliano na jamii.",
       "Kutohudhuria ziara ya lazima ya eneo tarehe 2 Machi 2027 kutasababisha kuondolewa."],
  work=["Mkandarasi lazima aondoe na kuhifadhi udongo wa juu mbali na miamba taka, na autumie tena kwenye eneo.",
        "Mkandarasi lazima apande spishi za asili tu. Mbegu lazima zitoke ndani ya kilomita 100 kutoka eneo.",
        "Mkandarasi lazima afikie angalau asilimia 60 ya mfuniko wa mimea kwenye marundo ifikapo mwisho wa mwezi wa 18.",
        "Mkandarasi lazima apime ubora wa maji ya kijito kabla ya kazi, kila baada ya miezi mitatu wakati wa kazi, na mwishoni.",
        "Mkandarasi lazima adhibiti mmomonyoko kwenye miteremko yote yenye mwinuko wa zaidi ya nyuzi 18."],
  people=["Mkandarasi lazima afanye mkutano na kijiji cha Musanza kabla ya kazi kuanza na kila baada ya miezi mitatu baada ya hapo.",
          "Angalau asilimia 40 ya wafanyakazi lazima watoke vijiji vinavyozunguka."],
  reports=["Mkandarasi lazima awasilishe ripoti ya maendeleo kila baada ya miezi mitatu, pamoja na ramani za eneo lililopandwa.",
           "Mkandarasi lazima akabidhi data zote za uwandani katika muundo wazi."],
  score=[("Mbinu ya udongo, maji na mimea", 35), ("Uzoefu wa timu", 25), ("Kazi na jamii", 20), ("Bei", 20)],
  questions="10 Machi 2027", h5="5. Watu", h6="6. Ripoti", h7="7. Jinsi zabuni zinavyopimwa", h8="8. Maswali",
  footer="Hati ya kubuni, kwa majaribio. Si zabuni halisi. Ukurasa {n}"),
"zu": dict(title="Ukuvuselelwa kwemayini yethusi evaliwe yaseMusanza, esiFundazweni saseCopperbelt, eZambia",
  box="Lena yincwadi eqanjiwe, ebhalelwe ukuhlola uhlelo i-Tender Desk. Imayini, umthengi nethenda abekho. Ungalithumeli ibhidi.",
  buyer="Ihhovisi Lokubuyiselwa Komhlaba LaseMusanza", closing="31 Mashi 2027, ngo-12:00", length="izinyanga ezingu-18",
  background=["Imayini yaseMusanza yavalwa ngo-2014. Indawo ingamahektha angu-64: izinqwaba ezimbili zamatshe angasetshenziswanga, indawo yensalela eyomile nomhlaba ongenalutho eduze komfudlana wenkathi ethile. Umoya uthwala uthuli uluyise esigodini saseMusanza, esiqhele ngamamitha angu-900.",
              "Inhloso yale nkontileka ukulungisa izinqwaba, ukubamba inhlabathi, ukubuyisa izitshalo nokwenza umhlaba uphephe kubantu abahlala eduze."],
  bid=["Abahlinzeki kumele bathumele isitifiketi esisebenzayo sokukhokhwa kwentela. Amabhidi angenaso lesi sitifiketi azolahlwa.",
       "Abahlinzeki kumele bathumele isitifiketi sokubhaliswa kwebhizinisi.",
       "Umhlinzeki kumele abe eseqede okungenani amaphrojekthi angu-2 okuvuselela umhlaba ezindaweni ezingamahektha angu-10 noma ngaphezulu eminyakeni engu-8 edlule.",
       "Umholi wethimba kumele abe nesipiliyoni okungenani seminyaka engu-7 ekuvuseleleni izimayini.",
       "Ithimba kumele libe nesazi senhlabathi kanye nesikhulu sokuxhumana nomphakathi.",
       "Ukwehluleka ukuya ekuvakasheleni indawo okuyimpoqo mhla zingu-2 Mashi 2027 kuzoholela ekukhishweni."],
  work=["Usonkontileka kumele asuse futhi agcine inhlabathi engaphezulu ngokwehlukile kumatshe angasetshenziswanga, bese eyisebenzisa futhi endaweni.",
        "Usonkontileka kumele atshale izinhlobo zomdabu kuphela. Imbewu kumele ivele ngaphakathi kwamakhilomitha angu-100 ukusuka endaweni.",
        "Usonkontileka kumele afinyelele okungenani ku-60% wokumbozwa yizitshalo ezinqwabeni ekupheleni kwenyanga ye-18.",
        "Usonkontileka kumele ahlole ikhwalithi yamanzi omfudlana ngaphambi komsebenzi, njalo ezinyangeni ezintathu ngesikhathi somsebenzi, nasekugcineni.",
        "Usonkontileka kumele alawule ukuguguleka kuyo yonke imithambeka eweqa amadigri angu-18."],
  people=["Usonkontileka kumele abe nomhlangano nesigodi saseMusanza ngaphambi kokuqala komsebenzi nanjalo njalo ezinyangeni ezintathu ngemva kwalokho.",
          "Okungenani u-40% wabasebenzi kumele bavele ezigodini ezizungezile."],
  reports=["Usonkontileka kumele athumele umbiko wenqubekelaphambili ezinyangeni ezintathu, onamabalazwe endawo etshaliwe.",
           "Usonkontileka kumele anikeze yonke idatha yasensimini ngefomethi evulekile."],
  score=[("Indlela yenhlabathi, amanzi nezitshalo", 35), ("Isipiliyoni sethimba", 25), ("Ukusebenza nemiphakathi", 20), ("Intengo", 20)],
  questions="10 Mashi 2027", h5="5. Abantu", h6="6. Imibiko", h7="7. Indlela amabhidi ahlolwa ngayo", h8="8. Imibuzo",
  footer="Incwadi eqanjiwe yokuhlola. Akuyona ithenda yangempela. Ikhasi {n}"),
"ar": dict(title="استصلاح منجم موسانزا للنحاس المغلق، مقاطعة كوبربيلت، زامبيا",
  box="وثيقة خيالية، كُتبت لاختبار تطبيق Tender Desk. المنجم والمشتري والمناقصة غير موجودين. لا تقدّم عرضًا.",
  buyer="مكتب استصلاح أراضي موسانزا", closing="31 مارس 2027، الساعة 12:00", length="18 شهرًا",
  background=["أُغلق منجم موسانزا في عام 2014. تبلغ مساحة الموقع 64 هكتارًا: كومتان من الصخور المهملة ومنطقة مخلّفات جافة وأرض عارية بجوار مجرى مائي موسمي. تحمل الرياح الغبار إلى قرية موسانزا على بعد 900 متر.",
              "الغرض من هذا العقد هو تشكيل الأكوام وتثبيت التربة وإعادة النباتات وجعل الأرض آمنة للناس الذين يعيشون بالقرب منها."],
  bid=["يجب على مقدّمي العروض تقديم شهادة براءة ذمة ضريبية سارية. سيتم استبعاد العروض التي لا تتضمّن هذه الشهادة.",
       "يجب على مقدّمي العروض تقديم شهادة تسجيل تجاري.",
       "يجب أن يكون مقدّم العرض قد أنجز على الأقل 2 من مشاريع الاستصلاح بمساحة 10 هكتارات أو أكثر خلال آخر 8 سنوات.",
       "يجب أن تكون لدى قائد الفريق خبرة لا تقل عن 7 سنوات في استصلاح المناجم.",
       "يجب أن يضمّ الفريق خبيرًا في التربة ومسؤول اتصال مع المجتمع.",
       "عدم حضور زيارة الموقع الإلزامية في 2 مارس 2027 يؤدّي إلى الاستبعاد."],
  work=["يجب على المقاول إزالة التربة السطحية وتخزينها بعيدًا عن الصخور المهملة، وإعادة استخدامها في الموقع.",
        "يجب على المقاول ألا يزرع إلا الأنواع المحلية. يجب أن تأتي البذور من مسافة لا تتجاوز 100 كيلومتر من الموقع.",
        "يجب على المقاول الوصول إلى غطاء نباتي لا يقل عن 60% على الأكوام بحلول نهاية الشهر 18.",
        "يجب على المقاول فحص جودة المياه في المجرى قبل العمل، وكل ثلاثة أشهر أثناء العمل، وفي النهاية.",
        "يجب على المقاول مكافحة التآكل على جميع المنحدرات التي تزيد على 18 درجة."],
  people=["يجب على المقاول عقد اجتماع مع قرية موسانزا قبل بدء العمل وكل ثلاثة أشهر بعد ذلك.",
          "يجب أن يكون على الأقل 40% من العمّال من القرى المحيطة."],
  reports=["يلتزم المقاول بتقديم تقرير مرحلي كل ثلاثة أشهر، مع خرائط للمساحة المزروعة.",
           "يجب على المقاول تسليم جميع البيانات الميدانية بصيغة مفتوحة."],
  score=[("منهجية التربة والمياه والنباتات", 35), ("خبرة الفريق", 25), ("العمل مع المجتمعات", 20), ("السعر", 20)],
  questions="10 مارس 2027", h5="5. الناس", h6="6. التقارير", h7="7. كيف تُقيَّم العروض", h8="8. الأسئلة",
  footer="وثيقة خيالية للاختبار. ليست مناقصة حقيقية. الصفحة {n}"),
"am": dict(title="የተዘጋውን የሙሳንዛ የመዳብ ማዕድን ማውጫ መልሶ ማቋቋም፣ የኮፐርቤልት ግዛት፣ ዛምቢያ",
  box="በምናብ የተጻፈ ሰነድ፣ Tender Desk መተግበሪያን ለመፈተሽ የተዘጋጀ። ማዕድን ማውጫው፣ ገዢው እና ጨረታው አይገኙም። ጨረታ አያስገቡ።",
  buyer="የሙሳንዛ መሬት መልሶ ማቋቋሚያ ጽሕፈት ቤት", closing="ማርች 31 ቀን 2027፣ 12:00", length="18 ወራት",
  background=["የሙሳንዛ ማዕድን ማውጫ በ2014 ተዘጋ። ቦታው 64 ሄክታር ይሸፍናል፦ ሁለት የቆሻሻ ዓለት ክምሮች፣ ደረቅ የማዕድን ቅሪት ቦታ እና ከወቅታዊ ጅረት አጠገብ ባዶ መሬት። ነፋሱ አቧራውን 900 ሜትር ርቆ ወደሚገኘው የሙሳንዛ መንደር ይወስዳል።",
              "የዚህ ውል ዓላማ ክምሮቹን መቅረጽ፣ አፈሩን መያዝ፣ ዕፅዋትን መመለስ እና መሬቱን በአቅራቢያ ለሚኖሩ ሰዎች ደኅንነቱ የተጠበቀ ማድረግ ነው።"],
  bid=["ተወዳዳሪዎች የሚሠራ የግብር ክሊራንስ ሰርተፊኬት ማቅረብ አለባቸው። ይህ ሰርተፊኬት የሌላቸው ጨረታዎች ውድቅ ይደረጋሉ።",
       "ተወዳዳሪዎች የንግድ ምዝገባ ሰርተፊኬት ማቅረብ አለባቸው።",
       "ተወዳዳሪው ባለፉት 8 ዓመታት ውስጥ ቢያንስ 2 የ10 ሄክታር ወይም ከዚያ በላይ የመልሶ ማቋቋም ፕሮጀክቶችን ያጠናቀቀ መሆን አለበት።",
       "የቡድኑ መሪ በማዕድን ማውጫ መልሶ ማቋቋም ቢያንስ የ7 ዓመት የሥራ ልምድ ያለው መሆን አለበት።",
       "ቡድኑ የአፈር ባለሙያ እና የማኅበረሰብ ግንኙነት ኃላፊ ማካተት አለበት።",
       "በማርች 2 ቀን 2027 የሚደረገውን የግዴታ የቦታ ጉብኝት አለመገኘት ውድቅ ያስደርጋል።"],
  work=["ሥራ ተቋራጩ የላይኛውን አፈር ከቆሻሻ ዓለት ለይቶ መግፈፍና ማከማቸት፣ በቦታው ላይም መልሶ መጠቀም አለበት።",
        "ሥራ ተቋራጩ አገር በቀል ዝርያዎችን ብቻ መትከል አለበት። ዘሩ ከቦታው በ100 ኪሎ ሜትር ውስጥ የመጣ መሆን አለበት።",
        "ሥራ ተቋራጩ በ18ኛው ወር መጨረሻ በክምሮቹ ላይ ቢያንስ 60% የዕፅዋት ሽፋን ማድረስ አለበት።",
        "ሥራ ተቋራጩ ከሥራው በፊት፣ በሥራው ወቅት በየሦስት ወሩ እና በመጨረሻ በጅረቱ ውስጥ የውሃ ጥራትን መፈተሽ አለበት።",
        "ሥራ ተቋራጩ ከ18 ዲግሪ በላይ በሚያዘነብሉ ተዳፋቶች ሁሉ ላይ የአፈር መሸርሸርን መቆጣጠር አለበት።"],
  people=["ሥራ ተቋራጩ ሥራው ከመጀመሩ በፊት እና ከዚያ በኋላ በየሦስት ወሩ ከሙሳንዛ መንደር ጋር ስብሰባ ማድረግ አለበት።",
          "ቢያንስ 40% የሚሆኑት ሠራተኞች ከአካባቢው መንደሮች መምጣት አለባቸው።"],
  reports=["ሥራ ተቋራጩ የተተከለውን ቦታ ካርታዎች ጨምሮ በየሦስት ወሩ የሂደት ሪፖርት ማቅረብ አለበት።",
           "ሥራ ተቋራጩ ሁሉንም የመስክ መረጃዎች በክፍት ቅርጸት ማስረከብ አለበት።"],
  score=[("የአፈር፣ የውሃና የዕፅዋት ዘዴ", 35), ("የቡድኑ ልምድ", 25), ("ከማኅበረሰቦች ጋር የሚሠራ ሥራ", 20), ("ዋጋ", 20)],
  questions="ማርች 10 ቀን 2027", h5="5. ሰዎች", h6="6. ሪፖርቶች", h7="7. ጨረታዎች እንዴት እንደሚገመገሙ", h8="8. ጥያቄዎች",
  footer="ለሙከራ የተዘጋጀ ምናባዊ ሰነድ። እውነተኛ ጨረታ አይደለም። ገጽ {n}"),
}
PAGES = 20  # the page limit in 3.2

def need(t):
    tech = sum(p for _, p in t["score"][:-1]); return round(tech * .625 / 5) * 5, tech

def page(u, t, n, body): return f"<section>{body}<footer>{e(t['footer'].format(n=n))}</footer></section>"

def html(l):
    t, u = S[l], ui(l); assert sum(p for _, p in t["score"]) == 100
    nd, tech = need(t); row = lambda a, b: f"<tr><th>{e(a)}</th><td>{e(b)}</td></tr>"
    how = [x.format(pages=PAGES) for x in u["how"]]
    p1 = f"""<h1>{e(u['rfp'])} TEST-001</h1><p class="sub">{e(t['title'])}</p><p class="box">{e(t['box'])}</p>
<table>{row(u['buyer'], t['buyer'] + ' (' + u['fictional'] + ')')}{row(u['closing'], t['closing'])}{row(u['length'], t['length'])}</table>
<h2>{e(u['h1'])}</h2>{''.join(f'<p>{e(x)}</p>' for x in t['background'])}"""
    p2 = f"""<h2 style="margin-top:0">{e(u['h2'])}</h2>{build.clauses(2, t['bid'])}<h2>{e(u['h3'])}</h2>{build.clauses(3, how)}"""
    p3 = f"""<h2 style="margin-top:0">{e(u['h4'])}</h2>{build.clauses(4, t['work'])}<h2>{e(t['h5'])}</h2>{build.clauses(5, t['people'])}"""
    p4 = f"""<h2 style="margin-top:0">{e(t['h6'])}</h2>{build.clauses(6, t['reports'])}
<h2>{e(t['h7'])}</h2><table><tr><th>{e(u['part'])}</th><th>{e(u['points'])}</th></tr>{''.join(f'<tr><td>{e(a)}</td><td>{b}</td></tr>' for a, b in t['score'])}</table>
<p>7.1 {e(u['need'].split(' ', 1)[1].format(need=nd, tech=tech))}</p><h2>{e(t['h8'])}</h2><p>{e(u['q'].format(date=t['questions']))}</p>"""
    return (f'<!doctype html><html lang="{u["lang"]}"' + (f' dir="{u["dir"]}"' if u.get("dir") else "") + f'><meta charset="utf-8"><title>{e(t["title"])}</title><style>{build.CSS}</style>'
            + "".join(page(u, t, i, b) for i, b in enumerate([p1, p2, p3, p4], 1)) + "</html>")

def expected(l):
    """The 22 requirements Tender Desk must find: the closing date, sections 2 to 6, the pass mark and the questions deadline"""
    t, u = S[l], ui(l); nd, tech = need(t)
    return ([u["closing"] + " " + t["closing"]] + t["bid"] + [x.format(pages=PAGES) for x in u["how"]] + t["work"] + t["people"] + t["reports"]
            + [u["need"].split(" ", 1)[1].format(need=nd, tech=tech), u["q"].format(date=t["questions"])])

def versions():
    """File names, relative to this folder, with their languages"""
    for l in S: yield ("../example-tender.pdf" if l == "en" else f"../example-tender.{l}.pdf"), l

if __name__ == "__main__":
    only = sys.argv[1:]
    for name, l in versions():
        if only and name not in only: continue
        with tempfile.TemporaryDirectory() as d:
            src = os.path.join(d, "t.html"); open(src, "w", encoding="utf-8").write(html(l))
            out = os.path.normpath(os.path.join(HERE, name))
            subprocess.run(["google-chrome", "--headless", "--disable-gpu", "--no-pdf-header-footer", f"--user-data-dir={d}/p", f"--print-to-pdf={out}", "file://" + src], check=True, capture_output=True, timeout=90)
            print(out)
