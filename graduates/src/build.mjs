// Builds graduates/index.html and one page per profile: node graduates/src/build.mjs
// Profiles are in graduates.json, certificates in ../certificates/<number>.png. See ../README.md.
import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import '../avatar.js';
import {hubs} from '../../hubs/src/hubs.mjs';
import {e,page} from '../../hubs/src/page.mjs';
import {translate} from './open-text.mjs';
import fr from './open-fr.mjs';
import es from './open-es.mjs';
import pt from './open-pt.mjs';
import sw from './open-sw.mjs';
import zu from './open-zu.mjs';
import ar from './open-ar.mjs';
import am from './open-am.mjs';
const SRC=dirname(fileURLToPath(import.meta.url)),OUT=process.env.OUT||dirname(SRC);
const people=JSON.parse(readFileSync(process.env.DATA||join(SRC,'graduates.json'),'utf8'));
// Same calculation as hubs/fingerprint.js. certName: the name on the certificate, if the profile shows another one.
const clean=s=>String(s).normalize('NFC').trim().replace(/\s+/g,' ');
const print=p=>createHash('sha256').update(['What Nature Teaches',p.number,clean(p.certName||p.name),p.grade+'%'].join('\n')).digest('hex').slice(0,16).replace(/(.{4})(?=.)/g,'$1 ');
// Roles: Linda designates them. A person can have several, in one hub or many ("all"), and no certificate or many.
const ROLES={
leader:['Leader','Opens the hubs, prepares the training, designates the roles, and answers for the site and the money.'],
'co-leader':['Co-leader','Leads a hub with the Leader: plans its sessions and supports its spoke leaders. Up to two per hub.'],
'spoke-leader':['Spoke leader','Looks after one spoke of a hub: welcomes its contributors and shares out the work. Up to three per spoke of each hub.'],
contributor:['Volunteer contributor','Brings a skill, a story or some time to one spoke or several. Up to ten per spoke of each hub.'],
language:['Language checker','Speaks a language of the hub fluently, and checks its lessons, test and game.'],
facilitator:['Co-facilitator','Runs the sessions in a hub, on site or online.'],
member:['Member','Belongs to a hub, takes part and meets the others.']};
const SPOKES=['Listen first','Pioneer grasses','Wetland filter','Local knowledge','Local processing'];
const spots=(h,n)=>[h.places,h.abroad,h.region,...(h.sets||[]),h.twins].filter(Boolean).map(s=>s.en[n]).filter(Boolean);// the places of a hub for one topic
const held={},MAX={'co-leader':2,'spoke-leader':3,contributor:10};// the limits: per hub for co-leaders, per spoke of each hub for the others
// A profile from GitHub is built only if Linda has put the label "approved" on its request.
const approved=n=>{try{return JSON.parse(execFileSync('gh',['issue','view',String(n),'--repo','lindangulopez/what-nature-teaches','--json','labels'],{encoding:'utf8',stdio:['ignore','pipe','ignore']})).labels.some(l=>l.name==='approved')}catch{return false}};
const seen=new Set();
for(const p of people){
  const bad=[];p.certificates??=[];p.roles??=[];
  if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug||'')||['src','certificates','avatar','open'].includes(p.slug))bad.push('slug');
  if(seen.has(p.slug))bad.push('slug used twice');seen.add(p.slug);
  if(!p.name)bad.push('name');
  if(!(p.request==='owner'||p.request==='form'||p.request==='contribution'||Number.isInteger(p.request)))bad.push('request: the issue number, "form" or "contribution"');
  else if(Number.isInteger(p.request)&&!approved(p.request))bad.push(`request #${p.request} is not approved`);
  if(!p.roles.length&&!p.certificates.length)bad.push('needs a role or a certificate');
  if(p.avatar&&!WNTAvatar.parse(p.avatar))bad.push('avatar code');
  if(p.link&&!/^https:\/\//.test(p.link))bad.push('link must start with https://');
  for(const r of p.roles){
    if(!ROLES[r.role])bad.push(`role ${r.role}`);
    if(['spoke-leader','contributor'].includes(r.role)&&!SPOKES.includes(r.spoke))bad.push(`spoke of ${r.role}`);
    if(MAX[r.role]&&Array.isArray(r.hubs))for(const h of r.hubs){const k=[r.role,h,r.spoke].filter(Boolean).join(', ');(held[k]??=[]).push(p);if(held[k].length>MAX[r.role])bad.push(`${k}: already ${held[k].slice(0,-1).map(x=>x.name).join(', ')}`)}
    if(r.hubs!=='all'&&!(r.hubs?.length&&r.hubs.every(s=>hubs.some(h=>h.slug===s))))bad.push(`hubs of ${r.role}`);
    if(r.hubs==='all'&&MAX[r.role])bad.push(`name the hubs of ${r.role}`);
    if(r.place){const h=r.hubs.length===1&&hubs.find(x=>x.slug===r.hubs[0]),n=SPOKES.indexOf(r.spoke);if(!h||!spots(h,n).includes(r.place))bad.push(`place ${r.place}: not a place of this hub and topic`)}
  }
  for(const c of p.certificates){
    if(!/^WNT-\d{8}-[A-Z]{3}-[A-Z2-9]{8}$/.test(c.number||''))bad.push('number');
    if(seen.has(c.number))bad.push('number used twice');seen.add(c.number);
    if(!hubs.some(h=>h.slug===c.hub))bad.push('hub of the certificate');
    if(!(c.grade>=80&&c.grade<=100))bad.push('grade');
    if(!/^\d{4}-\d{2}-\d{2}$/.test(c.date||''))bad.push('date');
    c.name=c.certName||p.name;
    if(c.fingerprint&&c.fingerprint.replace(/\s/g,'').toLowerCase()!==print(c).replace(/ /g,''))bad.push(`fingerprint, expected ${print(c)}`);
  }
  if(bad.length)throw new Error(`${p.slug||p.name}: ${bad.join(', ')}`);
  p.hubs=hubs.filter(h=>p.roles.some(r=>r.hubs==='all'||r.hubs.includes(h.slug))||p.certificates.some(c=>c.hub===h.slug));
}
// The git commit that added the certificate: the public record. Commit the certificate first, then build.
const commit=n=>{try{return execFileSync('git',['log','--diff-filter=A','--format=%H','-1','--',`certificates/${n}.png`],{cwd:dirname(SRC),encoding:'utf8'}).trim()}catch{return ''}};
const option=h=>h.name.en.replace(/, (.*)/,' ($1)');// as in the lists of .github/ISSUE_TEMPLATE/graduate.yml
const hubName=s=>hubs.find(h=>h.slug===s).name.en;
const where=a=>a==='all'||a.length===hubs.length?`all ${hubs.length} hubs`:a.map(hubName).join('; ');
const title=r=>r.title||ROLES[r.role][0];
const role=r=>`${title(r)}${r.language?`: ${r.language}`:''}${r.spoke?`: ${topic(r.spoke)}`:''}, ${where(r.hubs)}${r.place?`, in ${r.place}`:''}`;
const TOPIC={'Listen first':'trust','Pioneer grasses':'land','Wetland filter':'water','Local knowledge':'knowledge','Local processing':'local wealth'};
const topic=s=>`${TOPIC[s]} (${s})`;
// the lines of a profile, one per role: what the person does, the topic of the spoke, the hubs
const DOES={leader:'Leads','co-leader':'Co-leads the hub','spoke-leader':'Leads the spoke',contributor:'Volunteers in the spoke',language:'Checks the language in',facilitator:'Runs sessions in',member:'Member of'};
const line=r=>`<strong>${e(r.does||DOES[r.role])}:</strong> ${r.spoke?`${e(topic(r.spoke))} · `:''}${r.hubs==='all'?where('all'):r.hubs.map(s=>`<a href="../../hubs/${s}/">${e(hubName(s))}</a>`).join(' · ')}${r.place?` · in ${e(r.place)}`:''}`;
const day=d=>new Date(d+'T12:00:00Z').toLocaleDateString('en-GB',{dateStyle:'long'});
const REPO='https://github.com/lindangulopez/what-nature-teaches';
const cap=s=>s[0].toUpperCase()+s.slice(1);
const taken=role=>Object.entries(held).filter(([k])=>k.startsWith(role)).reduce((n,[,a])=>n+a.length,0);
const list=a=>(a||[]).join(', ');
const face=p=>p.avatar?`<div class="avatar">${WNTAvatar.draw(p.avatar,`Avatar of ${p.name}`)}</div>`:'';
const card=p=>`      <li class="graduate" data-numbers="${p.certificates.map(c=>c.number).join(' ')}" data-hubs="${p.hubs.map(h=>h.slug).join(' ')}" data-roles="${p.roles.map(r=>r.role).join(' ')}">
        ${face(p)}<h3><a href="${p.slug}/">${e(p.name)}</a></h3>
${p.roles.map(r=>`        <p><strong>${e(role(r))}</strong></p>\n`).join('')}${p.certificates.map(c=>`        <p>Certificate: ${e(hubName(c.hub))}, ${c.grade}%</p>\n`).join('')}${p.skills?.length?`        <p>Can do: ${e(list(p.skills))}</p>\n`:''}${p.languages?.length?`        <p>Speaks: ${e(list(p.languages))}</p>\n`:''}${p.looking?`        <p>Looking for: ${e(p.looking)}</p>\n`:''}      </li>`;
const used=hubs.filter(h=>people.some(p=>p.hubs.includes(h)));
writeFileSync(join(OUT,'index.html'),page({path:'graduates/',up:'../',lang:'en',title:'People and graduates of the 21 hubs',
desc:'Public profiles of the people of the 21 hubs in Africa and the Caribbean: their roles, their certificates and who they want to work with.',
main:`<section class="hero">
      <h1>People and graduates</h1>
      <p class="lead">The people of the 21 hubs who chose to make their profile public, to find each other and work together. You can belong to several hubs, with no certificate, one or many.</p>
      <p class="cta"><a class="button" href="#publish">Publish my profile</a> <a class="button ghost" href="#roles">Ask for a role</a> <a class="button ghost" href="open/">See the open positions</a> <a class="button ghost" href="avatar/">Make my avatar</a> <a class="button ghost" href="../hubs/">Take the training</a></p>
      <div id="lookup" class="tr-note" role="status" hidden></div>
    </section>
    <section id="profiles">
      <h2>Profiles</h2>
${people.length?`      <form class="posts-panel posts-search" id="filter"><label>Search a name, a skill or a language <input type="search" name="q"></label>
        <label>Hub <select name="hub"><option value="">All hubs</option>${used.map(h=>`<option value="${h.slug}">${e(h.name.en)}</option>`).join('')}</select></label>
        <label>Role <select name="role"><option value="">All roles</option>${Object.entries(ROLES).filter(([k])=>people.some(p=>p.roles.some(r=>r.role===k))).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select></label></form>
      <p id="none" hidden>No profile matches.</p>
      <ul class="hub-list">
${[...people].sort((a,b)=>a.name.localeCompare(b.name,'en')).map(card).join('\n')}
      </ul>`:`      <p>No profiles yet. <a href="#publish">Be the first</a>.</p>`}
      <p class="small">Profiles are published at the person's request, or to thank someone for a contribution. The test is taken online, without supervision.</p>
    </section>
    <section id="roles">
      <h2>Roles</h2>
      <ul>
${Object.values(ROLES).map(([n,d])=>`        <li><strong>${n}:</strong> ${d}</li>`).join('\n')}
      </ul>
      <p>Spokes reach out from each hub to other places. Each one has one of five topics: ${SPOKES.map(topic).join(', ')}.</p>
      <p><strong>Still open:</strong> ${hubs.length*2-taken('co-leader')} of ${hubs.length*2} co-leaders, ${hubs.length*15-taken('spoke-leader')} of ${hubs.length*15} spoke leaders and ${(hubs.length*50-taken('contributor')).toLocaleString('en-GB')} of ${(hubs.length*50).toLocaleString('en-GB')} volunteers. <a href="open/">See each open position</a>. The <a href="../governance/">governance page</a> explains who decides what.</p>
      <p>You can ask for any role except Leader, for one hub or several. I read each request and designate the roles myself, after we have talked. A role can change or end at any time, if you or I ask.</p>
      <p>For now, the roles are voluntary. When <a href="../support/">sponsorship</a> comes in, co-facilitators will be paid a fair fee per session.</p>
      <p><a class="button" href="${REPO}/issues/new?template=graduate.yml">Ask for a role on GitHub</a> <a class="button ghost" href="https://arcg.is/ej8ba1">No GitHub? Use the form</a></p>
      <p class="small">In the form, write "role" in the message box, then the role, the hubs, the spokes and your languages.</p>
    </section>
    <section id="publish">
      <h2>Publish your profile</h2>
      <ol>
        <li>Choose your <a href="../hubs/">hubs</a>, one or several. If you passed a test, save each certificate.</li>
        <li>If you like, <a href="avatar/">make an avatar</a> of yourself. It is a drawing, not a photo.</li>
        <li>Send your profile: your hubs, the role you would like, your certificates and avatar code if you have any, what you can do, the languages you speak and the people you would like to work with.</li>
        <li>An automatic check looks for bots, personal details and altered certificates. Then I read your request myself. Nothing is published before I approve it, and if you edit your request after that, I read it again.</li>
      </ol>
      <p><a class="button" id="issue" data-hubs="${e(JSON.stringify(Object.fromEntries(hubs.map(h=>[h.code||h.slug.slice(0,3).toUpperCase(),option(h)]))))}" href="${REPO}/issues/new?template=graduate.yml">Send my profile on GitHub</a> <a class="button ghost" href="https://arcg.is/ej8ba1">No GitHub? Use the form</a></p>
      <p>On GitHub, everyone can see your request as soon as you send it. The form is private: write "profile", your hubs and your text in the message box, with your certificate numbers if you have any. I will ask you for the certificates.</p>
      <ul>
        <li><strong>What everyone can see:</strong> your name, avatar, hubs, roles, certificates with their grades, and the words you send. Search engines can find them too.</li>
        <li><strong>What to leave out:</strong> phone number, home address, email address, date of birth and identity documents. Give one public link instead, such as LinkedIn.</li>
        <li><strong>Who can publish:</strong> adults, aged 18 or over, for themselves only.</li>
        <li><strong>To change or remove a profile:</strong> tell me on GitHub or through the form, and I will take it off this site. Older copies can remain in the public history of the project on GitHub, unless you ask me to delete them there too.</li>
      </ul>
    </section>
    <section id="verify">
      <h2>Check a certificate</h2>
      <p>Each certificate carries a fingerprint, calculated from its number, name and grade, the way git names a commit. Changing one letter changes the fingerprint and the pattern behind the text.</p>
      <form class="posts-panel posts-search" id="check">
        <label>Certificate number <input type="text" name="number" required autocomplete="off"></label>
        <label>Name on the certificate <input type="text" name="person" required autocomplete="off"></label>
        <label>Grade <input type="text" name="grade" required autocomplete="off" placeholder="80%"></label>
        <label>Fingerprint <input type="text" name="print" required autocomplete="off"></label>
        <button class="button" type="submit">Check</button>
      </form>
      <p id="checked" class="tr-note" role="status" hidden></p>
      <p class="small">What you type stays on your device. The strongest proof is a certificate published in this folder: I add each one myself, and its page shows the hash of the git commit that recorded it. I record no IP address.</p>
    </section>
    <section id="cooperate">
      <h2>Work together</h2>
      <p>Open a profile and use its public link to write to the person, or propose a project in the <a href="${REPO}/discussions">discussions</a>. The <a href="${REPO}/blob/main/CODE_OF_CONDUCT.md">Code of Conduct</a> applies to everyone. Never pay anyone to get work or a certificate: both the training and the certificate are free.</p>
    </section>
    <section id="francais" lang="fr">
      <h2>En français</h2>
      <p>Cette page présente les personnes des 21 pôles qui ont choisi de rendre leur profil public, pour se trouver et travailler ensemble. On peut appartenir à plusieurs pôles, avec ou sans certificat. Vous pouvez demander un rôle : coresponsable de pôle, responsable de relais, contribution à un relais, relecture d'une langue, co-animation ou membre. C'est moi qui attribue les rôles : voir la <a href="../fr/gouvernance/">page Gouvernance</a>. Envoyez votre profil ou votre demande sur GitHub (visible par tous dès l'envoi) ou par le formulaire (privé). Je lis chaque profil avant de le publier. N'indiquez ni téléphone, ni adresse, ni e-mail : donnez plutôt un lien public. Il faut avoir 18 ans ou plus. Vous pouvez demander à tout moment la modification ou le retrait de votre profil.</p>
    </section>`,script:'<script src="../hubs/fingerprint.js"></script>\n<script src="graduates.js"></script>\n'}));
for(const p of people){
  const dir=join(OUT,p.slug);mkdirSync(dir,{recursive:true});
  const top=[...new Set(p.roles.map(title))].join(', ')||'Graduate';
  writeFileSync(join(dir,'index.html'),page({path:`graduates/${p.slug}/`,up:'../../',lang:'en',title:`${p.name}, ${top}`,desc:`Profile of ${p.name}: ${top}, ${where(p.hubs.map(h=>h.slug))}.`,
main:`<section class="hero">
      ${face(p)}<h1>${e(p.name)}</h1>
${p.roles.map(r=>`      <p class="question">${e(role(r))}</p>\n`).join('')}${p.about?`      <p class="lead">${e(p.about)}</p>\n`:''}${p.quote?`      <blockquote>\n        <p>${e(p.quote.text)}</p>\n        <p class="small">${e(p.name)}, ${e(p.quote.source)}</p>\n      </blockquote>\n`:''}${p.link?`      <p class="cta"><a class="button" rel="nofollow ugc noopener" href="${e(p.link)}">Get in touch</a></p>\n`:''}    </section>
    <section>
      <ul>
${p.roles.filter(r=>!r.language).map(r=>`        <li>${line(r)}</li>\n`).join('')}${p.skills?.length?`        <li><strong>Can do:</strong> ${e(list(p.skills))}</li>\n`:''}${p.languages?.length?`        <li><strong>Speaks:</strong> ${e(list(p.languages))}</li>\n`:''}${p.looking?`        <li><strong>Looking for:</strong> ${e(p.looking)}</li>\n`:''}${(p.work||[]).map(w=>`        <li><strong>${e(w.label)}:</strong> <a href="${e(w.link)}">${e(w.text)}</a></li>\n`).join('')}        <li><strong>Hubs:</strong> ${p.hubs.map(h=>`<a href="../../hubs/${h.slug}/">${e(h.name.en)}</a>`).join(' · ')}</li>
      </ul>
    </section>
${p.roles.some(r=>r.role==='leader')?`    <section>
      <h2>Work with me</h2>
      <ul>
        <li><strong>Co-lead a hub:</strong> choose one of the ${hubs.length} hubs.</li>
        <li><strong>Lead a spoke:</strong> choose a topic and a hub.</li>
        <li><strong>Volunteer in a spoke:</strong> choose one topic or several, in one hub or many.</li>
      </ul>
      <p>The topics are ${SPOKES.map(topic).join(', ')}.</p>
      <p class="cta"><a class="button" href="../#roles">Ask for a role</a></p>
    </section>
`:''}${p.certificates.length?`    <section>
      <h2>Certificates</h2>
${p.certificates.map(c=>`      <h3>${e(hubName(c.hub))}</h3>
      <ul>
        <li><strong>Knowledge test in mine rehabilitation:</strong> ${c.grade}%, ${day(c.date)}</li>
        <li><strong>Certificate number:</strong> ${c.number}</li>${c.fingerprint?`
        <li><strong>Fingerprint:</strong> ${print(c)}</li>`:''}${(k=>k?`
        <li><strong>Recorded in commit:</strong> <a href="${REPO}/commit/${k}"><code>${k.slice(0,10)}</code></a></li>`:'')(commit(c.number))}
      </ul>
${existsSync(join(OUT,'certificates',c.number+'.png'))?`      <p><a href="../certificates/${c.number}.png"><img src="../certificates/${c.number}.png" alt="Certificate of ${e(c.name)}" style="width:100%;height:auto"></a></p>\n`:''}`).join('')}      <p class="small">The test is taken online, without supervision.</p>
    </section>
`:''}    <p class="small">${p.request==='contribution'?'With thanks for this contribution to What Nature Teaches.':"Published at the person's request."} <a href="../">Everyone</a>.</p>`}));
}
// graduates/open/: one blank profile for each free place, filled with the person once the request is approved
const SHAPE='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="blank" viewBox="0 0 200 200"><rect width="200" height="200" fill="#e4dfd0"/><circle cx="100" cy="84" r="36" fill="#b9b29d"/><path d="M28 200C28 156 62 138 100 138S172 156 172 200Z" fill="#b9b29d"/></symbol></svg>',BLANK='<svg viewBox="0 0 200 200" aria-hidden="true"><use href="#blank"/></svg>';
// The tasks of each topic. A click on a task asks for the role of volunteer, with the task in the request. The last one is for the coast.
const DUTY={'Listen first':['Meet people and listen','Run a village or neighbourhood meeting','Write the consent note','Meet fishers and shellfish gatherers'],'Pioneer grasses':['Collect native seed','Start a nursery','Plant and look after a site','Protect dunes and river banks'],'Wetland filter':['Walk and map a stream','Test the water','Look after a wetland','Follow the water to the sea'],'Local knowledge':['Record what elders agree to share','Teach the lessons','Take photos from the same point each season','Map mangroves and beaches'],'Local processing':['Help local firms read a tender','Price a job','Start or support a cooperative','Find work linked to the coast']};
const COAST=new Set(['lusaka','accra','johannesburg','kinshasa','nairobi','kingston','dakar','antananarivo','abuja','windhoek','abidjan','conakry','rabat','algiers','cairo','maputo','luanda']);// hubs whose country has a coast, and Lusaka, which has places by the ocean
const places=(r,h,s)=>{const a=held[[r,h.slug,s].filter(Boolean).join(', ')]||[];return [...a,...Array(MAX[r]-a.length).fill(null)]};
// GitHub fills in text lines from a link, but not lists: the line "place" carries the choice
const ask=(title,s,h,task)=>{const place=`${title}: ${s?`${topic(s)}, `:''}${h.name.en}${task?`, ${task}`:''}`;return `${REPO}/issues/new?`+new URLSearchParams({template:'graduate.yml',title:place,place})};
const slot=(p,name)=>p?`<li class="slot"><span class="avatar">${p.avatar?WNTAvatar.draw(p.avatar):BLANK}</span><a href="../${p.slug}/">${e(p.name)}</a></li>`:`<li class="slot free"><span class="avatar">${BLANK}</span>${name}</li>`;
const row=(r,h,s,name)=>`<ul class="slots ${r}" data-role="${r}">${places(r,h,s).map(p=>slot(p,name)).join('')}</ul>`;
const free=(r,h,s)=>places(r,h,s).filter(p=>!p).length;
const btn=(r,h,s,title,label,task)=>free(r,h,s)?`<a class="button" data-role="${r}" href="${e(ask(title,s,h,task))}">${label}</a>`:'<span class="small">All places are taken.</span>';
// the places of a hub: each one can be chosen, and the hub of the same country points to it
const anchor=x=>'place-'+x.split(',')[0].normalize('NFD').toLowerCase().replace(/\p{M}/gu,'').replace(/[^a-z]+/g,'-');
const inPlace=(h,s,x)=>[['contributor','Volunteer','volunteer'],['spoke-leader','Spoke leader','lead this topic']].filter(([k])=>free(k,h,s)).map(([k,t,label])=>`<a data-role="${k}" href="${e(ask(t,s,h,'in '+x))}" aria-label="${label}: ${e(x)}">${label}</a>`).join(' · ')||'all places are taken';
const near=h=>hubs.flatMap(o=>o===h?[]:[o.abroad,...(o.region?[]:o.sets||[])].flatMap(s=>s?.en||[]).filter(x=>x.split(', ').pop()===h.name.en.split(', ').pop()).map(x=>`        <p>In ${e(x.split(', ').pop())}? <a href="#${anchor(x)}">${e(x.split(',')[0])}</a> is planned for ${o.year}, with the ${e(o.name.en.split(',')[0])} hub. You can volunteer now.</p>\n`)).join('');
// the same places by country, for people whose country has no hub
const land=x=>x.split(', ').pop();
const planned=y=>Object.entries(hubs.filter(h=>h.year===y).flatMap(h=>[...(h.places?.en||[]).map(x=>[land(h.name.en),x]),...[h.abroad,h.region,...(h.sets||[]),h.twins].flatMap(s=>s?.en||[]).filter(Boolean).map(x=>[land(x),x])]).reduce((o,[c,x])=>((o[c]??=[]).push(x),o),{})).sort(([a],[b])=>a.localeCompare(b));
const YEARS=[...new Set(hubs.filter(h=>spots(h,0).length).map(h=>h.year))];
const count=h=>free('co-leader',h)+SPOKES.reduce((n,s)=>n+free('spoke-leader',h,s)+free('contributor',h,s),0);
mkdirSync(join(OUT,'open'),{recursive:true});
const SHEET={en:'Fact sheet (PDF)',fr:'Fiche d’information (PDF, en anglais)',es:'Ficha informativa (PDF, en inglés)',pt:'Ficha informativa (PDF, em inglês)',sw:'Karatasi ya taarifa (PDF, kwa Kiingereza)',zu:'Ikhasi lamaqiniso (PDF, ngesiNgisi)',ar:'صحيفة حقائق (PDF، بالإنجليزية)',am:'የመረጃ ወረቀት (PDF፣ በእንግሊዝኛ)'};// about bauxite land in Saint Ann
// the post about the places of a hub: [English, French]
const WHY={accra:['accra-ten-places','accra-dix-lieux'],johannesburg:['johannesburg-ten-places','johannesburg-dix-lieux'],lusaka:['lusaka-twenty-places','lusaka-vingt-lieux']};
const READ={en:'Why these places? Read the post, with maps',fr:'Pourquoi ces lieux ? Lire le billet, avec des cartes',es:'¿Por qué estos lugares? Leer el artículo, con mapas (en inglés)',pt:'Porquê estes lugares? Ler o artigo, com mapas (em inglês)',sw:'Kwa nini maeneo haya? Soma makala yenye ramani (kwa Kiingereza)',zu:'Kungani kukhethwe lezi zindawo? Funda okuthunyelwe, okunamamephu (ngesiNgisi)',ar:'لماذا هذه الأماكن؟ اقرأ المقال مع الخرائط (بالإنجليزية)',am:'እነዚህ ቦታዎች ለምን ተመረጡ? ካርታዎች ያሉትን ጽሑፍ ያንብቡ (በእንግሊዝኛ)'};
const why=(s,l)=>`<a href="../../${l==='fr'?`fr/actualites/#${WHY[s][1]}`:`news/#${WHY[s][0]}`}">${READ[l]}</a>${s==='lusaka'?` · <a href="../../hubs/lusaka/twenty-places-fact-sheet.pdf">${SHEET[l]}</a>`:''}`;
const VERSIONS=[{lang:'en',path:'graduates/open/',read:'Read this page in English'},fr,es,pt,sw,zu,ar,am];// the texts of the others are in open-<language>.mjs
const openPage=page({path:'graduates/open/',up:'../../',lang:'en',title:'Open positions in the 21 hubs',desc:'Volunteer to co-lead a hub, lead a topic or lend a hand in mine rehabilitation, in 21 hubs across Africa and the Caribbean.',
main:`${SHAPE}<section class="hero">
      <h1>Could this be you?</h1>
      <p class="question">${hubs.reduce((n,h)=>n+count(h),0).toLocaleString('en-GB')} places are open in 21 hubs.</p>
      <p class="lead">Volunteer to help people heal land after mining. Choose a place and a topic, then press the button.</p>
      <form id="pick" class="pick" hidden>
        <label>1. Where?
          <select id="pick-where" required>
            <option value="">Choose a place</option>
${YEARS.map(y=>`            <optgroup label="Places planned for ${y}">
${planned(y).flatMap(([c,a])=>a.map(x=>`              <option value="${anchor(x)}">${e(c)}: ${e(x.split(',')[0])}</option>`)).join('\n')}
            </optgroup>
`).join('')}            <optgroup label="The 21 hubs">
${hubs.map(h=>`              <option value="${h.slug}">${e(h.name.en)} (${h.year})</option>`).join('\n')}
            </optgroup>
          </select>
        </label>
        <label>2. Which topic?
          <select id="pick-topic" required>
            <option value="">Choose a topic</option>
${SPOKES.map((s,n)=>`            <option value="${n+1}">${cap(TOPIC[s])}: ${DUTY[s][0].toLowerCase()}, and more</option>`).join('\n')}
          </select>
        </label>
        <p><button class="button big" type="submit">Volunteer</button> <span class="small" id="pick-said" role="status"></span></p>
        <p class="small">Next, you choose how to send your request: a private form, or GitHub. Nothing is sent before that.</p>
      </form>
      <noscript><p><a class="button big" href="#hubs">Choose a place and volunteer</a></p></noscript>
      <p>You don't need a certificate or a diploma. You need to be 18 or over, to know the place or its people, and to have a little time. You can live anywhere in the country or region.</p>
      <p>Would you like to lead a topic, co-lead a hub or check a language? <a href="#hubs">See all the roles, hub by hub</a>.</p>
      <!--languages-->
    </section>
    <section id="how">
      <h2>How it works</h2>
      <ol>
        <li>Choose a place and a topic above, or find your hub below and click a task, a blank profile or a button. A window opens with two ways to send your request: the private form, or GitHub. A task or a volunteer profile asks for the role of volunteer in that topic.</li>
        <li>Never used GitHub? Use the private form: your choice is already written in it. If you know GitHub, create an issue there. Everyone can see it, so leave out your phone number, address and email. To learn GitHub, <a href="../../news/#volunteer-with-github">follow this guide</a> (<a href="../../fr/actualites/#benevole-avec-github" lang="fr">en français</a>).</li>
        <li>I read your request, we talk, and I designate the roles. Your name then takes the place of a blank profile, if you agree.</li>
      </ol>
      <p>All the roles are voluntary for now, and nobody pays to join. The year shown is if I lead the hub; it can open earlier if someone else commits to leading it. You can volunteer today and help to prepare it. The <a href="../../governance/">governance page</a> explains who decides what.</p>
      <p>See <a href="https://github.com/users/lindangulopez/projects/19/views/2">the open tasks on the project board</a> and <a href="https://github.com/lindangulopez/what-nature-teaches/milestones">the milestones to 2037</a>, on GitHub.</p>
    </section>
    <section id="hubs">
      <h2>Choose your hub</h2>
<!--search-->
${YEARS.map(y=>`      <p id="places-${y}">Do you know one of the places planned for ${y}? Choose it here, to volunteer there or to lead its topic:</p>
      <ul class="by-country">
${planned(y).map(([c,a])=>`        <li><strong>${e(c)}</strong>: ${a.map(x=>`<a href="#${anchor(x)}">${e(x.split(',')[0])}</a>`).join(' · ')}</li>`).join('\n')}
      </ul>
`).join('')}      <p>For another place, open the hub nearest to you:</p>
${people.filter(p=>p.roles.some(r=>r.role==='leader')).map(p=>`      <div class="hub-open lead-card">
        <span class="avatar">${p.avatar?WNTAvatar.draw(p.avatar,`Avatar of ${p.name}`):BLANK}</span>
        <p><strong><a href="../${p.slug}/">${e(p.name)}</a></strong><br>Leader, all ${hubs.length} hubs. I will be working with you, whichever hub you choose.</p>
      </div>
`).join('')}${hubs.map((h,i)=>`      <details class="hub-open" id="${h.slug}"${i<2?' open':''}>
        <summary><strong>${e(h.name.en)}</strong> <span>opens in ${h.year} · ${count(h)} places open</span></summary>
${near(h)}${people.flatMap(p=>p.roles.filter(r=>r.role==='language'&&(r.hubs==='all'||r.hubs.includes(h.slug))).map(r=>`        <p><strong><a href="../${p.slug}/">${e(p.name)}</a></strong><br>${e(title(r))}${r.language?`: ${e(r.language)}`:''}. This hub opens in ${h.year}, and we can start to collaborate now.</p>\n`)).join('')}        <div class="place">
          <h3>Co-leaders</h3>
          <p>Lead the hub with me: plan its sessions and support its spoke leaders.${h.abroad?' The two co-leaders share the work: one for the places in this country, one for the places in the Caribbean and elsewhere in Africa.':h.region?' One of the two co-leaders looks after five of the places, in Puerto Rico, Jamaica and the Dominican Republic, and speaks English and Spanish fluently.':''}</p>
          ${row('co-leader',h,'','Co-leader')}
          <p>${h.abroad?`${btn('co-leader',h,'','Co-leader','Co-lead the places in this country','places in this country')} ${btn('co-leader',h,'','Co-leader','Co-lead the places in the Caribbean and elsewhere in Africa','places in the Caribbean and elsewhere in Africa')}`:`${btn('co-leader',h,'','Co-leader','Co-lead this hub')}${h.region?` ${btn('co-leader',h,'','Co-leader','Co-lead the five places','the five places, in English and Spanish')}`:''}`}</p>${h.region?`
          <p>This hub has 20 planned places, four for each topic. We need full participation, first of all from the people who live there.</p>
          <p>Some of them are linked to places in Africa: Cape Coast, Conakry and Mossel Bay, in the list below, and Obuasi and Tarkwa, with the Accra hub.</p>
          <p><a href="../../news/#${h.slug}-twenty-places">See the map of the 20 places</a> · <a href="../../hubs/${h.slug}/five-places.pdf">Why these five places? (PDF, in English and Spanish)</a></p>`:''}${h.sets&&!h.region?`
          <p>This hub has 20 planned places, four for each topic. We need full participation, first of all from the people who live there.</p>`:''}${WHY[h.slug]?`
          <p><!--why-${h.slug}--></p>`:''}
          <p class="small">Other tasks for the whole hub: <a href="${e(ask('Language checker','',h))}">check a language</a> · <a href="${e(ask('Co-facilitator','',h))}">run sessions</a></p>
        </div>
${SPOKES.map((s,n)=>`        <div class="place">
          <h3>${cap(TOPIC[s])} <span class="small">${s}</span></h3>
          <ul class="tasks">
${DUTY[s].filter((_,k)=>k<3||COAST.has(h.slug)).map(t=>`            <li>${free('contributor',h,s)?`<a href="${e(ask('Volunteer',s,h,t))}">${t}</a>`:t}</li>`).join('\n')}
          </ul>
${spots(h,n).length?`          <p>Places in ${h.year}:</p>
          <ul class="in-place">
${spots(h,n).map(x=>`            <li id="${anchor(x)}"><strong>${e(x)}</strong>: ${inPlace(h,s,x)}${x==='Saint Ann, Jamaica'?'<!--sheet-->':''}</li>`).join('\n')}
          </ul>\n`:''}          ${row('spoke-leader',h,s,'Leader')}
          ${row('contributor',h,s,'Volunteer')}
          <p>${btn('spoke-leader',h,s,'Spoke leader','Lead this topic')} ${btn('contributor',h,s,'Volunteer','Volunteer')}</p>
        </div>`).join('\n')}
        <p class="small"><a href="../../hubs/${h.slug}/">Free training for this hub</a></p>
      </details>`).join('\n')}
    </section>
    <dialog id="ways" class="ways" aria-labelledby="ways-title">
      <form method="dialog"><button class="close" aria-label="Close">×</button></form>
      <h2 id="ways-title">How would you like to ask?</h2>
      <p>Your choice: <strong id="ways-place"></strong></p>
      <section>
        <h3>I have not used GitHub yet</h3>
        <p>Please use the form. It is private, and you don't need an account. Your choice is already in the message box: add your languages, your name and your email.</p>
        <p><a class="button" id="ways-form" href="https://arcg.is/ej8ba1" target="_blank" rel="noopener">Use the form</a></p>
        <p class="small" lang="fr">Vous n'avez jamais utilisé GitHub ? Passez par le formulaire : il est privé et ne demande pas de compte.</p>
      </section>
      <section>
        <h3>I know how to use GitHub</h3>
        <p>Create an issue to ask for this place. Your choice is already on its first line. Everyone can see an issue, so leave out your phone number, address and email.</p>
        <p><a class="button" id="ways-issue" href="${REPO}/issues/new?template=graduate.yml" target="_blank" rel="noopener">Create an issue</a></p>
        <details>
          <summary>Contribute to the project too: fork it</summary>
          <p>An issue is enough to ask for a place. To correct a text, check a language or improve a page, work in your own copy, called a fork:</p>
          <ol>
            <li><a href="${REPO}/fork" target="_blank" rel="noopener">Fork the project</a>. You get your own copy on GitHub.</li>
            <li>In your copy, open the file to change and click the pencil icon.</li>
            <li>Make your change, click <strong>Commit changes</strong> and write a short message.</li>
            <li>Click <strong>Contribute</strong>, then <strong>Open pull request</strong>. Say what you changed and why, and add the number of your issue if you have one.</li>
            <li>I read it and reply. Once it is accepted, your change is on the site.</li>
          </ol>
          <p class="small">The <a href="${REPO}/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener">contributing guide</a> says which files to edit.</p>
        </details>
      </section>
    </dialog>`,script:`<script>
// opens the hub or the place named in the address, for example #accra or #place-saint-ann
const show=()=>{const t=document.getElementById(location.hash.slice(1)),d=t?.closest('details.hub-open');if(d){d.open=true;t.scrollIntoView()}};
addEventListener('hashchange',show);show();
// a request link opens the window with the two ways, the form or GitHub; without JavaScript it goes to GitHub
const $=id=>document.getElementById(id),ways=$('ways'),FORM='https://survey123.arcgis.com/share/e14da8e282d2461d86913d0a850c6344?field:what_would_you_like=Collaborate&field:request_a_talk_or_training=Contribution&field:message=';
const choose=a=>{const place=new URL(a.href).searchParams.get('place');$('ways-place').textContent=a.dataset.say||place;$('ways-form').href=FORM+encodeURIComponent('role, '+place+'. My languages: ');$('ways-issue').href=a.href;ways.showModal();ways.scrollTop=0};
ways.addEventListener('click',ev=>{if(ev.target!==ways)return;const b=ways.getBoundingClientRect();if(ev.clientX<b.left||ev.clientX>b.right||ev.clientY<b.top||ev.clientY>b.bottom)ways.close()});
// a click on a blank profile does the same as the button of its role; the buttons serve the keyboard
// the choice in the introduction clicks the link of that place or hub; a place has one topic
const pick=$('pick'),where=$('pick-where'),what=$('pick-topic');pick.hidden=false;
const sync=()=>{const li=where.value.startsWith('place-')&&$(where.value);if(li)what.value=[...li.closest('details').querySelectorAll('.place')].indexOf(li.closest('.place'));else if(what.disabled)what.value='';what.disabled=!!li;$('pick-said').textContent=li?'This place has one topic.':''};
// a link such as ?hub=accra, from the maps, chooses the hub
const asked=new URLSearchParams(location.search).get('hub');if([...where.options].some(o=>o.value&&o.value===asked))where.value=asked;
where.addEventListener('change',sync);addEventListener('pageshow',sync);
pick.addEventListener('submit',ev=>{ev.preventDefault();const t=$(where.value),a=t.tagName==='LI'?t.querySelector('a[data-role="contributor"]'):t.querySelectorAll('.place')[what.value].querySelector('a.button[data-role="contributor"]');if(a)a.click();else $('pick-said').textContent='All the volunteer places are taken there. Please choose another.'});
// the search box keeps the topics that contain every word typed, with the name of their hub, and opens the hubs when there are three or fewer
const find=$('find'),plain=t=>t.normalize('NFD').replace(/\\p{M}/gu,'').replace(/\u2019/g,"'").toLowerCase(),view=(el,ok)=>{el.style.display=ok?'':'none'};
const hubs=[...document.querySelectorAll('details.hub-open')].map(d=>({d,open:d.open,places:[...d.querySelectorAll('.place')].map(p=>({p,text:plain(d.querySelector('summary').textContent+' '+p.textContent)}))}));
const lists=[...document.querySelectorAll('.by-country')].map(ul=>({ul,lis:[...ul.children].map(li=>({li,text:plain(li.textContent)}))}));
const seek=()=>{const words=plain(find.value).split(/\\s+/).filter(Boolean),has=t=>words.every(w=>t.includes(w)),c=$('find-count').dataset;
  const kept=hubs.filter(h=>{let any=false;for(const {p,text} of h.places){const ok=has(text);view(p,ok);any||=ok}view(h.d,any);return any}),n=kept.length;
  for(const h of hubs)h.d.open=words.length?n<=3&&kept.includes(h):h.open;
  for(const {ul,lis} of lists){let near=0;for(const {li,text} of lis){const ok=has(text);view(li,ok);near+=ok}for(const el of [ul,ul.previousElementSibling])view(el,near)}
  $('find-count').textContent=!words.length?'':n===0?c.none:n===1?c.one:c.many.replace('{n}',n)};
find.parentNode.hidden=false;find.addEventListener('input',seek);if(find.value)seek();
// a link to a hub or a place that the search hides shows everything again
addEventListener('hashchange',()=>{const t=$(location.hash.slice(1));if(t&&find.value&&!t.offsetParent){find.value='';seek();show()}});
$('hubs').addEventListener('click',ev=>{
  const a=ev.target.closest('a[href*="/issues/new?"]');
  if(a){if(ways.showModal&&!(ev.ctrlKey||ev.metaKey||ev.shiftKey)){ev.preventDefault();choose(a)}return}
  const s=ev.target.closest('.slot.free');if(!s)return;
  const b=[...s.closest('.place').querySelectorAll('a.button')].filter(a=>a.dataset.role===s.parentNode.dataset.role),i=[...s.parentNode.children].indexOf(s);(b[i]||b[0])?.click();
});
</script>
`}).replace('hub.css"','hub.css?v=6"')// raise v when the style of the window changes, so that browsers load it
  .replace(/(  <link rel="canonical"[^>]*>\n)/,(_,a)=>a+VERSIONS.map(v=>`  <link rel="alternate" hreflang="${v.lang}" href="https://lindangulopez.github.io/what-nature-teaches/${v.path}">\n`).join(''));
const others=l=>'<p>'+VERSIONS.filter(v=>v.lang!==l).map(v=>`<a href="../../${v.path}" hreflang="${v.lang}" lang="${v.lang}">${v.read}</a>`).join(' · ')+'</p>';// every version is two folders deep
// the search box of the page: label, none, one, many
const FIND={en:['Search a place, a topic or a task, for example "nursery"','No place found','1 hub found','{n} hubs found'],
fr:['Chercher un lieu, un thème ou une tâche, par exemple « pépinière »','Aucun lieu trouvé','1 pôle trouvé','{n} pôles trouvés'],
es:['Buscar un lugar, un tema o una tarea, por ejemplo «vivero»','No se ha encontrado ningún lugar','1 polo encontrado','{n} polos encontrados'],
pt:['Pesquisar um lugar, um tema ou uma tarefa, por exemplo «viveiro»','Nenhum lugar encontrado','1 polo encontrado','{n} polos encontrados'],
sw:['Tafuta mahali, mada au kazi, kwa mfano “kitalu”','Hakuna mahali palipopatikana','Kituo 1 kimepatikana','Vituo {n} vimepatikana'],
zu:['Sesha indawo, isihloko noma umsebenzi, isibonelo “inasari”','Ayikho indawo etholakele','Kutholakale isizinda esingu-1','Kutholakale izizinda ezingu-{n}'],
ar:['ابحث عن مكان أو موضوع أو مهمة، مثل «مشتل»','لم يُعثر على أي مكان','عُثر على محور واحد','عدد المحاور التي عُثر عليها: {n}'],
am:['ቦታ፣ ርዕስ ወይም ተግባር ይፈልጉ፣ ለምሳሌ “ችግኝ”','ምንም ቦታ አልተገኘም','1 ማዕከል ተገኝቷል','{n} ማዕከላት ተገኝተዋል']};
const finder=l=>{const [label,none,one,many]=FIND[l].map(e);return `      <div class="posts-search" hidden>
        <label for="find">${label}</label>
        <input type="search" id="find" autocomplete="off">
        <p id="find-count" class="small" role="status" data-none="${none}" data-one="${one}" data-many="${many}"></p>
      </div>`};
for(const v of VERSIONS){
  const to=join(OUT,'..',v.path);mkdirSync(to,{recursive:true});
  writeFileSync(join(to,'index.html'),(v.lang==='en'?openPage:translate(openPage,v,{hubs,people})).replace('<!--languages-->',()=>others(v.lang)).replace('<!--search-->',()=>finder(v.lang)).replace(/<!--why-([a-z]+)-->/g,(_,s)=>why(s,v.lang)).replace('<!--sheet-->',()=>` · <a href="../../hubs/johannesburg/saint-ann-fact-sheet.pdf">${SHEET[v.lang]}</a>`));
}
mkdirSync(join(OUT,'avatar'),{recursive:true});
writeFileSync(join(OUT,'avatar','index.html'),page({path:'graduates/avatar/',up:'../../',lang:'en',title:'Make your avatar',desc:'Draw an avatar of yourself for your profile in the network of 21 hubs. No photo needed.',
main:`<section class="hero">
      <h1>Make your avatar</h1>
      <p class="lead">Choose what looks like you. No photo needed, and nothing leaves your device until you send your profile.</p>
      <p lang="fr">Choisissez ce qui vous ressemble. Aucune photo n'est demandée, et rien ne quitte votre appareil avant l'envoi de votre profil.</p>
    </section>
    <noscript><p class="tr-note">The avatar maker needs JavaScript.</p></noscript>
    <div class="maker">
      <div class="now">
        <div class="avatar" id="preview"></div>
        <p><label>Avatar code <input type="text" id="code" autocomplete="off" spellcheck="false"></label></p>
        <p><a class="button" id="use" href="${REPO}/issues/new?template=graduate.yml">Use it in my profile</a></p>
        <p><button class="button ghost" type="button" id="save">Save the picture</button> <button class="button ghost" type="button" id="copy">Copy the code</button> <button class="button ghost" type="button" id="random">Surprise me</button></p>
        <p class="small" id="said" role="status"></p>
        <p class="small">No GitHub? Copy the code and send it with your profile <a href="https://arcg.is/ej8ba1">in the form</a>. To change your avatar later, send a new code. <a href="../">Back to the people</a>.</p>
      </div>
      <form id="choices"></form>
    </div>`,script:'<script src="../avatar.js"></script>\n<script src="../avatar-page.js"></script>\n'}));
console.log(people.length,'profiles');
