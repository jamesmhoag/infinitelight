const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/Surface_Map_HUB.html',{waitUntil:'load'});await p.waitForTimeout(6000);
const r=await p.evaluate(()=>{for(let n=ringMax()+1;n<=5;n++)addRing(n);pQ=-1;pR=0;
 completeCaptureForCell(K(2,0),'bright');completeCaptureForCell(K(3,0),'dark');completeCaptureForCell(K(4,0),'dark');completeCaptureForCell(K(5,0),'bright');
 const a=[2,3,4,5].map(q=>cells[K(q,0)].kind);
 completeCaptureForCell(K(0,3),'dark');completeCaptureForCell(K(0,4),'bright');completeCaptureForCell(K(0,5),'dark');const b2=[3,4,5].map(r=>cells[K(0,r)].kind);
 const w1=(pQ=1,pR=0,cellRing(pQ,pR));const dock=docked();pQ=3;pR=-1;const far=docked();
 return {a,b2,dock,far,ev:[...evAsked]};});console.log(r,errs);await b.close();})();
