// Builds graduates/index.html and one page per profile: node graduates/src/build.mjs
// Profiles are in graduates.json, certificates in ../certificates/<number>.png. See ../README.md.
import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {hubs} from '../../hubs/src/hubs.mjs';
import {e,page} from '../../hubs/src/page.mjs';
const SRC=dirname(fileURLToPath(import.meta.url)),OUT=process.env.OUT||dirname(SRC);
const people=JSON.parse(readFileSync(process.env.DATA||join(SRC,'graduates.json'),'utf8'));
// Same calculation as hubs/fingerprint.js. certName: the name on the certificate, if the profile shows another one.
const clean=s=>String(s).normalize('NFC').trim().replace(/\s+/g,' ');
const print=p=>createHash('sha256').update(['What Nature Teaches',p.number,clean(p.certName||p.name),p.grade+'%'].join('\n')).digest('hex').slice(0,16).replace(/(.{4})(?=.)/g,'$1 ');
const seen=new Set();
for(const p of people){
  const bad=[];
  if(!/^WNT-\d{8}-[A-Z]{3}-[A-Z2-9]{8}$/.test(p.number||''))bad.push('number');
  if(seen.has(p.number))bad.push('number used twice');seen.add(p.number);
  if(!p.name)bad.push('name');
  if(!hubs.some(h=>h.slug===p.hub))bad.push('hub');
  if(!(p.grade>=80&&p.grade<=100))bad.push('grade');
  if(!/^\d{4}-\d{2}-\d{2}$/.test(p.date||''))bad.push('date');
  if(p.link&&!/^https:\/\//.test(p.link))bad.push('link must start with https://');
  if(p.fingerprint&&p.fingerprint.replace(/\s/g,'').toLowerCase()!==print(p).replace(/ /g,''))bad.push(`fingerprint, expected ${print(p)}`);
  if(bad.length)throw new Error(`${p.number||p.name}: ${bad.join(', ')}`);
}
const hubName=p=>hubs.find(h=>h.slug===p.hub).name.en;
const day=d=>new Date(d+'T12:00:00Z').toLocaleDateString('en-GB',{dateStyle:'long'});
const REPO='https://github.com/lindangulopez/what-nature-teaches';
const list=a=>(a||[]).join(', ');
const card=p=>`      <li class="graduate" data-number="${p.number}" data-hub="${p.hub}">
        <h3><a href="${p.number}/">${e(p.name)}</a></h3>
        <p><strong>${e(hubName(p))}</strong> · Grade: ${p.grade}%</p>
${p.skills?.length?`        <p>Can do: ${e(list(p.skills))}</p>\n`:''}${p.languages?.length?`        <p>Speaks: ${e(list(p.languages))}</p>\n`:''}${p.looking?`        <p>Looking for: ${e(p.looking)}</p>\n`:''}      </li>`;
const used=hubs.filter(h=>people.some(p=>p.hub===h.slug));
writeFileSync(join(OUT,'index.html'),page({path:'graduates/',up:'../',lang:'en',title:"Graduates of the mine rehabilitation training",
desc:'Public profiles of people who passed the mine rehabilitation test and want to work together, across 21 hubs in Africa and the Caribbean.',
main:`<section class="hero">
      <h1>Graduates</h1>
      <p class="lead">People who passed the mine rehabilitation test and chose to make their profile public, to find each other and work together.</p>
      <p class="cta"><a class="button" href="#publish">Publish my profile</a> <a class="button ghost" href="../hubs/">Take the training</a></p>
      <div id="lookup" class="tr-note" role="status" hidden></div>
    </section>
    <section id="profiles">
      <h2>Profiles</h2>
${people.length?`      <form class="posts-panel posts-search" id="filter"><label>Search a name, a skill or a language <input type="search" name="q"></label>
        <label>Hub <select name="hub"><option value="">All hubs</option>${used.map(h=>`<option value="${h.slug}">${e(h.name.en)}</option>`).join('')}</select></label></form>
      <p id="none" hidden>No profile matches.</p>
      <ul class="hub-list">
${people.map(card).join('\n')}
      </ul>`:`      <p>No profiles yet. <a href="../hubs/">Take the test</a> and be the first.</p>`}
      <p class="small">Each profile is published at the graduate's request. The test is taken online, without supervision.</p>
    </section>
    <section id="publish">
      <h2>Publish your certificate and profile</h2>
      <ol>
        <li>Pass the test on <a href="../hubs/">your hub page</a> and save your certificate.</li>
        <li>Send your profile: the certificate, your hub, what you can do, the languages you speak and the people you would like to work with.</li>
        <li>I read each profile before I publish it here, with your certificate.</li>
      </ol>
      <p><a class="button" id="issue" href="${REPO}/issues/new?template=graduate.yml">Send my profile on GitHub</a> <a class="button ghost" href="https://arcg.is/ej8ba1">No GitHub? Use the form</a></p>
      <p>On GitHub, everyone can see your request as soon as you send it. The form is private: write "graduate", your certificate number and your profile in the message box. I will ask you for the certificate.</p>
      <ul>
        <li><strong>What everyone can see:</strong> your name, hub, grade, certificate and the words you send. Search engines can find them too.</li>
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
      <p class="small">What you type stays on your device. The strongest proof is a certificate published in this folder: I add each one myself, and the project's public history on GitHub records it.</p>
    </section>
    <section id="cooperate">
      <h2>Work together</h2>
      <p>Open a profile and use its public link to write to the person, or propose a project in the <a href="${REPO}/discussions">discussions</a>. The <a href="${REPO}/blob/main/CODE_OF_CONDUCT.md">Code of Conduct</a> applies to everyone. Never pay anyone to get work or a certificate: both the training and the certificate are free.</p>
    </section>
    <section id="francais" lang="fr">
      <h2>En français</h2>
      <p>Cette page présente les personnes qui ont réussi le test et qui ont choisi de rendre leur profil public, pour se trouver et travailler ensemble. Pour publier le vôtre, envoyez votre certificat et votre profil sur GitHub (visible par tous dès l'envoi) ou par le formulaire (privé). Je lis chaque profil avant de le publier. N'indiquez ni téléphone, ni adresse, ni e-mail : donnez plutôt un lien public. Il faut avoir 18 ans ou plus. Vous pouvez demander à tout moment la modification ou le retrait de votre profil.</p>
    </section>`,script:'<script src="../hubs/fingerprint.js"></script>\n<script src="graduates.js"></script>\n'}));
for(const p of people){
  const dir=join(OUT,p.number);mkdirSync(dir,{recursive:true});
  const has=existsSync(join(OUT,'certificates',p.number+'.png'));
  writeFileSync(join(dir,'index.html'),page({path:`graduates/${p.number}/`,up:'../../',lang:'en',title:`${p.name}, ${hubName(p)}`,desc:`Graduate profile: ${p.name}, ${hubName(p)}, mine rehabilitation training.`,
main:`<section class="hero">
      <h1>${e(p.name)}</h1>
      <p class="question">${e(hubName(p))}</p>
${p.about?`      <p class="lead">${e(p.about)}</p>\n`:''}${p.link?`      <p class="cta"><a class="button" rel="nofollow ugc noopener" href="${e(p.link)}">Get in touch</a></p>\n`:''}    </section>
    <section>
      <ul>
${p.skills?.length?`        <li><strong>Can do:</strong> ${e(list(p.skills))}</li>\n`:''}${p.languages?.length?`        <li><strong>Speaks:</strong> ${e(list(p.languages))}</li>\n`:''}${p.looking?`        <li><strong>Looking for:</strong> ${e(p.looking)}</li>\n`:''}        <li><strong>Knowledge test in mine rehabilitation:</strong> ${p.grade}%, ${day(p.date)}</li>
        <li><strong>Certificate number:</strong> ${p.number}</li>${p.fingerprint?`
        <li><strong>Fingerprint:</strong> ${print(p)}</li>`:''}
      </ul>
${has?`      <p><a href="../certificates/${p.number}.png"><img src="../certificates/${p.number}.png" alt="Certificate of ${e(p.name)}" style="width:100%;height:auto"></a></p>\n`:''}      <p class="small">Published at the graduate's request. The test is taken online, without supervision. <a href="../">All graduates</a>.</p>
    </section>`}));
}
console.log(people.length,'profiles');
