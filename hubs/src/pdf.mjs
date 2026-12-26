// Makes one PDF per hub and language from the built pages: node hubs/src/pdf.mjs (after build.mjs). Needs Google Chrome.
// Only the files whose text or style changed are made again. With --check nothing is made: it lists the files that are out of date.
import {createHash} from 'node:crypto';
import {execFile} from 'node:child_process';
import {existsSync,mkdtempSync,readFileSync,rmSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname,join} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {promisify} from 'node:util';
import {hubs} from './hubs.mjs';
const run=promisify(execFile),SRC=dirname(fileURLToPath(import.meta.url)),OUT=dirname(SRC),SITE='https://lindangulopez.github.io/what-nature-teaches/';
const LIST=join(SRC,'pdf.json'),done=existsSync(LIST)?JSON.parse(readFileSync(LIST,'utf8')):{};
const css=readFileSync(join(OUT,'..','style.css'),'utf8')+readFileSync(join(OUT,'hub.css'),'utf8');
// Without the rules for classes the lessons do not use: a change made for another page does not make the PDF files again
const used=html=>{const c=new Set([...html.matchAll(/class="([^"]*)"/g)].flatMap(m=>m[1].split(/\s+/)));return css.replace(/^\.([\w-]+)[^{}]*\{[^{}]*\}\n?/gm,(r,k)=>c.has(k)||r.includes(',')?r:'')};
const jobs=[];
for(const h of hubs){
  const src=readFileSync(join(OUT,h.slug,'index.html'),'utf8'),blocks=src.split(/(?=<div class="hub-lang" id=")/).slice(1);
  for(const b of blocks){
    const l=b.match(/id="(\w+)"/)[1],title=b.match(/<h1>(.*?)<\/h1>/)[1]+': '+b.match(/<p class="question">(.*?)<\/p>/)[1];
    // One language, without the test, and with links that work away from the website
    const main=b.split('</main>')[0].replace(/<section class="hub-test"[\s\S]*?<\/section>/,'').replace(/href="(?!https?:|mailto:|#)([^"]*)"/g,(_,u)=>`href="${new URL(u.replace(/&amp;/g,'&'),`${SITE}hubs/${h.slug}/`).href.replace(/&/g,'&amp;')}"`);
    const html=`<!DOCTYPE html><html lang="${l}"><head><meta charset="utf-8"><title>${title}</title><style>${used(main)}</style></head><body><main>${main}</main></body></html>`;
    const name=`${h.slug}/training-${h.slug}-${l}.pdf`,sum=createHash('sha1').update(html).digest('hex').slice(0,12);
    if(done[name]!==sum||!existsSync(join(OUT,name)))jobs.push({name,sum,html});
  }
}
if(process.argv.includes('--check')){console.log(jobs.length?'out of date: '+jobs.map(j=>j.name).join(', '):'all PDF files are up to date');process.exit(jobs.length?1:0)}
const total=jobs.length,tmp=mkdtempSync(join(tmpdir(),'hub-pdf-'));
try{
  await Promise.all([0,1,2,3].map(async n=>{
    for(let j;j=jobs.shift();){
      const file=join(tmp,n+'.html');writeFileSync(file,j.html);
      await run('google-chrome',['--headless=new','--disable-gpu',`--user-data-dir=${join(tmp,'p'+n)}`,'--no-pdf-header-footer',`--print-to-pdf=${join(OUT,j.name)}`,pathToFileURL(file).href]);
      done[j.name]=j.sum;
    }
  }));
}finally{
  writeFileSync(LIST,JSON.stringify(done,Object.keys(done).sort(),1)+'\n');
  rmSync(tmp,{recursive:true,force:true});
}
console.log(total,'PDF files made');
