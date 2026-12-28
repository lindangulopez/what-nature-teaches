// The Swahili texts of the open positions page, sw/open-positions/. See open-text.mjs.
const COUNTRY={'South Africa':'Afrika Kusini',Ghana:'Ghana','Democratic Republic of the Congo':'Jamhuri ya Kidemokrasia ya Kongo',Kenya:'Kenya',Botswana:'Botswana',Jamaica:'Jamaika',Senegal:'Senegali',Ethiopia:'Ethiopia',Madagascar:'Madagaska',Nigeria:'Nigeria',Zambia:'Zambia',Namibia:'Namibia',Zimbabwe:'Zimbabwe',Rwanda:'Rwanda','Côte d’Ivoire':'Côte d’Ivoire',Guinea:'Guinea',Morocco:'Moroko',Algeria:'Algeria',Egypt:'Misri',Mozambique:'Msumbiji',Angola:'Angola',
Barbados:'Barbados',Comoros:'Komoro','French Guiana':'Guyana ya Kifaransa',Guyana:'Guyana',Liberia:'Liberia',Malawi:'Malawi','Sierra Leone':'Sierra Leone','Trinidad and Tobago':'Trinidad na Tobago',Uganda:'Uganda',
'KwaZulu-Natal':'KwaZulu-Natal',Limpopo:'Limpopo',Gauteng:'Gauteng',Mpumalanga:'Mpumalanga','North West':'Kaskazini Magharibi'};
const TOWN={'Moyamba District':'Wilaya ya Moyamba'};
const TOPIC={Trust:'Imani',Land:'Ardhi',Water:'Maji',Knowledge:'Maarifa','Local wealth':'Utajiri wa wenyeji'};
const SPOKE={'Listen first':'Sikiliza kwanza','Pioneer grasses':'Nyasi tangulizi','Wetland filter':'Kichujio cha eneo oevu','Local knowledge':'Maarifa ya wenyeji','Local processing':'Uchakataji wa ndani'};
const DUTY={'Meet people and listen':'Kukutana na watu na kuwasikiliza','Run a village or neighbourhood meeting':'Kuendesha mkutano wa kijiji au mtaa','Write the consent note':'Kuandika hati ya ridhaa','Meet fishers and shellfish gatherers':'Kukutana na wavuvi na wakusanyaji wa samakigamba',
'Collect native seed':'Kukusanya mbegu za asili','Start a nursery':'Kuanzisha kitalu','Plant and look after a site':'Kupanda na kutunza eneo','Protect dunes and river banks':'Kulinda matuta ya mchanga na kingo za mito',
'Walk and map a stream':'Kutembea kando ya kijito na kuchora ramani yake','Test the water':'Kupima maji','Look after a wetland':'Kutunza eneo oevu','Follow the water to the sea':'Kufuata maji hadi baharini',
'Record what elders agree to share':'Kurekodi yale ambayo wazee wanakubali kushiriki','Teach the lessons':'Kufundisha masomo','Take photos from the same point each season':'Kupiga picha kutoka sehemu ileile kila msimu','Map mangroves and beaches':'Kuchora ramani ya mikoko na fukwe',
'Help local firms read a tender':'Kusaidia kampuni za wenyeji kusoma zabuni','Price a job':'Kukadiria bei ya kazi','Start or support a cooperative':'Kuanzisha au kusaidia ushirika','Find work linked to the coast':'Kutafuta kazi zinazohusiana na pwani'};
const ROLE={Volunteer:'Mjitoleaji','Spoke leader':'Kiongozi wa tawi','Co-leader':'Kiongozi mwenza','Language checker':'Mkaguzi wa lugha','Co-facilitator':'Mwezeshaji mwenza'};
const SHARE={'places in this country':'maeneo ya nchi hii','places in the Caribbean and elsewhere in Africa':'maeneo ya Karibi na kwingineko Afrika'};
const LANGUAGE={Arabic:'Kiarabu',French:'Kifaransa',Portuguese:'Kireno',Swahili:'Kiswahili',isiZulu:'isiZulu',Amharic:'Kiamhari',English:'Kiingereza'};
const TEXT={...TOPIC,...SPOKE,...DUTY,
"See":"Tazama","the open tasks on the project board":"kazi zilizo wazi kwenye ubao wa mradi","and":"na","the milestones to 2037":"hatua kuu hadi 2037",", on GitHub.":", kwenye GitHub (kwa Kiingereza).",
'Open positions in the 21 hubs':'Nafasi zilizo wazi katika vitovu 21',
'Restoring land after mining':'Kurejesha ardhi baada ya uchimbaji madini','Vocational training':'Mafunzo ya ufundi',Hubs:'Vitovu',People:'Watu',Governance:'Utawala',
'Could this be you?':'Je, huyu anaweza kuwa wewe?',
'Volunteer to help people heal land after mining. Choose a place and a topic, then press the button.':'Jitolee kuwasaidia watu kuponya ardhi baada ya uchimbaji madini. Chagua mahali na mada, kisha ubonyeze kitufe.',
'1. Where?':'1. Wapi?','Choose a place':'Chagua mahali','2. Which topic?':'2. Mada gani?','Choose a topic':'Chagua mada',
'Next, you choose how to send your request: a private form, or GitHub. Nothing is sent before that.':'Kisha unachagua jinsi ya kutuma ombi lako: fomu ya faragha au GitHub. Hakuna kinachotumwa kabla ya hapo.',
'Choose a place and volunteer':'Chagua mahali na ujitolee',
"You don't need a certificate or a diploma. You need to be 18 or over, to know the place or its people, and to have a little time. You can live anywhere in the country or region.":'Huhitaji cheti wala diploma. Unahitaji kuwa na umri wa miaka 18 au zaidi, kulijua eneo au watu wake, na kuwa na muda kidogo. Unaweza kuishi popote katika nchi au kanda hiyo.',
'Would you like to lead a topic, co-lead a hub or check a language?':'Je, ungependa kuongoza mada, kuongoza kitovu pamoja nami au kukagua lugha?','See all the roles, hub by hub':'Tazama majukumu yote, kitovu kwa kitovu',
'How it works':'Jinsi inavyofanya kazi',
'Choose a place and a topic above, or find your hub below and click a task, a blank profile or a button. A window opens with two ways to send your request: the private form, or GitHub. A task or a volunteer profile asks for the role of volunteer in that topic.':'Chagua mahali na mada hapo juu, au tafuta kitovu chako hapa chini na ubofye kazi, wasifu mtupu au kitufe. Dirisha linafunguka lenye njia mbili za kutuma ombi lako: fomu ya faragha au GitHub. Kazi au wasifu wa mjitoleaji ni ombi la jukumu la mjitoleaji katika mada hiyo.',
'Never used GitHub? Use the private form: your choice is already written in it. If you know GitHub, create an issue there. Everyone can see it, so leave out your phone number, address and email. To learn GitHub,':'Hujawahi kutumia GitHub? Tumia fomu ya faragha: chaguo lako tayari limeandikwa humo. Ukiijua GitHub, fungua "issue" huko, yaani ombi la hadharani. Kila mtu anaweza kuiona, kwa hivyo usiandike nambari yako ya simu, anwani wala barua pepe. Ili kujifunza GitHub,','follow this guide':'fuata mwongozo huu (kwa Kiingereza)',
'I read your request, we talk, and I designate the roles. Your name then takes the place of a blank profile, if you agree.':'Ninasoma ombi lako, tunazungumza, kisha ninagawa majukumu. Jina lako linachukua nafasi ya wasifu mtupu, ukikubali.',
'All the roles are voluntary for now, and nobody pays to join. The year shown is if I lead the hub; it can open earlier if someone else commits to leading it. You can volunteer today and help to prepare it. The':'Kwa sasa majukumu yote ni ya kujitolea, na hakuna anayelipa ili kujiunga. Mwaka unaoonyeshwa ni ikiwa mimi ndiye nitaongoza kitovu; kinaweza kufunguliwa mapema zaidi mtu mwingine akijitolea kukiongoza. Unaweza kujitolea leo na kusaidia kukiandaa.','governance page':'Ukurasa wa utawala','explains who decides what.':'unaeleza nani anaamua nini.',
'Choose your hub':'Chagua kitovu chako',
'Do you know one of the places planned for 2027? Choose it here, to volunteer there or to lead its topic:':'Je, unajua mojawapo ya maeneo yaliyopangwa kwa 2027? Lichague hapa, ili kujitolea huko au kuongoza mada yake:',
'For another place, open the hub nearest to you:':'Kwa eneo lingine, fungua kitovu kilicho karibu nawe zaidi:',
'In Jamaica?':'Uko Jamaika?',
'Co-leaders':'Viongozi wenza','Co-leader':'Kiongozi mwenza',Leader:'Kiongozi',Volunteer:'Mjitoleaji',volunteer:'jitolee','lead this topic':'ongoza mada hii','Lead this topic':'Ongoza mada hii','all places are taken':'nafasi zote zimejaa','All places are taken.':'Nafasi zote zimejaa.',
'Lead the hub with me: plan its sessions and support its spoke leaders.':'Ongoza kitovu pamoja nami: kupanga vikao vyake na kuwasaidia viongozi wa matawi.',
'Lead the hub with me: plan its sessions and support its spoke leaders. The two co-leaders share the work: one for the places in this country, one for the places in the Caribbean and elsewhere in Africa.':'Ongoza kitovu pamoja nami: kupanga vikao vyake na kuwasaidia viongozi wa matawi. Viongozi wenza wawili wanagawana kazi: mmoja kwa maeneo ya nchi hii, mwingine kwa maeneo ya Karibi na kwingineko Afrika.',
'Co-lead this hub':'Ongoza kitovu hiki pamoja nami','Co-lead the places in this country':'Ongoza pamoja nami maeneo ya nchi hii','Co-lead the places in the Caribbean and elsewhere in Africa':'Ongoza pamoja nami maeneo ya Karibi na kwingineko Afrika',
'Other tasks for the whole hub:':'Kazi nyingine kwa kitovu kizima:','check a language':'kagua lugha','run sessions':'endesha vikao',
'How would you like to ask?':'Ungependa kutuma ombi lako vipi?','Your choice:':'Chaguo lako:',
'I have not used GitHub yet':'Bado sijatumia GitHub',
"Please use the form. It is private, and you don't need an account. Your choice is already in the message box: add your languages, your name and your email.":'Tafadhali tumia fomu. Ni ya faragha, na huhitaji akaunti. Chaguo lako tayari liko kwenye kisanduku cha ujumbe: ongeza lugha zako, jina lako na barua pepe yako. Maswali ni ya Kiingereza, lakini unaweza kujibu kwa Kiswahili.','Use the form':'Fungua fomu',
'I know how to use GitHub':'Ninajua kutumia GitHub',
'Create an issue to ask for this place. Your choice is already on its first line. Everyone can see an issue, so leave out your phone number, address and email.':'Fungua "issue" ili kuomba nafasi hii. Chaguo lako tayari liko kwenye mstari wa kwanza. Kila mtu anaweza kuiona, kwa hivyo usiandike nambari yako ya simu, anwani wala barua pepe. Maswali ni ya Kiingereza, lakini unaweza kujibu kwa Kiswahili.','Create an issue':'Fungua issue',
'Contribute to the project too: fork it':'Changia mradi pia: tengeneza nakala yako ("fork")',
'An issue is enough to ask for a place. To correct a text, check a language or improve a page, work in your own copy, called a fork:':'Issue inatosha kuomba nafasi. Ili kurekebisha maandishi, kukagua lugha au kuboresha ukurasa, fanya kazi katika nakala yako mwenyewe, inayoitwa "fork":',
'Fork the project':'Fanya fork ya mradi','. You get your own copy on GitHub.':'. Unapata nakala yako mwenyewe kwenye GitHub.',
'In your copy, open the file to change and click the pencil icon.':'Katika nakala yako, fungua faili ya kubadilisha na ubofye alama ya penseli.',
'Make your change, click':'Fanya badiliko lako, bofya','Commit changes':'Commit changes','and write a short message.':'na uandike ujumbe mfupi.',
Click:'Bofya',Contribute:'Contribute',', then':', kisha','Open pull request':'Open pull request','. Say what you changed and why, and add the number of your issue if you have one.':'. Eleza ulichobadilisha na kwa nini, na uongeze nambari ya issue yako ikiwa unayo.',
'I read it and reply. Once it is accepted, your change is on the site.':'Ninaisoma na kujibu. Ikikubaliwa, badiliko lako linaonekana kwenye tovuti.',
The:'Soma','contributing guide':'mwongozo wa wachangiaji','says which files to edit.':'(kwa Kiingereza) ili kujua faili za kuhariri.',
'A personal project by Linda Angulo Lopez. The views here are my own, not those of my employer.':'Mradi binafsi wa Linda Angulo Lopez. Maoni yaliyo hapa ni yangu, si ya mwajiri wangu.',
'Privacy note':'Taarifa ya faragha','Terms of use':'Masharti ya matumizi','· Contact me on':'· Wasiliana nami kupitia',LinkedIn:'LinkedIn','or through':'au','the contact form':'fomu ya mawasiliano','↑ Top':'↑ Juu'};
const ATTR={'Volunteer to co-lead a hub, lead a topic or lend a hand in mine rehabilitation, in 21 hubs across Africa and the Caribbean.':'Jitolee kuongoza kitovu pamoja nami, kuongoza mada au kusaidia katika ukarabati wa migodi, katika vitovu 21 kote Afrika na Karibi.',
Main:'Menyu kuu',Close:'Funga','Back to the top':'Rudi juu','Places planned for 2027':'Maeneo yaliyopangwa kwa 2027','The 21 hubs':'Vitovu 21'};
const SAY={open:(n,h)=>`Nafasi ${n} ziko wazi katika vitovu ${h}.`,opens:(y,n)=>`kitafunguliwa ${y} · nafasi ${n} ziko wazi`,leader:n=>`Kiongozi wa vitovu vyote ${n}. Nitafanya kazi nawe, kitovu chochote utakachochagua.`,
near:(y,h)=>`imepangwa kwa ${y}, pamoja na kitovu cha ${h}. Unaweza kujitolea sasa.`,places:y=>`Maeneo ya ${y}:`,checker:(l,y)=>`Mchangiaji wa lugha: ${l}. Kitovu hiki kitafunguliwa mwaka ${y}, na tunaweza kuanza kushirikiana sasa.`,
more:', na zaidi',avatar:'Avatar ya',place:'mahali: ',volunteer:'Jitolee',training:'Mafunzo ya bure ya kitovu hiki',notYet:' (bado si kwa Kiswahili)',languages:'. Lugha zangu: ',oneTopic:'Mahali hapa pana mada moja.',full:'Nafasi zote za kujitolea hapo zimejaa. Tafadhali chagua mahali pengine au mada nyingine.'};
export default {lang:'sw',path:'sw/open-positions/',read:'Soma ukurasa huu kwa Kiswahili',colon:':',
note:'Ukurasa huu ulitafsiriwa kwa AI na bado haujakaguliwa na mzungumzaji fasaha. Ikiwa kuna tofauti, <a href="../../graduates/open/" hreflang="en">ukurasa wa Kiingereza</a> ndio unaotumika.',
links:[['governance/','governance/'],['vocational-training/','vocational-training/'],['privacy.html','privacy.html'],['terms.html','terms.html'],['','']],
COUNTRY,TOWN,TOPIC,SPOKE,DUTY,ROLE,SHARE,LANGUAGE,TEXT,ATTR,SAY};
