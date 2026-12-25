// Run by .github/workflows/profile-check.yml on each profile or role request.
// The comment holds fixed sentences only: nothing the person wrote is repeated in it.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import '../../graduates/avatar.js';
import {hubs} from '../../hubs/src/hubs.mjs';
const OWNER='lindangulopez',MARK='<!-- profile-check -->',DAY=864e5;
const fields=body=>Object.fromEntries((`\n${body||''}`).replace(/\r/g,'').split('\n### ').slice(1).map(b=>{const i=b.indexOf('\n'),v=b.slice(i+1).trim();return [b.slice(0,i).trim(),v==='_No response_'?'':v]}));
const plain=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const print=(n,p,g)=>createHash('sha256').update(['What Nature Teaches',n,p.normalize('NFC').trim().replace(/\s+/g,' '),g+'%'].join('\n')).digest('hex').slice(0,16);
// Returns [ok, sentence] pairs. user: the GitHub account. others: its other open requests.
export function check(body,user,others=0,now=Date.now()){
  const f=fields(body),get=start=>f[Object.keys(f).find(k=>k.startsWith(start))]||'',out=[],add=(ok,yes,no)=>out.push([!!ok,ok?yes:no]);
  const name=get('Name to publish'),link=get('One public link'),code=get('Avatar code'),certs=get('Certificate numbers'),days=(now-Date.parse(user.created_at))/DAY;
  add(user.type==='User','The account belongs to a person, not an app.','The account is an app or a bot.');
  add(days>=7,'The account is more than a week old.','The account is less than a week old. It can be a newcomer: talk with the person first.');
  add(others===0,'This is the only open request from this account.','This account has other open requests.');
  add((get('Your agreement').match(/^- \[x\]/gim)||[]).length===3,'The three boxes are ticked: adult, consent, right to change or remove.','The three agreement boxes are not all ticked.');
  add(name.length>1&&name.length<=60&&!/https?:|www\.|[<>\n]/i.test(name),'The name looks like a name.','The name is empty, too long, or contains a link or code.');
  add(hubs.some(h=>plain(get('The place')+' '+get('Your hubs')).includes(plain(h.name.en.split(',')[0])))||/\ball\b/i.test(get('Your hubs')),'At least one hub is on the list of 21.','No hub on the list of 21 was recognised.');
  if(link)add(/^https:\/\/[^\s]+$/.test(link),'There is one public link, in https. Open it with care.','The public link is not a single https address.');
  if(code)add(WNTAvatar.parse(code),'The avatar code is valid.','The avatar code is not valid.');
  if(certs){
    const rows=certs.split('\n').map(r=>[r.match(/WNT-\d{8}-[A-Z]{3}-[A-Z2-9]{8}/i)?.[0].toUpperCase(),r.replace(/WNT-\S+/i,'').replace(/[^0-9a-f]/gi,'').toLowerCase()]).filter(r=>r[0]);
    const grades=[...get('Grades').matchAll(/\d+([.,]\d+)?/g)].map(m=>parseFloat(m[0].replace(',','.')));
    add(rows.length&&rows.every(([n,p])=>grades.some(g=>g>=80&&g<=100&&print(n,name,g)===p)),'Each certificate matches its fingerprint, name and grade.','A certificate does not match its fingerprint, name and grade. Ask for the original.');
  }
  const free=Object.entries(f).filter(([k])=>!/^(Certificate|One public link|Avatar|Your agreement)/.test(k)).map(([,v])=>v).join('\n');
  add(!/[^\s@]+@[^\s@]+\.[a-z]{2,}/i.test(body)&&!/(?:\+|\b)\d(?:[ .()-]?\d){8,}/.test(free),'No email address or phone number was found.','There may be an email address or a phone number. Everyone can see this page: please edit your request to take it out.');
  add(!/https?:|www\./i.test(free),'There are no extra links in the text.','There are links in the text, outside the box for one public link.');
  return out;
}
export const report=rows=>`${MARK}
@${OWNER} a profile or role request is waiting for you. **Nothing is published until you approve it.**

${rows.map(([ok,t])=>`- ${ok?'✅':'⚠️'} ${t}`).join('\n')}

**To validate:** read the request, talk with the person, then add the label \`approved\`. If the request is edited after that, the approval is taken off and you are asked again. **To refuse:** close the request.

Thank you for your request. Linda reads each one herself, so please allow some time.`;
export async function run(event,api){
  const {issue,action,label,sender}=event,base=`issues/${issue.number}`;
  if(action==='labeled'){
    // only the owner can approve
    if(label.name==='approved'&&sender.login!==OWNER){await api('DELETE',`${base}/labels/approved`);return 'approval removed'}
    return 'approved by the owner';
  }
  const user=await api('GET',`/users/${encodeURIComponent(issue.user.login)}`);
  const open=await api('GET',`issues?state=open&labels=graduate&per_page=100&creator=${encodeURIComponent(issue.user.login)}`);
  const rows=check(issue.body,user,open.filter(i=>i.number!==issue.number).length),text=report(rows);
  if(action==='edited'&&issue.labels.some(l=>l.name==='approved'))await api('DELETE',`${base}/labels/approved`);
  // a new comment each time, because an edited comment does not notify anyone; the older ones go
  const old=(await api('GET',`${base}/comments?per_page=100`)).filter(c=>c.user.login==='github-actions[bot]'&&c.body.startsWith(MARK));
  await api('POST',`${base}/comments`,{body:text});
  for(const c of old)await api('DELETE',`issues/comments/${c.id}`);
  if(user.type!=='User'){await api('PATCH',base,{state:'closed',state_reason:'not_planned'});return 'closed: not a person'}
  return `${rows.filter(r=>!r[0]).length} warnings`;
}
if(process.env.GITHUB_ACTIONS){
  const event=JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH,'utf8')),root='https://api.github.com';
  const api=async(method,path,data)=>{
    const r=await fetch(path.startsWith('/')?root+path:`${root}/repos/${process.env.GITHUB_REPOSITORY}/${path}`,{method,headers:{authorization:`Bearer ${process.env.GITHUB_TOKEN}`,accept:'application/vnd.github+json'},body:data&&JSON.stringify(data)});
    if(!r.ok&&!(method==='DELETE'&&r.status===404))throw new Error(`${method} ${r.status}`);
    return r.status===204?null:r.json();
  };
  if(event.issue)console.log(await run(event,api));
  else{const user=await api('GET',`/users/${OWNER}`);console.log(report(check('### Name to publish\n\nTest',user)))}// started by hand: prints a sample, writes nothing
}
