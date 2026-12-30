// Makes the map of the 20 places of the Kingston hub, img/kingston-twenty-places.svg and .fr.svg, and the picture for shared links, .png and .fr.png:
// node hubs/src/twenty-places.mjs. Needs Google Chrome. The names of the places are in hubs.mjs (region, then sets). Outlines, in twenty-places.json: Natural Earth, public domain.
import {execFileSync} from 'node:child_process';
import {mkdtempSync,readFileSync,rmSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname,join} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {hubs} from './hubs.mjs';
const SRC=dirname(fileURLToPath(import.meta.url)),ROOT=join(SRC,'..','..'),LAND=JSON.parse(readFileSync(join(SRC,'twenty-places.json'),'utf8'));
const h=hubs.find(x=>x.slug==='kingston'),SETS=[h.region,...h.sets].map(s=>s.en.map(x=>x.split(',')[0]));
// longitude, latitude, where the name goes (right, left, up, down, or [dx, dy, anchor]), and, where places are close together, how far to move the mark. The positions are approximate.
const AT={Adjuntas:[-66.72,18.16,'r'],Content:[-77.441,18.058,'r',[14,44]],'Cotuí':[-70.15,19.06,'r'],Pedernales:[-71.74,18.04,[24,44,'end'],[-6,4]],Barahona:[-71.1,18.21,[10,38,'start'],[6,0]],
Nain:[-77.6,17.964,'d'],Kirkvine:[-77.49,18.075,'l',[-14,-34]],Ewarton:[-77.084,18.178,'r'],Lydford:[-77.147,18.326,'r'],Mocho:[-77.36,18.05,'r',[8,-10]],
Speightstown:[-59.642,13.25,'u'],Paillant:[-73.15,18.42,'u'],Taluen:[-54.05,3.38,'l'],'Nieuw Aurora':[-55.4,4.375,'l'],'Chalky Mount':[-59.554,13.23,[-36,42,'start']],
'Bull Bay':[-76.66,17.944,'r'],'Petit Carenage':[-61.436,12.526,'l'],'Le Robert':[-60.93,14.67,'r'],Folkestone:[-59.64,13.192,'d'],Praslin:[-60.9,13.874,'l']};
const JAM=['Content','Nain','Kirkvine','Ewarton','Lydford','Mocho','Bull Bay'],BAR=['Speightstown','Chalky Mount','Folkestone'];
const COLOUR=['#a9442b','#1f6b3a','#6d3f91','#1d5c96'];
const T={en:{title:'20 places planned for the Kingston hub',jam:'Jamaica',bar:'Barbados',zoomJ:'Jamaica: 7 places',zoomB:'Barbados: 3 places',topics:['trust','land','water','knowledge','local wealth'],sets:['English and Spanish','In Jamaica','Linked to Africa','By the sea'],
of:{'Le Robert':'Martinique',Praslin:'Saint Lucia','Petit Carenage':'Grenada'},land:{Haiti:[-73.6,20.2],'Dominican Republic':[-69.0,20.2],'Puerto Rico':[-65.4,18.95],Suriname:[-55.9,5.35],'French Guiana':[-52.4,4.3]},hub:'Kingston',card:['Kingston hub, 2029','A map of 20 places','Four groups of five','Each group has one place for each topic: trust, land, water, knowledge and local wealth.','Planned places. No partner has joined yet.']},
fr:{title:'20 lieux prévus pour le pôle de Kingston',jam:'Jamaïque',bar:'Barbade',zoomJ:'Jamaïque : 7 lieux',zoomB:'Barbade : 3 lieux',topics:['confiance','terre','eau','savoirs','richesse locale'],sets:['Anglais et espagnol','En Jamaïque','En lien avec l’Afrique','Au bord de la mer'],
of:{'Le Robert':'Martinique',Praslin:'Sainte-Lucie','Petit Carenage':'Grenade'},land:{'Haïti':[-73.6,20.2],'République dominicaine':[-68.7,20.2],'Porto Rico':[-65.4,18.95],Suriname:[-55.9,5.35],Guyane:[-52.4,4.3]},hub:'Kingston',card:['Pôle de Kingston, 2029','Une carte de 20 lieux','Quatre groupes de cinq','Chaque groupe a un lieu par thème : confiance, terre, eau, savoirs et richesse locale.','Lieux prévus. Aucun partenaire pour l’instant.']}};
const setOf=n=>SETS.findIndex(s=>s.includes(n));
for(const n of SETS.flat())if(!AT[n])throw Error('No position for '+n);
const xy=(k,lon,lat)=>{const {box:[a,b,c,d],w,h}=LAND[k];return [(lon-a)/(c-a)*w,(d-lat)/(d-b)*h].map(Math.round)};
// a colour and a shape for the group, a number for the topic
const mark=(g,x,y,n)=>{const r=15,s=`fill="${COLOUR[g]}" stroke="#fff" stroke-width="2.5"`;return [`<circle cx="${x}" cy="${y}" r="${r}" ${s}/>`,`<rect x="${x-14}" y="${y-14}" width="28" height="28" rx="3" ${s}/>`,`<path d="M${x} ${y-19}l19 19l-19 19l-19 -19z" ${s}/>`,`<path d="M${x-17} ${y-9}l17 -10l17 10v18l-17 10l-17 -10z" ${s}/>`][g]+(n?`<text x="${x}" y="${y+6.5}" text-anchor="middle" font-size="19" font-weight="700" fill="#fff">${n}</text>`:'')};
const name=(x,y,t,side,size=25)=>{const [dx,dy,a]=Array.isArray(side)?side:{r:[23,9,'start'],l:[-23,9,'end'],u:[0,-23,'middle'],d:[0,40,'middle']}[side];return `<text x="${x+dx}" y="${y+dy}" text-anchor="${a}" font-size="${size}" font-weight="700" class="n">${t}</text>`};
const frame=(k,names,extra,of={})=>{const {w,h,d}=LAND[k];return `<svg x="0" y="0" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#dfeaee"/><path d="${d}" fill="#d5e0c4" stroke="#7d9468" stroke-width="1.2"/>${extra}${names.map(n=>{const [x0,y0]=xy(k,...AT[n]),[ox,oy]=AT[n][3]||[0,0],x=x0+ox,y=y0+oy,g=setOf(n);return (ox&&k==='jam'?`<path d="M${x0} ${y0}L${x} ${y}" stroke="${COLOUR[g]}" stroke-width="3"/><circle cx="${x0}" cy="${y0}" r="4.5" fill="${COLOUR[g]}"/>`:'')+mark(g,x,y,SETS[g].indexOf(n)+1)+name(x,y,n+(of[n]?`, ${of[n]}`:''),AT[n][2])}).join('')}</svg>`};
const at=(x,y,s)=>`<g transform="translate(${x} ${y})">${s}</g>`;
const main=t=>{const box=(k,label)=>{const [a,b,c,d]=LAND[k].box,[x,y]=xy('main',a,d),[X,Y]=xy('main',c,b),p=k==='bar'?6:0;return `<rect x="${x-p}" y="${y-p}" width="${X-x+2*p}" height="${Y-y+2*p}" fill="none" stroke="#1f2a1f" stroke-width="2.5" stroke-dasharray="6 4"/><text x="${k==='bar'?X+14:(x+X)/2}" y="${k==='bar'?Y+4:Y+30}" text-anchor="${k==='bar'?'start':'middle'}" font-size="25" font-weight="700" class="n">${label}</text>`};
  return frame('main',SETS.flat().filter(n=>!JAM.includes(n)&&!BAR.includes(n)),Object.entries(t.land).map(([n,p])=>{const [x,y]=xy('main',...p);return `<text x="${x}" y="${y}" text-anchor="middle" font-size="21" font-style="italic" class="n">${n}</text>`}).join('')+box('jam',t.jam)+box('bar',t.bar),t.of)};
const head=s=>`<text x="14" y="32" font-size="25" font-weight="700" class="n">${s}</text>`;
const map=l=>{const t=T[l],M=LAND.main.h,J=LAND.jam,B=LAND.bar,y=M+20,L=y+J.h+22,[kx,ky]=xy('jam',-76.793,17.971);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 ${L+160}" role="img" lang="${l}" font-family="Noto Sans,Segoe UI,Helvetica,Arial,sans-serif" fill="#1f2a1f"><title>${t.title}</title><style>.n{paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round}</style><rect width="1000" height="${L+160}" fill="#faf6ea"/>${main(t)}
${at(0,y,frame('jam',JAM,`<rect x="${kx-9}" y="${ky-9}" width="18" height="18" fill="#1f2a1f" stroke="#fff" stroke-width="2"/>${name(kx,ky,t.hub,'u',23)}`)+head(t.zoomJ))}${at(1000-B.w,y,frame('bar',BAR,'')+head(t.zoomB))}
${t.sets.map((s,i)=>at(20+(i%2)*490,L+22+Math.floor(i/2)*44,mark(i,8,0)+`<text x="40" y="9" font-size="25" font-weight="700">${s}</text>`)).join('')}
<text x="12" y="${L+130}" font-size="23">${t.topics.map((s,i)=>`<tspan font-weight="700">${i+1}</tspan> ${s}`).join(' &#160; ')}</text></svg>\n`};
const card=l=>{const [k,t1,s,q,end]=T[l].card;return `<!DOCTYPE html><html lang="${l}"><head><meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;display:flex;font-family:"Noto Sans",sans-serif;background:#f7f4ec;color:#1f2a1f}
.l{width:370px;background:#2f6b3a;color:#fff;padding:40px 32px}.l img{width:68px;vertical-align:middle;margin-right:14px}.l b{font-size:24px;display:inline-block;width:180px;vertical-align:middle;line-height:1.35}.l p{font-size:23px;margin:0}.l h1{font:700 44px/1.15 "Noto Serif",serif;margin:14px 0 20px}.k{margin-top:90px!important}
.r{flex:1;padding:24px 26px}.r>svg{width:100%;height:470px;border-radius:12px;display:block}.r p{margin:14px 0 0;font-size:20px;line-height:1.35}.e{color:#2f6b3a;font-weight:700;margin-top:6px!important}.n{paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round}</style></head><body>
<div class="l"><img src="${pathToFileURL(join(ROOT,'icon.svg'))}" alt=""><b>What Nature Teaches</b><p class="k">${k}</p><h1>${t1}</h1><p>${s}</p></div><div class="r"><svg viewBox="0 0 1000 ${LAND.main.h}">${main(T[l])}</svg><p>${q}</p><p class="e">${end}</p></div></body></html>`};
const tmp=mkdtempSync(join(tmpdir(),'twenty-'));
try{for(const l of ['en','fr']){const to=join(ROOT,`img/kingston-twenty-places${l==='en'?'':'.fr'}`);writeFileSync(to+'.svg',map(l));const f=join(tmp,'p.html');writeFileSync(f,card(l));
  execFileSync('google-chrome',['--headless=new','--disable-gpu','--hide-scrollbars','--allow-file-access-from-files',`--user-data-dir=${join(tmp,'c')}`,'--window-size=1200,630',`--screenshot=${to}.png`,pathToFileURL(f).href],{stdio:'ignore'})}
}finally{rmSync(tmp,{recursive:true,force:true})}
console.log('Two maps and two pictures made');
