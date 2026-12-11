// logic check of zones, drinks, anchor, clock orders (not a playtest)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200));});
await p.goto('http://localhost:8765/Surface_Map_HUB.html',{waitUntil:'load'});await p.waitForTimeout(7000);
p.on('console',m=>{if(/^Z[TM]/.test(m.text()))console.log(m.text());});const fr0=p.frames().find(f=>/chromatic_nebula/.test(f.url()));await fr0.evaluate(()=>{const w=(n,f)=>{const o=window[n];window[n]=function(...a){console.log('ZT '+n+' in');const r=o.apply(this,a);console.log('ZT '+n+' out');return r;};};['buildApply','restoreSession','zoneFuse','toggleInvertMode','rebuildGlassList','updateInventoryUI','hubPost'].forEach(n=>{try{w(n)}catch(e){}});let c=0;setInterval(()=>console.log('ZM '+Math.round(performance.memory.usedJSHeapSize/1e6)+'MB act '+active.length+' bh '+!!blackHole+' fr '+(window._fc=(window._fc||0))),500);const raf=window.requestAnimationFrame;});
const cdp=await p.context().newCDPSession(p);await cdp.send('Debugger.enable');
await fr0.evaluate(()=>{T.zoneFuse=5;});
const r=await p.evaluate(()=>{for(let n=ringMax()+1;n<=4;n++)addRing(n);const o=cells[K(pQ,pR)];if(o)o.isP=false;pQ=2;pR=-1;cells[K(2,-1)].isP=true;
 for(const k of [K(3,-1),K(1,1),K(1,-2)])completeCaptureForCell(k,'bright');disc.add('up:zones');inv.prism=2;inv.weave=9;
 weaveSel=[K(3,-1),K(1,1),K(1,-2)];const ins=zoneInside(weaveSel);makeConstellation('prism');return {ins,zone:zone&&{kind:zone.kind,n:zone.keys.length,level:zone.level},view:currentView};});
console.log(r);await p.waitForTimeout(2500);await p.waitForTimeout(3500);
const st=await p.evaluate(()=>({view:currentView,zone:!!zone}));console.log(st);
const fr=p.frames().find(f=>/chromatic_nebula/.test(f.url()));for(let i=0;i<40;i++){await p.waitForTimeout(5000);const a=await Promise.race([p.evaluate(()=>({zone:!!zone,view:currentView})),new Promise(r=>setTimeout(()=>r('hung'),15000))]);const b=await Promise.race([fr.evaluate(()=>({bh:!!blackHole,cl:levelCleared,fuse:JSON.stringify(ZFUSE)})),new Promise(r=>setTimeout(()=>r('hung'),15000))]);console.log(i*5+'s',JSON.stringify(a),JSON.stringify(b));if(!a.zone)break;}
const kinds=await p.evaluate(()=>Object.values(cells).filter(c=>c.cap).map(c=>c.kind).join(','));console.log('caps',kinds);
console.log(errs.filter(e=>!/fonts|ERR_|403/.test(e)));await b.close();})();
