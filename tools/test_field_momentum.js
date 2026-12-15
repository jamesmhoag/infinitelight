const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/chromatic_nebula.html?build=1',{waitUntil:'load'});await p.waitForTimeout(6000);await p.evaluate(()=>buildPlay());await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{const now=performance.now();const a=createRemnantAt(300,300,'white'),b2=createRemnantAt(800,500,'brown');if(!a||!b2)return 'no remnant';
 if(!active.includes(a))active.push(a);if(!active.includes(b2))active.push(b2);a.vx=0.8;a.vy=0.3;b2.vx=0;b2.vy=0;inventory.bright=999;inventory.dim=999;
 const ok1=placeField('bright',a.x,a.y,now),ok2=placeField('dim',b2.x,b2.y,now);window._F=placedFields.map(h=>({id:h.id,x:h.x,y:h.y}));return {ok1,ok2,F:_F,max:T.maxBrightFields};});
console.log('placed',JSON.stringify(r));await p.waitForTimeout(4000);
console.log('later',JSON.stringify(await p.evaluate(()=>placedFields.map(h=>({id:h.id,x:Math.round(h.x),y:Math.round(h.y),vx:h.body&&+h.body.vx.toFixed(2)})))),errs);await b.close();})();
