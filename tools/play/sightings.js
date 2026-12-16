// A dive's sightings log (bot.js SIGHT=<file>.jsonl) as a readable table: node tools/play/sightings.js <file.jsonl> [out.txt]
const fs=require('fs'),[f,o]=process.argv.slice(2),L=fs.readFileSync(f,'utf8').trim().split('\n').map(JSON.parse);
const out=[`Sightings: ${require('path').basename(f)}  (t = seconds into the dive)`,'','     t  event      id     kind                 fx      mass  energy relic  purse'];
for(const e of L){if(e.ev==='end'||e.ev==='purse')continue;out.push([String(e.t).padStart(6),e.ev.padEnd(10),String(e.id??'').padStart(5),(e.kind+(e.was?' (was '+e.was+')':'')+(e.shop?' '+e.shop:'')).padEnd(20),String(e.fx||'').padEnd(7),String(e.mass??'').padStart(5),String(e.energy??'').padStart(7),e.relic?'  yes':'     ',e.purse?'  '+JSON.stringify(e.purse):''].join(' '));}
const end=L.find(e=>e.ev==='end');if(end)out.push('','TOTALS seen      '+JSON.stringify(end.seen),'       collected '+JSON.stringify(end.collected),'       gone otherwise (merged, became a Point, burnt out, collapsed) '+JSON.stringify(end.gone),'       purse gained '+JSON.stringify(end.gained));
o?fs.writeFileSync(o,out.join('\n')):console.log(out.join('\n'));
