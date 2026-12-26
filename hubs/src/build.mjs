// Builds hubs/index.html and one page per hub: node hubs/src/build.mjs, then the PDF files: node hubs/src/pdf.mjs
// Lessons: lessons/<lang>.mjs. Questions: quiz.mjs. Hints and certificate words: extra.mjs. Hubs and laws: hubs.mjs.
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {hubs} from './hubs.mjs';
import {e,page} from './page.mjs';
import {quiz,KEY} from './quiz.mjs';
import {extra} from './extra.mjs';
import {ocean,oceanSrc,COUNT,OCEAN_KEY} from './ocean.mjs';
import {more,MORE_KEY} from './more.mjs';
import {facts,regional,words as local} from './region.mjs';
import '../../graduates/avatar.js';
import {sites,say,short,official,bid,bidding} from './sites.mjs';
// General questions that gave their place to the regional ones, one per part
const DROP=[2,3,7,11,14,17];
// General questions replaced by one on the official sites or the papers to bid with, where a source was found (sites.mjs)
const swap=(h,l,i)=>{const n=hubs.indexOf(h),see=local[l].see;return i===15?bidding(h.slug,n,l,see):i in SITE?official(h.slug,n,l,SITE[i],see):null};
const SITE={5:0,13:1,16:2};
// Per part: two questions from quiz.mjs, two from more.mjs, one or two about the ocean (ocean.mjs), then one about the region (region.mjs). Each: [question, options, explanation, first hint, second hint, key].
const first=p=>COUNT.slice(0,p).reduce((a,b)=>a+b,0);
const sea=(l,p)=>ocean[l]?ocean[l].q.slice(first(p),first(p+1)).map((q,i)=>[...q,OCEAN_KEY[first(p)+i]]):[];
const questions=(h,l)=>L[l].parts.map((_,p)=>[
  ...[2*p,2*p+1].map(i=>[...quiz[l].q[i],extra[l].h[i],more[l].h2[i],KEY[i]]),
  ...[3*p,3*p+1,3*p+2].filter(i=>!DROP.includes(i)).map(i=>swap(h,l,i)||[...more[l].q[i],MORE_KEY[i]]),
  ...sea(l,p),regional(h,l,p)]);
const OUT=dirname(dirname(fileURLToPath(import.meta.url)));
// People thanked on the page of a hub: "hubCard" in graduates/src/graduates.json, {"hub": slug, language: [heading, text]}
const people=JSON.parse(readFileSync(join(OUT,'..','graduates','src','graduates.json'),'utf8'));
const thanks=(h,l)=>people.filter(p=>p.hubCard?.hub===h.slug).map(p=>{const c=p.hubCard[l];if(!c)throw new Error(`${p.slug}: hubCard has no text in ${l}`);return `      <section>
        <h2>${e(c[0])}</h2>
        <div class="lead-card">
          ${p.avatar?`<span class="avatar">${WNTAvatar.draw(p.avatar,p.name)}</span>`:''}
          <p><strong><a href="../../graduates/${p.slug}/"><bdi>${e(p.name)}</bdi></a></strong><br>${e(c[1])}</p>
        </div>
      </section>\n`}).join('');
const L={};for(const l of ['en','fr','pt','sw','zu','ar','am'])L[l]=(await import(`./lessons/${l}.mjs`)).default;
const FORM='https://survey123.arcgis.com/share/e14da8e282d2461d86913d0a850c6344?field:what_would_you_like=Collaborate';
const JOIN={en:'Join this hub',fr:'Rejoindre ce pôle',pt:'Juntar-se a este polo',sw:'Jiunge na kitovu hiki',zu:'Joyina lesi sizinda',ar:'انضم إلى هذا المحور',am:'ይህን ማዕከል ይቀላቀሉ'};
// Only in the PDF and on paper, where the test does not work
const ONLINE={en:'Take the test and make your certificate online',fr:'Faites le test et créez votre certificat en ligne',pt:'Faça o teste e crie o seu certificado em linha',sw:'Fanya jaribio na utengeneze cheti chako mtandaoni',zu:'Yenza uvivinyo futhi wenze isitifiketi sakho ku-inthanethi',ar:'أجرِ الاختبار وأنشئ شهادتك عبر الإنترنت',am:'ፈተናውን ይውሰዱ እና የምስክር ወረቀትዎን በመስመር ላይ ያዘጋጁ'};
const pdf=(h,l)=>`training-${h.slug}-${l}.pdf`;
const OPEN={en:'Open positions in this hub',fr:'Places à prendre dans ce pôle',pt:'Lugares abertos neste polo',sw:'Nafasi zilizo wazi katika kitovu hiki',zu:'Izikhundla ezivulekile kulesi sizinda',ar:'الأماكن المتاحة في هذا المحور',am:'በዚህ ማዕከል ክፍት ቦታዎች'};
// Where the spokes of a hub start: [intro, the five topics, note]
const PLACES={en:['Where the spokes start:',['Community trust','Land health','Clean water','Shared knowledge','Local wealth'],'These places are planned. No partner has joined there yet: would you like to be the first?','And on the coast, with the second co-leader:'],
zu:['Lapho amagatsha aqala khona:',['Ukwethenjwa ngumphakathi','Impilo yomhlaba','Amanzi ahlanzekile','Ulwazi okwabelwana ngalo','Umnotho wendawo'],'Lezi zindawo zihleliwe. Akukabikho mlingani osejoyinile lapho: ungathanda ukuba ngowokuqala?','Nasogwini, nomholi ongumlekeleli wesibili:']};
const places=(h,l)=>{if(!h.places)return '';const [a,t,b,c]=PLACES[l];return [[a,h.places],[c,h.ocean]].map(([x,s])=>`        <p>${e(x)}</p>
        <ul>
${s[l].map((p,i)=>`          <li><strong>${e(t[i])}:</strong> ${e(p)}</li>`).join('\n')}
        </ul>\n`).join('')+`        <p>${e(b)}</p>\n`};
const li=(a,tag='ul')=>`<${tag}>\n${a.map(x=>`          <li>${e(x)}</li>`).join('\n')}\n        </${tag}>`;
// Sources of the lessons themselves, by part
const SRC={1:[['US EPA and Army Corps of Engineers','https://semspub.epa.gov/work/01/43547.pdf'],['ITRC','https://projects.itrcweb.org/miningwaste-guidance/to_const_treat.pdf']],
2:[['Mendez and Maier, 2008','https://pmc.ncbi.nlm.nih.gov/articles/PMC2265025/'],['Ecology of Industrial Pollution, Cambridge','https://www.cambridge.org/core/product/identifier/CBO9780511805561A010/type/BOOK_PART'],['MRIWA','https://mriwa.wa.gov.au/?p=920']]};
const refs=(a,u)=>a?`        <p class="small">${e(u.source)}: ${a.map(([t,x])=>`<a href="${e(x)}">${e(t)}</a>`).join(' · ')}.</p>\n`:'';
// The ocean section of a lesson, with its sources
const coast=(l,i,u)=>{const o=ocean[l];if(!o)return '';return `        <h3>${e(o.h)}</h3>
        ${li(o.parts[i].know)}
        <p><strong>${e(u.doit)}:</strong> ${e(o.parts[i].doit)}</p>
${oceanSrc[i].length?`        <p class="small">${e(u.source)}: ${oceanSrc[i].map(([t,x])=>`<a href="${e(x)}">${e(t)}</a>`).join(' · ')}.</p>\n`:''}`};
const T=['land','water',null,'trust','knowledge','wealth'];
const suf=l=>l==='en'?'':'.'+l;
const game=l=>l==='en'?'../../game/':l==='fr'?'../../fr/jeu/':`../../${l}/game/`;
const voc=l=>l==='en'?'../../vocational-training/':l==='fr'?'../../fr/formation-professionnelle/':`../../${l}/vocational-training/`;

function tools(i,l,u){
  const a=[];
  if(T[i]){a.push(`<a href="../../tender-desk/?example=${T[i]}&amp;tender=${l}&amp;lang=${l}">${e(u.desk)}</a>`,`<a href="../../tender-desk/examples/${T[i]}${suf(l)}.pdf">${e(u.pdf)}</a>`)}
  if(i===2||i===5)a.push(`<a href="../../tender-desk/example-tender${suf(l)}.pdf">${e(u.tender)}</a>`);
  if(i===4)a.push(`<a href="https://browser.dataspace.copernicus.eu/">${e(u.sat)}</a>`);
  return `<p class="hub-tools"><strong>${e(u.tools)}:</strong> ${a.join(' · ')}</p>`;
}
function test(h,l){
  const q=quiz[l],x=extra[l],m=ocean[l]||more[l];let i=-1;
  return `<section class="hub-test" id="${l}-test" data-lang="${l}">
        <h2>${e(q.title)}</h2>
        <p>${e(m.intro)} ${e(local[l].note)} ${e(m.how)}</p>
        <form class="quiz">
${questions(h,l).flatMap((a,p)=>a.map(([t,o,why,h1,h2,key],k)=>{i++;return `${k?'':`        <h3>${e(L[l].ui.part)} ${p+1}. ${e(L[l].parts[p].t)}</h3>\n`}        <fieldset data-key="${key}">
          <legend>${i+1}. ${e(t)}</legend>
          <p class="hint"><strong>${e(x.hint)}:</strong> ${e(h1)}</p>
${o.map((s,j)=>`          <label><input type="radio" name="${l}-q${i}" value="${j}"> <span>${e(s)}</span></label>`).join('\n')}
          <p class="mark" role="status"></p>
          <p class="hint" hidden><strong>${e(x.hint)} 2:</strong> ${e(h2)}</p>
          <p class="why" hidden>${e(why)}</p>
        </fieldset>`})).join('\n')}
        </form>
        <div class="result" role="status" hidden><p class="score"></p><p class="verdict"></p></div>
        <form class="cert-form" hidden>
          <label>${e(x.name)} <input type="text" name="person" maxlength="60" required autocomplete="name"></label>
          <label>${e(x.hub)} <select name="hub" required>
${hubs.map(k=>`            <option value="${k.code||k.slug.slice(0,3).toUpperCase()}"${k.slug===h.slug?' selected':''}>${e(k.name[l]||k.name.en)}</option>`).join('\n')}
          </select></label>
          <button class="button" type="submit">${e(x.make)}</button>
          <p class="small">${e(x.priv)}</p>
        </form>
        <div class="cert" hidden><canvas width="2000" height="1414" role="img" aria-label="${e(x.ct)}"></canvas><p><a class="button" download="certificate.png">${e(x.save)}</a></p>
          <p>${e(x.gt)}</p><p><a class="button ghost publish" href="../../graduates/#publish">${e(x.gp)}</a></p></div>
        <p><button class="button ghost again" type="button">${e(q.again)}</button></p>
      </section>`;
}
function body(h,l){
  const d=L[l],u=d.ui;
  return `<div class="hub-lang" id="${l}" lang="${l}" dir="${d.dir}">
      ${d.note?`<p class="tr-note">${e(d.note)}</p>\n      `:''}<h1>${e(h.name[l])}</h1>
      <p class="question">${e(u.training)}</p>
      <p>${e(u.intro)}</p>
      <p><a class="button" href="${pdf(h,l)}">${e(u.pdf)}</a> <a class="button ghost" href="${e(FORM)}">${e(JOIN[l])}</a> <a class="button ghost" href="../../graduates/open/#${h.slug}">${e(OPEN[l])}</a></p>
      <nav class="hub-toc" aria-label="${e(u.contents)}"><strong>${e(u.contents)}</strong>
        <ol>
${d.parts.map((p,i)=>`          <li><a href="#${l}-part-${i+1}">${e(p.t)}</a></li>`).join('\n')}
          <li><a href="#${l}-test">${e(quiz[l].title)}</a></li>
        </ol>
      </nav>
${thanks(h,l)}      <section>
        <h2>${e(u.hub)}</h2>
        <p><strong>${e(u.opens)}:</strong> ${h.year}. ${e(u.opensNote)}</p>
        <p>${e(u.spokes)} <a href="${game(l)}">${e(u.game)}</a></p>
${places(h,l)}        <h3>${e(facts(h,l).title)}${l==='en'?': ':l==='fr'?' : ':l==='am'?'፦ ':': '}${e(facts(h,l).site.replace(/^the /,''))}</h3>
        ${li([...facts(h,l).items,...(bid[h.slug]?[bid[h.slug][l].item]:[])])}
        <p><strong>${e(say[l].h)}</strong></p>
        <ul>
${sites[h.slug].map((u,k)=>u&&`          <li>${e(say[l].k[k])}: <a href="${e(u)}"><bdi>${e(short(u))}</bdi></a></li>`).filter(Boolean).join('\n')}
        </ul>
        <p class="small">${e(u.source)}: ${[...facts(h,l).src,...(bid[h.slug]?[bid[h.slug].src]:[])].map(([t,x])=>`<a href="${e(x)}">${e(t)}</a>`).join(' · ')}.</p>
        <h3>${e(u.law)}</h3>
        <p>${e(h.law[l])}</p>
        <p class="small">${e(u.source)}: ${h.src.map(([t,x])=>`<a href="${e(x)}">${e(t)}</a>`).join(' · ')}. ${e(u.lawNote)}</p>
      </section>
      <section>
        <h2>${e(u.before)}</h2>
        ${li(d.safety)}
      </section>
${d.parts.map((p,i)=>`      <section id="${l}-part-${i+1}">
        <h2>${e(u.part)} ${i+1}. ${e(p.t)}</h2>
        <p class="lead">${e(p.aim)}</p>
        <h3>${e(u.know)}</h3>
        ${li(p.know)}
        <h3>${e(u.doit)}</h3>
        ${li(p.doit,'ol')}
${refs(SRC[i],u)}${coast(l,i,u)}        <h3>${e(u.check)}</h3>
        ${li(p.check).replace('<ul>','<ul class="ticks">')}
        <p class="tr-note"><strong>${e(u.trainer)}:</strong> ${e(p.trainer)}</p>
        ${tools(i,l,u)}
      </section>`).join('\n')}
      <p class="on-paper"><strong>${e(ONLINE[l])}:</strong> <a href="https://lindangulopez.github.io/what-nature-teaches/hubs/${h.slug}/#${l}-test"><bdi>https://lindangulopez.github.io/what-nature-teaches/hubs/${h.slug}/#${l}-test</bdi></a></p>
      ${test(h,l)}
      <section>
        <h2>${e(u.end)}</h2>
        ${li(d.end)}
        <p><a class="button ghost contact" href="https://arcg.is/ej8ba1">${l==='en'?'Contact form':{fr:'Formulaire de contact',pt:'Formulário de contacto',sw:'Fomu ya mawasiliano',zu:'Ifomu lokuxhumana',ar:'نموذج الاتصال',am:'የመገናኛ ቅጽ'}[l]}</a> <a class="button ghost" href="${voc(l)}">${e(u.training)}</a></p>
      </section>
    </div>`;
}
for(const h of hubs){
  const words={};for(const l of h.langs){const {h:_,...x}=extra[l],q=quiz[l];words[l]={...x,fail:(ocean[l]||more[l]).fail,right:q.right,wrong:q.wrong,score:q.score,topics:L[l].parts.map(p=>p.t),dir:L[l].dir}}
  words.en??={ct:extra.en.ct};
  const tabs=h.langs.length>1?`<p class="hub-tabs">${h.langs.map(l=>`<a class="button ghost" href="#${l}" data-to="${l}" lang="${l}">${L[l].name}</a>`).join(' ')}</p>\n    `:'';
  mkdirSync(join(OUT,h.slug),{recursive:true});
  writeFileSync(join(OUT,h.slug,'index.html'),page({path:`hubs/${h.slug}/`,up:'../../',lang:h.langs[0],title:`${h.name[h.langs[0]]}: ${L[h.langs[0]].ui.training}`,desc:`Free training material in mine rehabilitation for the ${h.name.en} hub: six parts, a knowledge test and a certificate.`,
    main:tabs+h.langs.map(l=>body(h,l)).join('\n    '),script:`<script type="application/json" id="words">${JSON.stringify({words}).replace(/</g,'\\u003c')}</script>\n<script src="../fingerprint.js"></script>\n<script src="../hub.js?v=3"></script>\n`}));
}
writeFileSync(join(OUT,'index.html'),page({path:'hubs/',up:'../',lang:'en',title:'Training material for the 21 hubs',desc:'Free training material in mine rehabilitation for 21 hubs, 20 across Africa and one in the Caribbean, each in its best-matching language and in English.',
  main:`<section class="hero">
      <h1>Training material for the 21 hubs</h1>
      <p class="lead">Free lessons in mine rehabilitation: soil, water, plants, people, records and work. Choose one of the 20 hubs in Africa, or Kingston in the Caribbean, to read them in its language and in English, test your knowledge and make a certificate.</p>
      <p lang="fr">Leçons gratuites sur la réhabilitation minière. Choisissez un pôle pour les lire dans sa langue et en anglais, tester vos connaissances et créer un certificat.</p>
    </section>
    <ul class="hub-list">
${hubs.map(h=>`      <li><a href="${h.slug}/"><strong>${e(h.name.en)}</strong></a> <span>${h.langs.map(l=>`<span lang="${l}">${L[l].name}</span>`).join(' · ')} · ${h.year}</span> <span>PDF: ${h.langs.map(l=>`<a href="${h.slug}/${pdf(h,l)}" lang="${l}" aria-label="${e(h.name[l])}, ${L[l].name}, PDF">${L[l].name}</a>`).join(' · ')}</span></li>`).join('\n')}
    </ul>
    <p class="small">The year is the planned opening if I lead the hub; it can open earlier if someone else commits to leading it. The Portuguese, Swahili, Zulu, Arabic and Amharic lessons were translated by AI. In Arabic, <a href="../graduates/mohamed-ahmed-marei/">Mohamed Ahmed Marei</a> has checked the safety rules and the six lessons, but not yet the sentences added to Water and Plants on 26 December 2026, the ocean sections or the test. The other languages have not been checked yet: <a href="../support/#validators">help to check one</a>.</p>`}));
console.log(hubs.length,'hub pages');
