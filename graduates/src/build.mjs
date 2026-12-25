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
const SRC=dirname(fileURLToPath(import.meta.url)),OUT=process.env.OUT||dirname(SRC);
const people=JSON.parse(readFileSync(process.env.DATA||join(SRC,'graduates.json'),'utf8'));
// Same calculation as hubs/fingerprint.js. certName: the name on the certificate, if the profile shows another one.
const clean=s=>String(s).normalize('NFC').trim().replace(/\s+/g,' ');
const print=p=>createHash('sha256').update(['What Nature Teaches',p.number,clean(p.certName||p.name),p.grade+'%'].join('\n')).digest('hex').slice(0,16).replace(/(.{4})(?=.)/g,'$1 ');
// Roles: Linda designates them. A person can have several, in one hub or many ("all"), and no certificate or many.
const ROLES={
leader:['Leader','Opens the hubs, prepares the training, designates the roles, and answers for the site and the money.'],
'co-leader':['Co-leader','Leads a hub with the Leader: plans its sessions and supports its spoke leaders. Up to three per hub.'],
'spoke-leader':['Spoke leader','Looks after one spoke of a hub: welcomes its contributors and shares out the work. Up to three per spoke of each hub.'],
contributor:['Volunteer contributor','Brings a skill, a story or some time to one spoke or several. Up to ten per spoke of each hub.'],
language:['Language checker','Speaks a language of the hub fluently, and checks its lessons, test and game.'],
facilitator:['Co-facilitator','Runs the sessions in a hub, on site or online.'],
member:['Member','Belongs to a hub, takes part and meets the others.']};
const SPOKES=['Listen first','Pioneer grasses','Wetland filter','Local knowledge','Local processing'];
const held={},MAX={'co-leader':3,'spoke-leader':3,contributor:10};// the limits: per hub for co-leaders, per spoke of each hub for the others
// A profile from GitHub is built only if Linda has put the label "approved" on its request.
const approved=n=>{try{return JSON.parse(execFileSync('gh',['issue','view',String(n),'--repo','lindangulopez/what-nature-teaches','--json','labels'],{encoding:'utf8',stdio:['ignore','pipe','ignore']})).labels.some(l=>l.name==='approved')}catch{return false}};
const seen=new Set();
for(const p of people){
  const bad=[];p.certificates??=[];p.roles??=[];
  if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug||'')||['src','certificates','avatar'].includes(p.slug))bad.push('slug');
  if(seen.has(p.slug))bad.push('slug used twice');seen.add(p.slug);
  if(!p.name)bad.push('name');
  if(!(p.request==='owner'||p.request==='form'||Number.isInteger(p.request)))bad.push('request: the issue number, or "form"');
  else if(Number.isInteger(p.request)&&!approved(p.request))bad.push(`request #${p.request} is not approved`);
  if(!p.roles.length&&!p.certificates.length)bad.push('needs a role or a certificate');
  if(p.avatar&&!WNTAvatar.parse(p.avatar))bad.push('avatar code');
  if(p.link&&!/^https:\/\//.test(p.link))bad.push('link must start with https://');
  for(const r of p.roles){
    if(!ROLES[r.role])bad.push(`role ${r.role}`);
    if(['spoke-leader','contributor'].includes(r.role)&&!SPOKES.includes(r.spoke))bad.push(`spoke of ${r.role}`);
    if(MAX[r.role]&&Array.isArray(r.hubs))for(const h of r.hubs){const k=[r.role,h,r.spoke].filter(Boolean).join(', ');(held[k]??=[]).push(p.name);if(held[k].length>MAX[r.role])bad.push(`${k}: already ${held[k].slice(0,-1).join(', ')}`)}
    if(r.hubs!=='all'&&!(r.hubs?.length&&r.hubs.every(s=>hubs.some(h=>h.slug===s))))bad.push(`hubs of ${r.role}`);
    if(r.hubs==='all'&&MAX[r.role])bad.push(`name the hubs of ${r.role}`);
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
const hubName=s=>hubs.find(h=>h.slug===s).name.en;
const where=a=>a==='all'||a.length===hubs.length?`all ${hubs.length} hubs`:a.map(hubName).join('; ');
const role=r=>`${ROLES[r.role][0]}${r.spoke?`: ${topic(r.spoke)}`:''}, ${where(r.hubs)}`;
const TOPIC={'Listen first':'trust','Pioneer grasses':'land','Wetland filter':'water','Local knowledge':'knowledge','Local processing':'local wealth'};
const topic=s=>`${TOPIC[s]} (${s})`;
// the lines of a profile, one per role: what the person does, the topic of the spoke, the hubs
const DOES={leader:'Leads','co-leader':'Co-leads the hub','spoke-leader':'Leads the spoke',contributor:'Volunteers in the spoke',language:'Checks the language in',facilitator:'Runs sessions in',member:'Member of'};
const line=r=>`<strong>${DOES[r.role]}:</strong> ${r.spoke?`${e(topic(r.spoke))} · `:''}${r.hubs==='all'?where('all'):r.hubs.map(s=>`<a href="../../hubs/${s}/">${e(hubName(s))}</a>`).join(' · ')}`;
const day=d=>new Date(d+'T12:00:00Z').toLocaleDateString('en-GB',{dateStyle:'long'});
const REPO='https://github.com/lindangulopez/what-nature-teaches';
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
      <p class="cta"><a class="button" href="#publish">Publish my profile</a> <a class="button ghost" href="#roles">Ask for a role</a> <a class="button ghost" href="avatar/">Make my avatar</a> <a class="button ghost" href="../hubs/">Take the training</a></p>
      <div id="lookup" class="tr-note" role="status" hidden></div>
    </section>
    <section id="profiles">
      <h2>Profiles</h2>
${people.length?`      <form class="posts-panel posts-search" id="filter"><label>Search a name, a skill or a language <input type="search" name="q"></label>
        <label>Hub <select name="hub"><option value="">All hubs</option>${used.map(h=>`<option value="${h.slug}">${e(h.name.en)}</option>`).join('')}</select></label>
        <label>Role <select name="role"><option value="">All roles</option>${Object.entries(ROLES).filter(([k])=>people.some(p=>p.roles.some(r=>r.role===k))).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select></label></form>
      <p id="none" hidden>No profile matches.</p>
      <ul class="hub-list">
${people.map(card).join('\n')}
      </ul>`:`      <p>No profiles yet. <a href="#publish">Be the first</a>.</p>`}
      <p class="small">Each profile is published at the person's request. The test is taken online, without supervision.</p>
    </section>
    <section id="roles">
      <h2>Roles</h2>
      <ul>
${Object.values(ROLES).map(([n,d])=>`        <li><strong>${n}:</strong> ${d}</li>`).join('\n')}
      </ul>
      <p>Each hub has five spokes, one per topic: ${SPOKES.map(topic).join(', ')}.</p>
      <p><strong>Still open:</strong> ${hubs.length*3-taken('co-leader')} of ${hubs.length*3} co-leaders, ${hubs.length*15-taken('spoke-leader')} of ${hubs.length*15} spoke leaders and ${(hubs.length*50-taken('contributor')).toLocaleString('en-GB')} of ${(hubs.length*50).toLocaleString('en-GB')} volunteers. The <a href="../governance/">governance page</a> explains who decides what.</p>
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
      <p><a class="button" id="issue" href="${REPO}/issues/new?template=graduate.yml">Send my profile on GitHub</a> <a class="button ghost" href="https://arcg.is/ej8ba1">No GitHub? Use the form</a></p>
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
  const top=[...new Set(p.roles.map(r=>ROLES[r.role][0]))].join(', ')||'Graduate';
  writeFileSync(join(dir,'index.html'),page({path:`graduates/${p.slug}/`,up:'../../',lang:'en',title:`${p.name}, ${top}`,desc:`Profile of ${p.name}: ${top}, ${where(p.hubs.map(h=>h.slug))}.`,
main:`<section class="hero">
      ${face(p)}<h1>${e(p.name)}</h1>
${p.roles.map(r=>`      <p class="question">${e(role(r))}</p>\n`).join('')}${p.about?`      <p class="lead">${e(p.about)}</p>\n`:''}${p.link?`      <p class="cta"><a class="button" rel="nofollow ugc noopener" href="${e(p.link)}">Get in touch</a></p>\n`:''}    </section>
    <section>
      <ul>
${p.roles.map(r=>`        <li>${line(r)}</li>\n`).join('')}${p.skills?.length?`        <li><strong>Can do:</strong> ${e(list(p.skills))}</li>\n`:''}${p.languages?.length?`        <li><strong>Speaks:</strong> ${e(list(p.languages))}</li>\n`:''}${p.looking?`        <li><strong>Looking for:</strong> ${e(p.looking)}</li>\n`:''}        <li><strong>Hubs:</strong> ${p.hubs.map(h=>`<a href="../../hubs/${h.slug}/">${e(h.name.en)}</a>`).join(' · ')}</li>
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
`:''}    <p class="small">Published at the person's request. <a href="../">Everyone</a>.</p>`}));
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
