// Renders each simulated holiday through the real Journal and writes it out as a manuscript (pages, headings, paragraphs, margin notes, figures, records); optional screenshots
const {chromium}=require('playwright'),fs=require('fs');const[,,scenF,outDir,shots]=process.argv;
(async()=>{const S=JSON.parse(fs.readFileSync(scenF,'utf8'));const b=await chromium.launch();
 for(const sc of S){const p=await b.newPage({viewport:{width:1500,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto('http://localhost:8765/chromatic_nebula.html',{waitUntil:'load'});await p.waitForTimeout(3500);
  const md=await p.evaluate(sc=>{T.inkCharMs=1;T.inkSketchMs=200;_jlog=sc.jlog;runState.jd=sc.jd;const P=journalPages().filter(q=>q.ch==='days');let o='',n=0;
    for(const q of P){if(q.k==='chap'||q.k==='blank'||q.k==='skip')continue;n++;
      if(q.it){o+=`\n## [p${n}] ${q.n}\n`;for(const x of q.it){if(x.skq)o+=`  [FIG ${x.skq.fig}: ${x.skq.k} — ${x.skq.cap} | labels: ${(x.skq.lb||[]).filter(Boolean).join(' / ')}]\n`;o+=(x.cls==='jnb'?'  N.B. ':'')+x.t+'\n';}if(q.rec&&q.rec.length)o+='  {record: '+q.rec.join(' | ')+'}\n';}
      else o+=`\n## [p${n}] (card page: ${q.n})\n`;}
    return o;},sc);
  fs.writeFileSync(`${outDir}/${sc.name}.md`,`# ${sc.name}\n${md}\n${errs.length?'ERRORS:\n'+errs.join('\n'):''}`);
  if(shots){await p.evaluate(()=>{openRules('guide');_jGo=6;rulesRender();});await p.waitForTimeout(5000);await p.screenshot({path:`${outDir}/${sc.name}.png`});}
  await p.close();}
 await b.close();})();
