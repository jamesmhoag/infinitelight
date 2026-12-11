const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:850}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/Surface_Map_HUB.html',{waitUntil:'load'});await p.waitForTimeout(6000);
const r=await p.evaluate(()=>{for(let n=ringMax()+1;n<=6;n++)addRing(n);const st=()=>Object.keys(cells).filter(k=>cells[k].rift).sort().join(' ');pQ=0;pR=1;
 riftCell(K(4,0),0);riftCell(K(4,-4),0);const a=st(); // same circle 3, in line along r? (3,0)->(3,-3) along dir (0,-1): between (3,-1),(3,-2)
 return {a,ev:[...evAsked]};});console.log(r);
const r2=await p.evaluate(()=>{const st=()=>Object.keys(cells).filter(k=>cells[k].rift).length;const n0=st();pQ=2;pR=2;riftCell(K(-6,2),0);riftCell(K(-3,2),0);const mid=st();riftCell(K(-6,5),0);const inside=[K(-5,3)].map(k=>cells[k]&&cells[k].rift);return {n0,mid,n1:st(),inside,ev:[...evAsked]};});console.log(r2);
await p.screenshot({path:'tear.png'});console.log(errs);await b.close();})();
