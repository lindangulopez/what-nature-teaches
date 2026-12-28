// The French version of graduates/open/, made from the English page: fr/places-a-prendre/. The build stops if an English text has no French here.
// The requests keep the English names of the hubs, topics and tasks: the check on GitHub and the maintainer read those.
import {e} from '../../hubs/src/page.mjs';
const NB='\u00a0';
const COUNTRY={'South Africa':'Afrique du Sud',Ghana:'Ghana','Democratic Republic of the Congo':'République démocratique du Congo',Kenya:'Kenya',Botswana:'Botswana',Jamaica:'Jamaïque',Senegal:'Sénégal',Ethiopia:'Éthiopie',Madagascar:'Madagascar',Nigeria:'Nigeria',Zambia:'Zambie',Namibia:'Namibie',Zimbabwe:'Zimbabwe',Rwanda:'Rwanda','Côte d’Ivoire':'Côte d’Ivoire',Guinea:'Guinée',Morocco:'Maroc',Algeria:'Algérie',Egypt:'Égypte',Mozambique:'Mozambique',Angola:'Angola',
Barbados:'Barbade',Comoros:'Comores','French Guiana':'Guyane',Guyana:'Guyana',Liberia:'Libéria',Malawi:'Malawi','Sierra Leone':'Sierra Leone','Trinidad and Tobago':'Trinité-et-Tobago',Uganda:'Ouganda',
'KwaZulu-Natal':'KwaZulu-Natal',Limpopo:'Limpopo',Gauteng:'Gauteng',Mpumalanga:'Mpumalanga','North West':'Nord-Ouest'};
const TOWN={Johannesburg:'Johannesburg','Addis Ababa':'Addis-Abeba',Algiers:'Alger',Cairo:'Le Caire','Moyamba District':'District de Moyamba'};
const town=x=>TOWN[x]||x;
const spot=x=>{const [a,b]=x.split(', ');if(!COUNTRY[b])throw Error('No French for the place: '+x);return `${town(a)}, ${COUNTRY[b]}`};
const TOPIC={Trust:'Confiance',Land:'Terre',Water:'Eau',Knowledge:'Savoirs','Local wealth':'Richesse locale'};
const SPOKE={'Listen first':"D'abord écouter",'Pioneer grasses':'Herbes pionnières','Wetland filter':'Filtre de zone humide','Local knowledge':'Savoirs locaux','Local processing':'Transformer sur place'};
const DUTY={'Meet people and listen':'Rencontrer les habitants et les écouter','Run a village or neighbourhood meeting':'Animer une réunion de village ou de quartier','Write the consent note':'Rédiger la note de consentement','Meet fishers and shellfish gatherers':'Rencontrer les pêcheurs et les personnes qui ramassent des coquillages',
'Collect native seed':'Récolter des graines de plantes locales','Start a nursery':'Créer une pépinière','Plant and look after a site':'Planter et prendre soin d\'un site','Protect dunes and river banks':'Protéger les dunes et les berges',
'Walk and map a stream':'Longer un cours d\'eau et le cartographier','Test the water':'Tester l\'eau','Look after a wetland':'Prendre soin d\'une zone humide','Follow the water to the sea':'Suivre l\'eau jusqu\'à la mer',
'Record what elders agree to share':'Noter ce que les anciens acceptent de partager','Teach the lessons':'Donner les leçons','Take photos from the same point each season':'Prendre des photos du même endroit à chaque saison','Map mangroves and beaches':'Cartographier les mangroves et les plages',
'Help local firms read a tender':'Aider des entreprises locales à lire un appel d\'offres','Price a job':'Chiffrer un chantier','Start or support a cooperative':'Créer ou soutenir une coopérative','Find work linked to the coast':'Trouver du travail lié au littoral'};
const ROLE={Volunteer:'Bénévole','Spoke leader':'Responsable de relais','Co-leader':'Coresponsable de pôle','Language checker':'Relecture de la langue','Co-facilitator':'Co-animation'};
const SHARE={'places in this country':'lieux de ce pays','places in the Caribbean and elsewhere in Africa':'lieux des Caraïbes et d\'ailleurs en Afrique'};
const LANGUAGE={Arabic:'arabe',French:'français',Portuguese:'portugais',Swahili:'swahili',isiZulu:'isiZulu',Amharic:'amharique',English:'anglais'};
const TEXT={...TOPIC,...SPOKE,...DUTY,
'Open positions in the 21 hubs':'Places à prendre dans les 21 pôles',
'Restoring land after mining':'Restaurer les terres après la mine','Vocational training':'Formation professionnelle',Hubs:'Pôles',People:'Personnes',Governance:'Gouvernance',
'Could this be you?':'Et si c\'était vous ?',
'Volunteer to help people heal land after mining. Choose a place and a topic, then press the button.':'Devenez bénévole et aidez à soigner les terres après la mine. Choisissez un lieu et un thème, puis appuyez sur le bouton.',
'1. Where?':'1. Où ?','Choose a place':'Choisissez un lieu','2. Which topic?':'2. Quel thème ?','Choose a topic':'Choisissez un thème',
'Next, you choose how to send your request: a private form, or GitHub. Nothing is sent before that.':'Ensuite, vous choisissez comment envoyer votre demande : un formulaire privé ou GitHub. Rien n\'est envoyé avant.',
'Choose a place and volunteer':'Choisir un lieu et être bénévole',
"You don't need a certificate or a diploma. You need to be 18 or over, to know the place or its people, and to have a little time. You can live anywhere in the country or region.":'Aucun certificat ni diplôme n\'est demandé. Il faut avoir 18 ans ou plus, connaître le lieu ou ses habitants, et avoir un peu de temps. Vous pouvez habiter n\'importe où dans le pays ou la région.',
'Would you like to lead a topic, co-lead a hub or check a language?':'Vous aimeriez diriger un thème, co-diriger un pôle ou relire une langue ?','See all the roles, hub by hub':'Voir tous les rôles, pôle par pôle',
'How it works':'Comment ça marche',
'Choose a place and a topic above, or find your hub below and click a task, a blank profile or a button. A window opens with two ways to send your request: the private form, or GitHub. A task or a volunteer profile asks for the role of volunteer in that topic.':'Choisissez un lieu et un thème plus haut, ou trouvez votre pôle plus bas et cliquez sur une tâche, un profil vide ou un bouton. Une fenêtre s\'ouvre avec deux façons d\'envoyer votre demande : le formulaire privé ou GitHub. Une tâche ou un profil de bénévole correspond au rôle de bénévole dans ce thème.',
'Never used GitHub? Use the private form: your choice is already written in it. If you know GitHub, create an issue there. Everyone can see it, so leave out your phone number, address and email. To learn GitHub,':'Vous n\'avez jamais utilisé GitHub ? Prenez le formulaire privé : votre choix y est déjà écrit. Si vous connaissez GitHub, créez-y une « issue », c\'est-à-dire une demande publique. Tout le monde peut la voir : n\'y mettez ni téléphone, ni adresse, ni e-mail. Pour apprendre à utiliser GitHub,','follow this guide':'suivez ce guide',
'I read your request, we talk, and I designate the roles. Your name then takes the place of a blank profile, if you agree.':'Je lis votre demande, nous en parlons, et j\'attribue les rôles. Votre nom prend alors la place d\'un profil vide, si vous êtes d\'accord.',
'All the roles are voluntary for now, and nobody pays to join. The year shown is if I lead the hub; it can open earlier if someone else commits to leading it. You can volunteer today and help to prepare it. The':'Tous les rôles sont bénévoles pour l\'instant, et personne ne paie pour participer. L\'année indiquée vaut si je dirige le pôle ; il peut ouvrir plus tôt si une autre personne s\'engage à le diriger. Vous pouvez être bénévole dès aujourd\'hui et aider à le préparer. La','governance page':'page Gouvernance','explains who decides what.':'explique qui décide de quoi.',
'Choose your hub':'Choisissez votre pôle',
'Do you know one of the places planned for 2027? Choose it here, to volunteer there or to lead its topic:':'Vous connaissez un des lieux prévus pour 2027 ? Choisissez-le ici, pour y être bénévole ou pour diriger son thème :',
'For another place, open the hub nearest to you:':'Pour un autre lieu, ouvrez le pôle le plus proche de vous :',
'In Jamaica?':'En Jamaïque ?',
'Co-leaders':'Coresponsables','Co-leader':'Coresponsable',Leader:'Responsable',Volunteer:'Bénévole',volunteer:'être bénévole','lead this topic':'diriger ce thème','Lead this topic':'Diriger ce thème','all places are taken':'toutes les places sont prises','All places are taken.':'Toutes les places sont prises.',
'Lead the hub with me: plan its sessions and support its spoke leaders.':'Dirigez le pôle avec moi : prévoir ses séances et soutenir ses responsables de relais.',
'Lead the hub with me: plan its sessions and support its spoke leaders. The two co-leaders share the work: one for the places in this country, one for the places in the Caribbean and elsewhere in Africa.':'Dirigez le pôle avec moi : prévoir ses séances et soutenir ses responsables de relais. Les deux coresponsables se partagent le travail : une personne pour les lieux de ce pays, une autre pour ceux des Caraïbes et d\'ailleurs en Afrique.',
'Co-lead this hub':'Co-diriger ce pôle','Co-lead the places in this country':'Co-diriger les lieux de ce pays','Co-lead the places in the Caribbean and elsewhere in Africa':'Co-diriger les lieux des Caraïbes et d\'ailleurs en Afrique',
'Other tasks for the whole hub:':'Autres tâches pour tout le pôle :','check a language':'relire une langue','run sessions':'animer des séances',
'How would you like to ask?':'Comment envoyer votre demande ?','Your choice:':'Votre choix :',
'I have not used GitHub yet':'Je n\'ai jamais utilisé GitHub',
"Please use the form. It is private, and you don't need an account. Your choice is already in the message box: add your languages, your name and your email.":'Prenez le formulaire. Il est privé et ne demande pas de compte. Votre choix est déjà dans la zone de message : ajoutez vos langues, votre nom et votre e-mail. Les questions sont en anglais, mais vous pouvez répondre en français.','Use the form':'Ouvrir le formulaire',
'I know how to use GitHub':'Je sais utiliser GitHub',
'Create an issue to ask for this place. Your choice is already on its first line. Everyone can see an issue, so leave out your phone number, address and email.':'Créez une « issue » pour demander cette place. Votre choix est déjà sur la première ligne. Tout le monde peut la voir : n\'y mettez ni téléphone, ni adresse, ni e-mail. Les questions sont en anglais, mais vous pouvez répondre en français.','Create an issue':'Créer une issue',
'Contribute to the project too: fork it':'Contribuer aussi au projet : en faire une copie (« fork »)',
'An issue is enough to ask for a place. To correct a text, check a language or improve a page, work in your own copy, called a fork:':'Une issue suffit pour demander une place. Pour corriger un texte, relire une langue ou améliorer une page, travaillez dans votre propre copie, appelée « fork » :',
'Fork the project':'Copiez le projet','. You get your own copy on GitHub.':' avec « Fork ». Vous obtenez votre propre copie sur GitHub.',
'In your copy, open the file to change and click the pencil icon.':'Dans votre copie, ouvrez le fichier à modifier et cliquez sur le crayon.',
'Make your change, click':'Faites votre modification, cliquez sur','Commit changes':'Commit changes','and write a short message.':'et écrivez un court message.',
Click:'Cliquez sur',Contribute:'Contribute',', then':', puis sur','Open pull request':'Open pull request','. Say what you changed and why, and add the number of your issue if you have one.':'. Dites ce que vous avez changé et pourquoi, et ajoutez le numéro de votre issue si vous en avez une.',
'I read it and reply. Once it is accepted, your change is on the site.':'Je la lis et je réponds. Une fois acceptée, votre modification est sur le site.',
'The':'Le','contributing guide':'guide de contribution','says which files to edit.':'(en anglais) indique les fichiers à modifier.',
'A personal project by Linda Angulo Lopez. The views here are my own, not those of my employer.':'Un projet personnel de Linda Angulo Lopez. Les opinions exprimées ici sont les miennes, pas celles de mon employeur.',
'Privacy note':'Note de confidentialité','Terms of use':'Conditions d\'utilisation','· Contact me on':'· Me contacter sur',LinkedIn:'LinkedIn','or through':'ou via','the contact form':'le formulaire de contact','↑ Top':'↑ Haut'};
const ATTR={'Volunteer to co-lead a hub, lead a topic or lend a hand in mine rehabilitation, in 21 hubs across Africa and the Caribbean.':'Proposez-vous comme bénévole pour co-diriger un pôle, diriger un thème ou donner un coup de main à la réhabilitation des mines, dans 21 pôles en Afrique et dans les Caraïbes.',
Main:'Menu principal',Close:'Fermer','Back to the top':'Retour en haut','Places planned for 2027':'Lieux prévus pour 2027','The 21 hubs':'Les 21 pôles'};
const lower=s=>s[0].toLowerCase()+s.slice(1);
const spaced=s=>s.replace(/ ([?!:;»])/g,NB+'$1').replace(/« /g,'«'+NB);
export function french(html,{hubs,people}){
  const names=new Set(people.map(p=>p.name)),hub=Object.fromEntries(hubs.map(h=>[h.name.en,spot(h.name.en)]));
  const spots=new Set(hubs.flatMap(h=>h.abroad?[...h.places.en,...h.abroad.en]:[])),towns=new Set([...spots].map(x=>x.split(',')[0]));
  const lost=new Set();
  const RULES=[
    [/^([\d,]+) places are open in (\d+) hubs\.$/,(_,a,b)=>`${a.replace(/,/g,NB)} places sont à prendre dans ${b} pôles.`],
    [/^opens in (\d+) · (\d+) places open$/,(_,y,n)=>`ouvre en ${y} · ${n} places à prendre`],
    [/^Leader, all (\d+) hubs\. I will be working with you, whichever hub you choose\.$/,(_,n)=>`Responsable des ${n} pôles. Je travaillerai avec vous, quel que soit le pôle choisi.`],
    [/^is planned for (\d+), with the (.+) hub\. You can volunteer now\.$/,(_,y,h)=>`est prévu pour ${y}, avec le pôle de ${town(h)}. Vous pouvez déjà être bénévole.`],
    [/^Places in (\d+):$/,(_,y)=>`Lieux en ${y} :`],
    [/^(?:Language contributor|Language checker): (\w+)\. This hub opens in (\d+), and we can start to collaborate now\.$/,(m,l,y)=>LANGUAGE[l]?`Relecture de la langue : ${LANGUAGE[l]}. Ce pôle ouvre en ${y}, et nous pouvons commencer à collaborer dès maintenant.`:null],
    [/^(.+): (.+), and more$/,(_,t,d)=>{const k=Object.keys(DUTY).find(x=>x.toLowerCase()===d);return TOPIC[t]&&k?`${TOPIC[t]} : ${lower(DUTY[k])}, et plus encore`:null}],
    [/^(.+) \((\d{4})\)$/,(_,h,y)=>hub[h]&&`${hub[h]} (${y})`],
    [/^(.+): (.+)$/,(_,c,t)=>COUNTRY[c]&&towns.has(t)?`${COUNTRY[c]} : ${town(t)}`:null],
    [/^Avatar of (.+)$/,(_,n)=>`Avatar de ${n}`],
    [/^(volunteer|lead this topic): (.+)$/,(_,a,x)=>spots.has(x)?`${TEXT[a]} : ${spot(x)}`:null]];
  const say=(t,extra={})=>{
    if(!/\p{L}/u.test(t))return t;if(t[0]==='§')return t.slice(1);
    let r=extra[t]??TEXT[t]??hub[t]??(spots.has(t)?spot(t):towns.has(t)?town(t):COUNTRY[t]??(names.has(t)?t:null));
    for(const [re,f] of RULES){if(r!=null)break;const m=t.match(re);if(m)r=f(...m)||null}
    if(r==null){lost.add(t);return t}
    return spaced(r)};
  const chosen=p=>{const m=p.match(/^([^:]+): (?:([a-z ]+) \(([^)]+)\), )?(.*)$/),h=Object.keys(hub).find(n=>m[4].startsWith(n)),rest=m[4].slice(h.length).replace(/^, /,'');
    const r=!rest?'':rest.startsWith('in ')?'lieu : '+spot(rest.slice(3)):DUTY[rest]?lower(DUTY[rest]):SHARE[rest];if(!ROLE[m[1]]||r===undefined)throw Error('No French for the request: '+p);
    return spaced(`${ROLE[m[1]]} : ${m[2]?`${lower(TOPIC[m[2][0].toUpperCase()+m[2].slice(1)])} (${SPOKE[m[3]]}), `:''}${hub[h]}${r?', '+r:''}`)};
  const i=html.indexOf('<script>\n');let body=html.slice(0,i),script=html.slice(i);
  const swap=(s,a,b)=>{if(s.split(a).length!==2)throw Error('Once expected: '+a);return s.replace(a,()=>b)};
  body=swap(body,/ \(<a [^>]*lang="fr">en français<\/a>\)/,'');
  body=body.replace(/ *<p class="small" lang="fr">.*<\/p>\n/,'');
  body=swap(body,'<p lang="fr"><a href="../../fr/places-a-prendre/" hreflang="fr">Lire cette page en français</a></p>','<p lang="en"><a href="../../graduates/open/" hreflang="en">§Read this page in English</a></p>');
  body=body.replace(/>Volunteer<\/(a|button)>/g,'>§Être bénévole</$1>');
  for(const h of hubs)body=body.replace(`<a href="../../hubs/${h.slug}/">Free training for this hub</a>`,`<a href="../../hubs/${h.slug}/">§Formation gratuite de ce pôle</a>${h.langs.includes('fr')?'':'§ (pas encore en français)'}`);
  body=body.replace(/href="\.\.\/(?!\.\.)/g,'href="../../graduates/').replace('<html lang="en">','<html lang="fr">').replace('<footer dir="ltr" lang="en">','<footer>').replace(/(rel="canonical" href="[^"]*)graduates\/open\//,'$1fr/places-a-prendre/');
  for(const [a,b] of [['news/#volunteer-with-github','actualites/#benevole-avec-github'],['governance/','gouvernance/'],['vocational-training/','formation-professionnelle/'],['privacy.html','confidentialite.html'],['terms.html','conditions.html'],['','']])body=body.replaceAll(`href="../../${a}"`,`href="../${b}"`);
  body=body.replace(/href="([^"]*\/issues\/new\?[^"]*place=[^"]*)"/g,(m,u)=>`${m} data-say="§${e(chosen(new URL(u.replace(/&amp;/g,'&')).searchParams.get('place')))}"`);
  body=body.replace(/ (aria-label|content|label|alt|data-say)="([^"]*)"/g,(m,k,v)=>v.startsWith('width=')?m:` ${k}="${say(v,ATTR)}"`);
  body=body.replace(/>([^<>]+)</g,(m,t)=>{const a=t.match(/^\s*/)[0],b=t.trim()?t.match(/\s*$/)[0]:'';const x=t.trim();return `>${a}${x?say(x):''}${b}<`});
  if(lost.size)throw Error('No French in graduates/src/open-fr.mjs for:\n'+[...lost].join('\n'));
  // the lists of countries, in the French order
  const order=a=>a.sort((x,y)=>x.replace(/<[^>]*>/g,'').trim().localeCompare(y.replace(/<[^>]*>/g,'').trim(),'fr'));
  body=body.replace(/(<ul class="by-country">\n)([\s\S]*?)(\n *<\/ul>)/,(_,a,b,c)=>a+order(b.split('\n')).join('\n')+c).replace(/(<optgroup label="Lieux[^>]*>\n)([\s\S]*?)(\n *<\/optgroup>)/,(_,a,b,c)=>a+order(b.split('\n')).join('\n')+c);
  script=swap(script,"'. My languages: '","'. Mes langues : '");script=swap(script,"'This place has one topic.'","'Ce lieu a un seul thème.'");script=swap(script,"'All the volunteer places are taken there. Please choose another.'","'Toutes les places de bénévoles y sont prises. Choisissez un autre lieu ou un autre thème.'");
  return body+script}
