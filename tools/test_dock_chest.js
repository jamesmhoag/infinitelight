const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/chromatic_nebula.html',{waitUntil:'load'});await p.waitForTimeout(6000);
const kinds=async g=>p.evaluate(g=>{dockGroup=g;updateInventoryUI();return [...document.querySelectorAll('#inventoryPanel .slot[data-kind]')].map(e=>e.dataset.kind).join(',');},g);
console.log('home:',await kinds('home'));console.log('chest:',await kinds('chest'));
await p.evaluate(()=>{addInventory('bright',5);addInventory('magnetic',1);});console.log('chest after collecting bright + magnetic:',await kinds('chest'));console.log('dim cap',await p.evaluate(()=>invMaxFor('dim')),errs);await b.close();})();
