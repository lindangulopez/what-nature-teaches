// Official sites taught in "Your region" and asked in the test: [environment authority, mining authority, public tenders].
// Opened, or confirmed by a web search, on 25 December 2026. Empty: no address could be confirmed, so the general question stays.
export const sites={
johannesburg:['https://www.dffe.gov.za/','https://www.dmpr.gov.za/','https://www.etenders.gov.za/'],
accra:['https://www.epa.gov.gh/','https://mlnr.gov.gh/','https://www.ghaneps.gov.gh/'],
kinshasa:['https://medd.gouv.cd/','https://mines.gouv.cd/','https://armp-rdc.cd/'],
nairobi:['https://www.nema.go.ke/','https://www.mining.go.ke/','https://tenders.go.ke/'],
gaborone:['https://www.gov.bw/environmental-management/application-environmental-assessment-ea-authorizations','https://www.gov.bw/ministries/ministry-minerals-and-energy','https://www.gov.bw/tenders'],
kingston:['https://www.nepa.gov.jm/','https://mgd.gov.jm/','https://www.gojep.gov.jm/'],
dakar:['https://www.denv.gouv.sn/','','http://www.marchespublics.sn/'],
'addis-ababa':['https://www.epa.gov.et/','https://www.mom.gov.et/en','https://production.egp.gov.et/'],
antananarivo:['https://www.environnement.mg/','https://mines.gov.mg/',''],
abuja:['https://environment.gov.ng/','https://msmd.gov.ng/','https://nocopo.bpp.gov.ng/'],
lusaka:['https://www.zema.org.zm/','https://www.mmmd.gov.zm/','https://www.zppa.org.zm/'],
windhoek:['https://www.meft.gov.na/','https://www.mme.gov.na/mines/','https://mfpe.gov.na/procurement-policy-unit'],
harare:['https://www.ema.co.zw/','https://www.mines.gov.zw/','https://egp.praz.org.zw/'],
kigali:['https://www.rema.gov.rw/','https://www.mmr.gov.rw/','https://www.umucyo.gov.rw/'],
abidjan:['https://www.environnement.gouv.ci/','https://mines.gouv.ci/','https://www.marchespublics.ci/'],
conakry:['https://medd.gov.gn/','https://mines.gov.gn/','https://armpguinee.org/'],
rabat:['https://www.environnement.gov.ma/','https://www.mem.gov.ma/','https://www.marchespublics.gov.ma/'],
algiers:['','https://www.energy.gov.dz/',''],
cairo:['https://eeaa.gov.eg/','https://www.petroleum.gov.eg/',''],
maputo:['https://www.agricultura.gov.mz/','https://www.inami.gov.mz/','https://www.ufsa.gov.mz/'],
luanda:['https://minamb.gov.ao/','https://mirempet.gov.ao/','https://compraspublicas.minfin.gov.ao/']};
// What a tender in the country asked bidders for, from COUNTRIES in tender-desk/core.js. q: [question, [right, wrong, wrong], explanation, second hint]
const DBSA=['DBSA request RFQ047/2025','https://www.dbsa.org/sites/default/files/media/documents/2025-07/RFQ047_2025%20Appointment%20of%20Service%20Provider%20for%20Update%20of%20SCM%20Documents.pdf'],ZCCM=['ZCCM-IH procurement notice','https://zccm-ih.com.zm/procurement/page/3'],GHA=['EPA Ghana statement, reported by MyJoyOnline','https://www.myjoyonline.com/govt-backing-is-no-permit-epa-warns-goldbod-ministries-over-reclamation-projects/'];
export const bid={
johannesburg:{src:DBSA,en:{item:'Before you bid for public work: register on the Central Supplier Database.',q:['Where does a firm register before it bids for public work in South Africa?',['On the Central Supplier Database.','On the Sentinel-2 satellite site.','On the list of invasive plants.'],'The tenders ask for this registration, so do it before you find one.','The name says what it lists: suppliers.']},
 zu:{item:'Ngaphambi kokufaka ithenda yomsebenzi kahulumeni: bhalisa ku-Central Supplier Database.',q:['Inkampani ibhalisa kuphi ngaphambi kokufaka ithenda yomsebenzi kahulumeni eNingizimu Afrika?',['Ku-Central Supplier Database.','Kusayithi lesathelayithi i-Sentinel-2.','Ohlwini lwezitshalo ezihlaselayo.'],'Amathenda acela lokhu kubhaliswa, ngakho kwenze ngaphambi kokuthola ithenda.','Igama lisho okusohlwini: “suppliers”, okusho abahlinzeki.']}},
lusaka:{src:ZCCM,en:{item:'Before you bid for public work: register on the government e-GP system and have a valid tax clearance certificate.',q:['Which papers do you prepare before you bid for public work in Zambia?',['The e-GP registration and a valid tax clearance certificate.','A satellite image and a plant list.','Only a letter from a friend.'],'A missing paper can put a good offer out of the race.','One is about the tender system, the other about tax.']}},
accra:{src:GHA,en:{item:'Before a contractor goes on site for reclamation: check the EPA permit (L.I. 2504, Regulation 40).',q:['In Ghana, what do you check before a contractor goes on site for reclamation work?',['That the EPA permit has been given.','That the trees have fruit.','That the price of gold is high.'],'L.I. 2504, Regulation 40, asks for the permit before the contractor goes on site.','The Environmental Protection Authority gives it.']}}};
// h: title. k: the three labels. q, y, g: question, explanation, second hint, in the same order.
export const say={
en:{h:'Official sites',k:['Environment','Mines','Public tenders'],b:'Before you bid',q:['Which of these is the official site of the environment authority, where you look for the contact to report polluted water?','Which of these is the official site of the authority in charge of mines, where you look for the current rules?','Which of these is the official site about public tenders?'],y:['Report what you saw, with the place, the date and a photo.','Rules change, so look at the official site and write down the date you read it.','Official sites are free to read. Be careful with anyone who asks for money to show you a public tender.'],g:['One of the others is about mines or data.','Look for the site about minerals, not water or tenders.','Look for the site about buying and contracts.']},
fr:{h:'Sites officiels',k:['Environnement','Mines','Marchés publics'],q:['Lequel est le site officiel de l’autorité de l’environnement, où chercher le contact pour signaler une eau polluée ?','Lequel est le site officiel de l’autorité chargée des mines, où chercher les règles en vigueur ?','Lequel est le site officiel sur les marchés publics ?'],y:['Signalez ce que vous avez vu, avec le lieu, la date et une photo.','Les règles changent : consultez le site officiel et notez la date de lecture.','Les sites officiels se lisent gratuitement. Méfiez-vous de quiconque demande de l’argent pour vous montrer un marché public.'],g:['L’un des autres concerne les mines ou des données.','Cherchez le site sur les minerais, pas sur l’eau ni les marchés.','Cherchez le site sur les achats et les contrats.']},
es:{h:"Sitios oficiales",
 k:["Medio ambiente", "Minas", "Licitaciones públicas"],
 q:[
"¿Cuál de estos es el sitio oficial de la autoridad ambiental, donde buscar el contacto para avisar de un agua contaminada?",
"¿Cuál de estos es el sitio oficial de la autoridad encargada de las minas, donde buscar las reglas vigentes?",
"¿Cuál de estos es el sitio oficial de las licitaciones públicas?"],
 y:["Comunique lo que ha visto, con el lugar, la fecha y una foto.", "Las reglas cambian: consulte el sitio oficial y anote la fecha en que lo leyó.", "Los sitios oficiales se leen gratis. Desconfíe de quien le pida dinero por enseñarle una licitación pública."],
 g:["Uno de los otros trata de minas o de datos.", "Busque el sitio sobre minerales, no sobre agua ni licitaciones.", "Busque el sitio sobre compras y contratos."]},
pt:{h:'Sites oficiais',k:['Ambiente','Minas','Concursos públicos'],q:['Qual destes é o site oficial da autoridade do ambiente, onde procura o contacto para comunicar água poluída?','Qual destes é o site oficial da autoridade responsável pelas minas, onde procura as regras em vigor?','Qual destes é o site oficial sobre concursos públicos?'],y:['Comunique o que viu, com o lugar, a data e uma fotografia.','As regras mudam: consulte o site oficial e anote a data em que o leu.','Os sites oficiais leem-se de graça. Desconfie de quem pede dinheiro para lhe mostrar um concurso público.'],g:['Um dos outros é sobre minas ou dados.','Procure o site sobre minérios, não sobre água nem concursos.','Procure o site sobre compras e contratos.']},
sw:{h:'Tovuti rasmi',k:['Mazingira','Madini','Zabuni za umma'],q:['Ni ipi kati ya hizi ni tovuti rasmi ya mamlaka ya mazingira, unapotafuta mawasiliano ya kuripoti maji yaliyochafuliwa?','Ni ipi kati ya hizi ni tovuti rasmi ya mamlaka inayosimamia madini, unapotafuta kanuni za sasa?','Ni ipi kati ya hizi ni tovuti rasmi ya zabuni za umma?'],y:['Ripoti ulichokiona, pamoja na mahali, tarehe na picha.','Kanuni hubadilika, kwa hiyo angalia tovuti rasmi na uandike tarehe uliyoisoma.','Tovuti rasmi husomwa bure. Kuwa mwangalifu na yeyote anayeomba pesa ili kukuonyesha zabuni ya umma.'],g:['Mojawapo ya nyingine inahusu madini au data.','Tafuta tovuti ya madini, si ya maji wala zabuni.','Tafuta tovuti ya ununuzi na mikataba.']},
zu:{h:'Amasayithi asemthethweni',k:['Imvelo','Izimayini','Amathenda kahulumeni'],q:['Iyiphi kulezi okuyisayithi elisemthethweni lophiko lwezemvelo, lapho uthola khona ongamazisa ngamanzi angcolile?','Iyiphi kulezi okuyisayithi elisemthethweni lophiko olubhekele izimayini, lapho ufuna khona imithetho yamanje?','Iyiphi kulezi okuyisayithi elisemthethweni lamathenda kahulumeni?'],y:['Bika okubonile, nendawo, usuku nesithombe.','Imithetho iyashintsha, ngakho bheka isayithi elisemthethweni ubhale usuku olifunde ngalo.','Amasayithi asemthethweni afundwa mahhala. Qaphela noma ngubani ocela imali ukuze akubonise ithenda kahulumeni.'],g:['Enye yezinye imayelana nezimayini noma idatha.','Bheka isayithi lezimbiwa, hhayi elamanzi noma elamathenda.','Bheka isayithi lokuthenga nezinkontileka.']},
ar:{h:'المواقع الرسمية',k:['البيئة','المناجم','الصفقات العمومية'],q:['أي هذه المواقع هو الموقع الرسمي للجهة المسؤولة عن البيئة، حيث تبحث عن جهة الاتصال للإبلاغ عن ماء ملوث؟','أي هذه المواقع هو الموقع الرسمي للجهة المسؤولة عن المناجم، حيث تبحث عن القواعد السارية؟','أي هذه المواقع هو الموقع الرسمي للصفقات العمومية؟'],y:['أبلغ عما رأيته مع المكان والتاريخ وصورة.','تتغير القواعد، فراجع الموقع الرسمي واكتب تاريخ قراءته.','قراءة المواقع الرسمية مجانية. احذر من أي شخص يطلب مالًا ليريك صفقة عمومية.'],g:['أحد الموقعين الآخرين يخص المناجم أو البيانات.','ابحث عن الموقع الخاص بالمعادن، لا بالماء ولا بالصفقات.','ابحث عن الموقع الخاص بالمشتريات والعقود.']},
am:{h:'ይፋዊ ድረ ገጾች',k:['አካባቢ ጥበቃ','ማዕድን','የመንግሥት ጨረታዎች'],q:['ከእነዚህ የተበከለ ውሃን ለማሳወቅ አድራሻ የሚፈልጉበት የአካባቢ ጥበቃ ባለሥልጣን ይፋዊ ድረ ገጽ የትኛው ነው?','ከእነዚህ በሥራ ላይ ያሉትን ደንቦች የሚፈልጉበት የማዕድን ጉዳይ ኃላፊ መሥሪያ ቤት ይፋዊ ድረ ገጽ የትኛው ነው?','ከእነዚህ የመንግሥት ጨረታዎች ይፋዊ ድረ ገጽ የትኛው ነው?'],y:['ያዩትን ከቦታው፣ ከቀኑና ከፎቶ ጋር ያሳውቁ።','ደንቦች ይለወጣሉ፣ ስለዚህ ይፋዊውን ድረ ገጽ ይመልከቱና ያነበቡበትን ቀን ይጻፉ።','ይፋዊ ድረ ገጾችን ማንበብ ነጻ ነው። የመንግሥት ጨረታ ለማሳየት ገንዘብ ከሚጠይቅ ሰው ይጠንቀቁ።'],g:['ከሌሎቹ አንዱ ስለ ማዕድን ወይም ስለ መረጃ ነው።','ስለ ውሃ ወይም ስለ ጨረታ ሳይሆን ስለ ማዕድን የሆነውን ይፈልጉ።','ስለ ግዢና ውል የሆነውን ይፈልጉ።']}};
export const short=u=>u.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,'');
// k: 0 environment, 1 mines, 2 tenders. Returns null when the address is not confirmed.
export function official(slug,i,l,k,see){
  const s=sites[slug],w=say[l];if(!s[k])return null;
  const no=[0,1,2].filter(x=>x!==k&&s[x]).map(x=>s[x]).concat('https://griis.org/','https://power.larc.nasa.gov/').slice(0,2).map(short);
  const key=(i+k+1)%3;no.splice(key,0,short(s[k]));
  return [w.q[k],no,w.y[k],see,w.g[k],key];
}
export function bidding(slug,i,l,see){
  const b=bid[slug];if(!b)return null;const [t,[ok,...no],why,h2]=b[l].q,key=(i+1)%3;no.splice(key,0,ok);
  return [t,no,why,see,h2,key];
}
