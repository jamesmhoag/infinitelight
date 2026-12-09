const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1300,height:850}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{try{if(!sessionStorage.getItem('x')){localStorage.clear();localStorage.setItem('il_name_v1','Tester');sessionStorage.setItem('x',1);}}catch(e){}});
await p.goto('http://localhost:8765/Surface_Map_HUB.html',{waitUntil:'load'});
await p.waitForFunction(()=>typeof nebReady!=='undefined'&&nebReady&&phase==='move',null,{timeout:60000});await p.waitForTimeout(3000);
await p.evaluate(()=>{const n=document.getElementById('nameAsk');if(n)n.classList.remove('show');if(currentView==='overlay'){currentView='map';showNeb(false);}T.mapSleepStepMs=40;T.mapCollapseMs=200;T.jnNightly=0;});
const R={};
// 1. plant: a dark clear beside, a seed, five scraps of paper, then midnight
R.plant=await p.evaluate(()=>{const nb=neighbors(pQ,pR).map(([q,r])=>K(q,r)).filter(k=>cells[k]&&!cells[k].isVoid);const k=nb[0];testHex(k,'dark');seeds=1;const ok=seedOK(k);plantSeed(k);for(let i=0;i<5;i++)trashGot('paper');let fed=0;for(let i=0;i<5;i++){if(trashOK(k)){trashAt(k);fed++;}}return {k,seedOK:ok,fed,plant:plants[k],bloomNeed:plantBloom()};});
// 2. constellation: three bright clears, weaves
R.const=await p.evaluate(()=>{const ks=ring(3).map(([q,r])=>K(q,r)).filter(k=>cells[k]).slice(0,3);ks.forEach(k=>testHex(k,'bright'));inv.weave=5;neb({cmd:'award',kind:'weave',n:5});weaveSel=ks.slice();let err=null;try{makeConstellation('prism');}catch(e){err=e.message}return {made:constel.length,err,keys:ks};});
// 3. crossing: a bright clear in the way, with and without shoes
R.cross=await p.evaluate(()=>{const before=getMoves().length;const nb=neighbors(pQ,pR).map(([q,r])=>K(q,r)).filter(k=>cells[k]&&!cells[k].cap&&!cells[k].isVoid&&!plants[k]);nb.forEach(k=>testHex(k,'bright'));const blocked=getMoves().length;disc.add('up:shoes');const withShoes=getMoves().length;disc.delete('up:shoes');return {before,blocked,withShoes,crossGear:T.mapCrossGear};});
await p.waitForTimeout(1500);
// 4. end the day: does the plant bloom, is a flower kept?
await p.evaluate(()=>{timeShift(24);showTurn();rest();});await p.waitForTimeout(12000);
R.after=await p.evaluate(()=>({plantsLeft:Object.keys(plants).length,day,lastFlowers,dayLog:dayLog.slice(-1),inv:{dim:inv.dim,bright:inv.bright,weave:inv.weave,prism:inv.prism},jl:jlog.filter(e=>/bloom|feed|seed|ring/.test(e.k)).map(e=>e.k+(e.picked!=null?':'+e.picked:''))}));
console.log(JSON.stringify(R,null,1));console.log('errs',errs.slice(0,4));await b.close();})();
