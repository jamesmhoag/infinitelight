// logic check: anchor through Midnight; clock times refused by catalogue; the fuse forms the Dark Remnant (not a playtest)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/Surface_Map_HUB.html',{waitUntil:'load'});await p.waitForTimeout(7000);
const a=await p.evaluate(()=>{for(let n=ringMax()+1;n<=4;n++)addRing(n);const o=cells[K(pQ,pR)];if(o)o.isP=false;pQ=3;pR=-1;cells[K(3,-1)].isP=true;window.anchored=()=>true;
 const pool0=pool;pendingEnd={how:'midnight',n:0,win:false,toys:{},fl:[],spill:spillOf(),sing:0,lost:[]};finishDay();return {pos:[pQ,pR],rings:ringMax(),clock,pool0,pool,cells:Object.keys(cells).length};});console.log('anchor',a);
const c=await p.evaluate(()=>{const it=shopItem('noon');const u=shopUI;shopUI={id:'clock',rank:3,cat:true};const c0=clock;let said='';const f=window.feed;window.feed=(x,y)=>{said=y;};shopBuy(it);window.feed=f;shopUI=u;return {said,clock:c0};});console.log('clock order',c);
console.log(errs);await b.close();})();
