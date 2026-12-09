const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1300,height:850}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('hub:'+e.message));
await p.goto('http://localhost:8765/Surface_Map_HUB.html',{waitUntil:'load'});
await p.waitForFunction(()=>window.nebReady&&typeof phase!=='undefined'&&phase==='move',null,{timeout:60000}).catch(()=>{});
console.log(await p.evaluate(()=>JSON.stringify({phase,clock,day,pQ,pR,v:(cells[K(pQ,pR)]||{}).v,inv})));
await p.evaluate(()=>{const n=getMoves();if(!(cells[K(pQ,pR)]||{}).v&&n.length)doMove(...n[0]);});await p.waitForTimeout(2500);
await p.evaluate(()=>doCapture());await p.waitForTimeout(4000);
const f=p.frames().find(x=>/chromatic_nebula/.test(x.url()));f&&f.page()&&0;
const fr=p.frames().find(x=>/chromatic_nebula/.test(x.url()));
await fr.evaluate(()=>{try{speedMult=8;setPauseTarget(8,performance.now());}catch(e){}});
const box=await (await fr.frameElement()).boundingBox();console.log('box',JSON.stringify(box));
const t0=Date.now();let it=0;
while(Date.now()-t0<170000){it++;
  const st=await fr.evaluate((it)=>{const now=performance.now();for(let j=0;j<8;j++){if(!window._DI||it%10==0){window._DI=[];for(let i=0;i<dormant.length;i++)if(dormant[i])_DI.push(i);}let x,y;if(_DI.length){const i=_DI[Math.floor(Math.random()*_DI.length)];x=(i%GW+0.5)*PIXEL_SIZE;y=(Math.floor(i/GW)+0.5)*PIXEL_SIZE;}else{x=Math.random()*W;y=Math.random()*H;}try{activateAt(x,y,now);}catch(e){return 'E'+e.message}}return JSON.stringify({cl:levelCleared,act:active.length,dorm:dormantCount,tally:surfaceTally,b:inventory.bright,d:inventory.dim,sp:speedMult,paused:isPaused});},it);
  if(it%20==0)console.log(Math.round((Date.now()-t0)/1000),st);if(st[0]==='E'){console.log(st);break;}if(JSON.parse(st).cl)break;
  await p.waitForTimeout(150);}
await p.waitForTimeout(5000);
console.log('end',await fr.evaluate(()=>JSON.stringify({cl:levelCleared,tally:surfaceTally,ev:surfaceEv,tl:Object.keys(surfaceTL).length,m:surfaceTL.m,inv:inventory})));
console.log('hub',await p.evaluate(()=>JSON.stringify({phase,clock,inv,jl:(window._jlog||window.jlog||[]).slice(-3)})));
console.log('errs',errs.slice(0,5));await b.close();})();
