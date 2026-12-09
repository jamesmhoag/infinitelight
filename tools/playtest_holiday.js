// Plays a holiday on the real Surface Map: real moves, water, shops, prices, rings, plants; dives are resolved at a given yield (gems per unit of hex value)
const {chromium}=require('playwright');const Y=+process.argv[2]||20,DAYS=+process.argv[3]||6,OUT=process.argv[4]||'hol.json';
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1300,height:850}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{try{if(!sessionStorage.getItem('x')){localStorage.clear();localStorage.setItem('il_name_v1','Tester');sessionStorage.setItem('x',1);}}catch(e){}});
await p.goto('http://localhost:8765/Surface_Map_HUB.html',{waitUntil:'load'});
await p.waitForFunction(()=>typeof nebReady!=='undefined'&&nebReady&&phase==='move',null,{timeout:60000});await p.waitForTimeout(3000);
await p.evaluate(()=>{const n=document.getElementById('nameAsk');if(n)n.classList.remove('show');if(currentView==='overlay'){currentView='map';showNeb(false);}});
await p.evaluate(()=>{T.mapSleepStepMs=40;T.mapCollapseMs=200;T.jnNightly=0;});
const log=[];let lastDay=0,guard=0;
while(guard++<3000){
  const st=await p.evaluate(()=>({day,clock,phase,asleep:!!asleep,inv:Object.assign({},inv),dry:dry(),tired:tired(),here:K(pQ,pR)}));
  if(st.day>DAYS)break;
  if(st.phase==='collapse'||st.asleep){await p.waitForTimeout(150);continue;}
  await p.evaluate(()=>{if(currentView==='overlay'){currentView='map';showNeb(false);evPump&&evPump();}if(shopUI)closeShop();const r=document.getElementById('day-report');if(r&&r.classList.contains('show'))closeDayReport();});
  if(st.phase==='gameover'){log.push({day:st.day,clock:st.clock,act:'gameover'});break;}
  const r=await p.evaluate((Y)=>{const out=[];const k=K(pQ,pR),c=cells[k];
    // 1. shops in reach: buy by plan
    const want=[['water',1],['act5',1],['chest_bright',1],['xb_magnetic_100',1],['swoop',1],['trashcan',1],['seed',1],['anchor',1],['fridge',1],['act15',1],['shoes',1],['bowtie',1],['wakecall',1],['weave',1],['alarm',1],['drone',1]];window._bought=window._bought||{};
    for(const s of shopList()){if(!s.lit||!shopHere(s.key))continue;const items=SHOP_ITEMS.filter(i=>i.shop===s.id);
      for(const[id,n]of want){const it=items.find(i=>i.id===id);if(!it)continue;if(id==='water'&&drinks>2)continue;if(id!=='water'&&(_bought[id]||disc.has('up:'+id)||(id==='seed'&&seeds>0)))continue;const pr=shopPrice(it,run),cur=it.cur;if((inv[cur]||0)>=pr){_bought[id]=1;shopBuy(it);out.push('buy '+id+' '+pr+' '+cur);}else if(!_bought['w_'+id]){_bought['w_'+id]=1;out.push('want '+id+' '+pr+' '+cur+' have '+(inv[cur]||0));}}}
    // 2. plant a seed on a dark clear beside
    if(seeds>0)for(const kk in cells)if(seedOK(kk)){plantSeed(kk);out.push('plant '+kk);break;}
    // 3. dive here
    if(c&&!c.cap&&!c.isVoid&&c.v>0&&phase==='move'){const r1=cellRing(c.q,c.r)===1,dark=r1&&day===2?true:r1&&day===1?false:Math.random()<0.18,v=c.v,br=dark?0:Math.round(v*Y),dm=dark?0:Math.round(v*Y*4);jot('dive',{ring:cellRing(c.q,c.r),v:+v.toFixed(2)});
      completeCaptureForCell(k,dark?'dark':'bright',{bright:br,dim:dm},{pigment:300},null);if(br)neb({cmd:'award',kind:'bright',n:br});if(dm)neb({cmd:'award',kind:'dim',n:dm});if(phase==='captured')phase='move';out.push((dark?'dark':'clear')+' v'+v.toFixed(2)+' +'+br);return out;}
    // 4. move: ring 1 unfinished first (a bright ring), else nearest open hex with value
    const M=getMoves();if(!M.length||dry()||tired()){if(canRest()){rest();out.push('rest'+(dry()?' (dry)':''));}else out.push('stuck');return out;}
    const shopK=Object.keys(cells).filter(x=>cells[x].shop&&['bright','dim','magnetic','pulsing','neutron','hull'].includes(cells[x].shop.id)),score=m=>{const t=cells[K(m.q,m.r)];const nearShop=shopK.length?Math.min(...shopK.map(x=>dist(m.q,m.r,cells[x].q,cells[x].r))):9;return (t.cap?50:0)+cellRing(m.q,m.r)*3-(t.v||0)+nearShop*4;};M.sort((a,b)=>score(a)-score(b));doMove(M[0].q,M[0].r);out.push('move '+M[0].q+','+M[0].r+' r'+cellRing(M[0].q,M[0].r));return out;},Y);
  log.push({day:st.day,clock:st.clock,inv:st.inv,acts:r});if(r.some(a=>/buy|want|plant|clear|dark|rest/.test(a)))console.log(st.day,st.clock,st.inv.bright,st.inv.dim,JSON.stringify(r));await p.waitForTimeout(r.some(a=>/buy|rest/.test(a))?900:200);
}
const fin=await p.evaluate(()=>({day,dayLog,shops:shopList().map(s=>s.id+(s.lit?'*':'')),inv,seeds,plants:Object.keys(plants).length,disc:[...disc].filter(d=>/^up:/.test(d)),jlog:jlog.length,col:dayCnt.col}));
const fs=require('fs');const fr=p.frames().find(x=>/chromatic_nebula/.test(x.url()));const jd=fr?await fr.evaluate(()=>runState.jd||{}):{};fs.writeFileSync(OUT,JSON.stringify({log,fin,errs,jlog:await p.evaluate(()=>jlog),jd}));
console.log(JSON.stringify(fin).slice(0,1500));console.log('errs',errs.slice(0,4));await b.close();})();
