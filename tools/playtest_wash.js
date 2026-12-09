const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1500,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/Surface_Map_HUB.html',{waitUntil:'load'});await p.waitForTimeout(6000);
const a=await p.evaluate(()=>{washUp([{n:2,kind:'bright'},{n:1,kind:'dark'},{n:3,kind:'rift'},{n:1,kind:'bright'}]);const f=Object.keys(cells).filter(k=>cells[k].flot).map(k=>k+':'+JSON.stringify(cells[k].flot));return {f,inv:JSON.stringify(inv)};});
console.log(a);await p.waitForTimeout(1500);await p.screenshot({path:'wash1.png'});
const b2=await p.evaluate(()=>{const W=pond.filter(d=>d.flot&&d.good.wash);W.forEach(d=>openLakeGood(d));return W.length;});await p.waitForTimeout(2500);
console.log('opened',b2,await p.evaluate(()=>JSON.stringify(inv)));
const c=await p.evaluate(()=>{washUp([{n:1,kind:'dark'}]);const n0=Object.keys(cells).filter(k=>cells[k].flot&&cells[k].flot.wash).length;clock=12;washFade();return [n0,Object.keys(cells).filter(k=>cells[k].flot&&cells[k].flot.wash).length];});
console.log('fade',c,errs);await b.close();})();
