// Makes the other versions of graduates/open/ from the English page. The texts of a language are in open-<language>.mjs; the build stops if one is missing.
// The requests keep the English names of the hubs, topics and tasks: the check on GitHub and the maintainer read those.
import {e} from '../../hubs/src/page.mjs';
const lower=s=>s[0].toLowerCase()+s.slice(1);
export function translate(html,L,{hubs,people}){
  const {COUNTRY,TOWN,TOPIC,SPOKE,DUTY,ROLE,SHARE,LANGUAGE,TEXT,ATTR,SAY}=L,spaced=L.spaced||(s=>s),comma=L.comma||', ',town=x=>TOWN[x]||x;
  const spot=x=>{const [a,b]=x.split(', ');if(!COUNTRY[b])throw Error(`No ${L.lang} for the place: ${x}`);return town(a)+comma+COUNTRY[b]};
  const names=new Set(people.map(p=>p.name)),hub=Object.fromEntries(hubs.map(h=>[h.name.en,spot(h.name.en)]));
  const spots=new Set(hubs.flatMap(h=>[h.places,h.abroad,h.region,...(h.sets||[]),h.twins].flatMap(s=>s?.en||[]).filter(Boolean))),towns=new Set([...spots].map(x=>x.split(',')[0]));
  const lost=new Set();
  const RULES=[
    [/^([\d,]+) places are open in (\d+) hubs\.$/,(_,a,b)=>SAY.open(a.replace(/,/g,''),b)],
    [/^opens in (\d+) · (\d+) places open$/,(_,y,n)=>SAY.opens(y,n)],
    [/^Leader, all (\d+) hubs\. I will be working with you, whichever hub you choose\.$/,(_,n)=>SAY.leader(n)],
    [/^is planned for (\d+), with the (.+) hub\. You can volunteer now\.$/,(_,y,h)=>SAY.near(y,town(h))],
    [/^Places in (\d+):$/,(_,y)=>SAY.places(y)],
    [/^(?:Language contributor|Language checker): (\w+)\. This hub opens in (\d+), and we can start to collaborate now\.$/,(m,l,y)=>LANGUAGE[l]?SAY.checker(LANGUAGE[l],y):null],
    [/^(.+): (.+), and more$/,(_,t,d)=>{const k=Object.keys(DUTY).find(x=>x.toLowerCase()===d);return TOPIC[t]&&k?`${TOPIC[t]}${L.colon} ${lower(DUTY[k])}${SAY.more}`:null}],
    [/^(.+) \((\d{4})\)$/,(_,h,y)=>hub[h]&&`${hub[h]} (${y})`],
    [/^(.+): (.+)$/,(_,c,t)=>COUNTRY[c]&&towns.has(t)?`${COUNTRY[c]}${L.colon} ${town(t)}`:null],
    [/^Avatar of (.+)$/,(_,n)=>`${SAY.avatar} ${n}`],
    [/^(volunteer|lead this topic): (.+)$/,(_,a,x)=>spots.has(x)?`${TEXT[a]}${L.colon} ${spot(x)}`:null]];
  const say=(t,extra={})=>{
    if(t==='.'&&L.stop)return L.stop;if(!/\p{L}/u.test(t))return t;if(t[0]==='§')return t.slice(1);
    let r=extra[t]??TEXT[t]??hub[t]??(spots.has(t)?spot(t):towns.has(t)?town(t):COUNTRY[t]??(names.has(t)?t:null));
    for(const [re,f] of RULES){if(r!=null)break;const m=t.match(re);if(m)r=f(...m)||null}
    const y=t.match(/20(?:28)/)?.[0];if(r==null&&y){const u=t.replace(y,'2027');r=(extra[u]??TEXT[u])?.replace('2027',y)}// the sentences about the places of 2027 serve for 2028 too
    if(r==null){lost.add(t);return t}
    return spaced(r)};
  const chosen=p=>{const m=p.match(/^([^:]+): (?:([a-z ]+) \(([^)]+)\), )?(.*)$/),h=Object.keys(hub).find(n=>m[4].startsWith(n)),rest=m[4].slice(h.length).replace(/^, /,'');
    const r=!rest?'':rest.startsWith('in ')?SAY.place+spot(rest.slice(3)):DUTY[rest]?lower(DUTY[rest]):SHARE[rest];if(!ROLE[m[1]]||r===undefined)throw Error(`No ${L.lang} for the request: ${p}`);
    return spaced(`${ROLE[m[1]]}${L.colon} ${m[2]?`${lower(TOPIC[m[2][0].toUpperCase()+m[2].slice(1)])} (${SPOKE[m[3]]})${comma}`:''}${hub[h]}${r?comma+r:''}`)};
  const i=html.indexOf('<script>\n');let body=html.slice(0,i),script=html.slice(i);
  const swap=(s,a,b)=>{if(s.split(a).length!==2)throw Error('Once expected: '+a);return s.replace(a,()=>b)};
  body=swap(body,/ \(<a [^>]*lang="fr">en français<\/a>\)/,'');
  body=body.replace(/ *<p class="small" lang="fr">.*<\/p>\n/,'');
  body=body.replace(/>Volunteer<\/(a|button)>/g,`>§${SAY.volunteer}</$1>`);
  for(const h of hubs)body=body.replace(`<a href="../../hubs/${h.slug}/">Free training for this hub</a>`,`<a href="../../hubs/${h.slug}/">§${SAY.training}</a>${h.langs.includes(L.lang)?'':'§'+SAY.notYet}`);
  body=body.replace(/href="\.\.\/(?!\.\.)/g,'href="../../graduates/').replace('<html lang="en">',`<html lang="${L.lang}"${L.dir?` dir="${L.dir}"`:''}>`).replace('<footer dir="ltr" lang="en">','<footer>').replace(/(rel="canonical" href="[^"]*)graduates\/open\//,'$1'+L.path);
  for(const [a,b] of L.links)body=body.replaceAll(`href="../../${a}"`,`href="../${b}"`);
  body=body.replace(/href="([^"]*\/issues\/new\?[^"]*place=[^"]*)"/g,(m,u)=>`${m} data-say="§${e(chosen(new URL(u.replace(/&amp;/g,'&')).searchParams.get('place')))}"`);
  body=body.replace(/ (aria-label|content|label|alt|data-say)="([^"]*)"/g,(m,k,v)=>v.startsWith('width=')?m:` ${k}="${say(v,ATTR)}"`);
  body=body.replace(/>([^<>]+)</g,(m,t)=>{const a=t.match(/^\s*/)[0],b=t.trim()?t.match(/\s*$/)[0]:'';const x=t.trim();return `>${a}${x?say(x):''}${b}<`});
  if(lost.size)throw Error(`No ${L.lang} in graduates/src/open-${L.lang}.mjs for:\n${[...lost].join('\n')}`);
  // the lists of countries, in the order of the language (the first group of the menu, then the list)
  const order=a=>a.sort((x,y)=>x.replace(/<[^>]*>/g,'').trim().localeCompare(y.replace(/<[^>]*>/g,'').trim(),L.lang));
  body=body.replace(/(<ul class="by-country">\n)([\s\S]*?)(\n *<\/ul>)/g,(_,a,b,c)=>a+order(b.split('\n')).join('\n')+c).replace(/(<optgroup [^>]*>\n)([\s\S]*?)(\n *<\/optgroup>)/g,(m,a,b,c)=>b.includes('value="accra"')?m:a+order(b.split('\n')).join('\n')+c);
  script=swap(script,"'. My languages: '",`'${SAY.languages}'`);script=swap(script,"'This place has one topic.'",`'${SAY.oneTopic}'`);script=swap(script,"'All the volunteer places are taken there. Please choose another.'",`'${SAY.full}'`);
  if(L.note)body=body.replace('</header>',()=>`</header>\n  <p class="tr-note">${L.note}</p>`);
  return body+script}
