// Game speed starts locked at normal time (the pause and the other speeds are BRiGHT IDEAS upgrades); XACT change pays exotics by the lot
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/chromatic_nebula.html',{waitUntil:'load'});await p.waitForTimeout(6000);
const r=await p.evaluate(()=>{const o={ladder:speedLadder(),pause:canPause()};cycleSpeedCtl();o.afterClick=[speedMult,isPaused];wheelSpeedStep&&wheelSpeedStep(1);o.afterWheel=[speedMult,isPaused];
  toggleGameMenu();o.menuPaused=isPaused;toggleGameMenu();o.menuClosed=isPaused;
  o.lots=SHOP_ITEMS.filter(i=>/^xs_(magnetic|dim)_/.test(i.id)).map(i=>i.id+'='+xactGets(i,runState));o.dark=T.darkMass;o.rift=runT('riftMass');return o;});
console.log(JSON.stringify(r));console.log(errs);await b.close();})();
