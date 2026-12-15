// A Point held (nothing shining) is mopped: its life drains faster, its mass and energy stay as they were
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/chromatic_nebula.html?build=1',{waitUntil:'load'});await p.waitForTimeout(6000);await p.evaluate(()=>buildPlay());await p.waitForTimeout(1000);
const info=await p.evaluate(()=>{for(let i=0;i<dormant.length;i++)dormant[i]=null;dormantCount=0;active.length=0;const a=makeMaxBrightPoint(300,400,0,0,performance.now()),c=makeMaxBrightPoint(900,400,0,0,performance.now());active.push(a,c);window._a=a;window._c=c;
  const r=wrap.getBoundingClientRect();return{x:r.left+300,y:r.top+400,mass:Math.round(a.mass),half:T.darkMass/2,risk:riskOf(a)};});
console.log('fused point mass',info.mass,'= half the Dark Remnant mass',info.half,'risk',info.risk,'(1 = WARNING)');
const rd=()=>p.evaluate(()=>[_a.mass,_a.energy,_a.lifespan,_c.lifespan].map(v=>+(+v).toFixed(2)));const r0=await rd();
await p.mouse.move(info.x,info.y);await p.mouse.down();await p.waitForTimeout(2500);const r1=await rd();await p.mouse.up();
console.log('before [mass, energy, life held, life not held]',r0);console.log('after 2.5 s held',r1);
console.log('held life drained',(r0[2]-r1[2]).toFixed(0),'ms; the other',(r0[3]-r1[3]).toFixed(0),'ms; mass and energy',r0[0]===r1[0]&&r0[1]===r1[1]?'unchanged':'CHANGED');
console.log(errs);await b.close();})();
