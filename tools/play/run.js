// A whole game played by mouse and keys (?sense=1 to read the map, the shops and the surface as data):
// dive, play the surface to a clear, come up, sail, shop, rest, day after day. Goal: own everything the shops sell for good.
// Run (game served on :8765): node tools/play/run.js [hours]   env VW/VH window size, LOG=<file> progress log, SHOTS=<dir>
const start=require('./start.js'),playSurface=require('./bot.js'),fs=require('fs');
const VH=+(process.env.VH||800),HOURS=+(process.argv[2]||2),LOG=process.env.LOG||'',SHOTS=process.env.SHOTS||'';
// what to buy first (the rest: cheapest first). Money first: room for Bright, then what makes each Bright worth more, then more shine and speed.
const FIRST=['act5','strainer','mesh','fence','chest_bright','proc_bright','swoop','hoop1','chest_bright2','act15','spd2','proc_magnetic','proc_neutron','proc_pulsing','chest_bright3','act30','spd8','proc_relic','spd0'];
(async()=>{
  const V0=Date.now(),c=await start(),{p,sleep}=c,t0=Date.now(); // V0: the video's start (the browser opens inside start)
  const say=m=>{const l=`${new Date().toISOString().slice(11,19)} +${((Date.now()-t0)/60000).toFixed(1)}m v${Math.round((Date.now()-V0)/1000)}s ${m}`;console.log(l);if(LOG)fs.appendFileSync(LOG,l+'\n');};
  const M=()=>p.evaluate(()=>{const s=mapSense();delete s.screen;return s;}),scr=k=>p.evaluate(k=>mapSense().screen(k),k);
  const cat=()=>p.evaluate(()=>mapCatalog());
  const click=async(x,y,o)=>{if(Number.isFinite(x)&&Number.isFinite(y))await p.mouse.click(x,y,o);};
  const boxC=b=>[b[0]+b[2]/2,b[1]+b[3]/2];
  const C0=await cat(),ONCE=C0.filter(i=>i.once),onceN=ONCE.length;
  const progress=async m=>{const C=await cat(),own=C.filter(i=>i.once&&i.own);const by={};for(const i of C.filter(i=>i.once)){by[i.shop]=by[i.shop]||[0,0];by[i.shop][1]++;if(i.own)by[i.shop][0]++;}
    return `owned ${own.length}/${onceN} · `+Object.entries(by).map(([k,v])=>k+' '+v[0]+'/'+v[1]).join(' ');};
  let dived={},dayV={},dives=0,clears={bright:0,dark:0},lastDay=0,lastInv='',boughtLog=[],stuck=0,lastSig='';
  say(`start · ${onceN} things to own for good`);
  while(Date.now()-t0<HOURS*3600e3){
    let m=await M();
    if(m.view==='overlay'){const f=p.frames().find(f=>/chromatic_nebula/.test(f.url()));const cards=f&&await f.$$('.ev-draw .mtg');if(cards&&cards.length){const T=await Promise.all(cards.map(c=>c.innerText()));const i=Math.max(0,T.findIndex(t=>/change comes up short/i.test(t)));say(`singularity dealt: ${T.map(t=>t.split('\n').pop()).join(' | ')} → picked ${i+1}`);await cards[i].click();await sleep(1500);continue;}} // a Dark Remnant's collapse deals singularities the next morning: pick the one that hurts least (short change: the bot seldom sells)
    const sig=[m.view,m.day,m.clock,m.phase,m.buoy+'',m.shop&&m.shop.id].join('|');stuck=sig===lastSig?stuck+1:0;lastSig=sig;
    if(stuck>25){say('stuck: '+sig+(m.shop?' (in '+m.shop.id+')':''));if(SHOTS)await p.screenshot({path:`${SHOTS}/stuck_${Date.now()}.png`});await p.keyboard.press('Escape');await sleep(800);await p.mouse.click(5,VH/2);stuck=0;}
    if(m.day!==lastDay){lastDay=m.day;say(`DAY ${m.day} · ${await progress(m)} · purse ${JSON.stringify(m.inv)}`);}
    if(m.ended){say('the run has ended: '+m.phase);break;}
    if(m.view==='level'){ // under: play it to a clear, then wait to be back on the map
      dives++;dived[m.day]=(dived[m.day]||0)+1;const cell=m.buoy+'',DN=(()=>{const f=require('path').dirname(LOG||'.')+'/dive_count',n=(+(fs.existsSync(f)&&fs.readFileSync(f,'utf8'))||0)+1;fs.writeFileSync(f,String(n));return n;})();{const hc=m.cells.find(x=>x.q===m.buoy[0]&&x.r===m.buoy[1]);say(`DIVE ${DN} (session dive #${dives}) at ${cell} (day ${m.day}, ${m.clock}:00, hex value ${hc?hc.v:'?'} of the day's best ${dayV[m.day]||'?'})`);}
      if(LOG)process.env.SIGHT=require('path').dirname(LOG)+`/dive${DN}_day${m.day}_${cell.replace(',','_')}.jsonl`; // what the bot saw and collected, line by line
      const st=await playSurface(c,Number(process.env.DIVE_SECS||1500),0,'');
      say(`  surface: ${st.cleared?'cleared '+JSON.stringify(st.clear):'not cleared'} · shines ${st.shines||0} (missed ${st.miss||0}) · points ${st.points} · taken ${st.collect} (${['white','brown','neutron','magnetic','pulsing'].map(k=>k+' '+(st[k]||0)).join(', ')})`);
      if(st.gaveUp){await p.keyboard.press('Escape');await sleep(800);const fr=p.frames().find(f=>/chromatic/.test(f.url()));const b=await fr.evaluate(()=>{const e=document.getElementById('gmMap');if(!e)return null;const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2];});if(b)await p.mouse.click(b[0],b[1]);for(let i=0;i<3;i++){await sleep(4000);if((await M()).view!=='level')break;say('    still under after leaving: Escape and Leave to the map again');await p.keyboard.press('Escape');await sleep(1000);const b2=await fr.evaluate(()=>{const e=document.getElementById('gmMap');if(!e)return null;const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2];});if(b2)await p.mouse.click(b2[0],b2[1]);} /* (session 60: the leave did not take and the same stuck surface was counted as 19 more dives) */say('  rose to the surface (left unfinished)');gaveUp.add(m.day+'|'+cell);}
      for(let i=0;i<60;i++){await sleep(1000);if(st.cleared&&i%5===1)await p.mouse.click(400,250,{button:'right'});m=await M();if(m.view!=='level')break;} // (a cleared surface: a right click goes back up)
      for(let i=0;i<10;i++){await sleep(1500);m=await M();if(JSON.stringify(m.inv)!==lastInv)break;}const inv=JSON.stringify(m.inv);if(inv!==lastInv){say(`  purse ${inv}`);lastInv=inv;} // (the purse reaches the map a moment after the clear)
      if(process.env.ONE_DIVE)break;continue;} // ONE_DIVE=1: stop after the dive (a video a dive, with VIDEO=<dir>)
    if(m.view==='overlay'||m.view==='cabin'||m.menu){await p.keyboard.press('Escape');await sleep(1500);continue;} // the Journal at a day's end, below deck, a menu: close it
    if(m.shop){await shopHere(m);continue;}
    if(m.phase==='collapse'||m.asleep){await sleep(2000);continue;}
    // shopping: beside main street (or a pop-up) and something wanted is affordable there
    const want=await wanted(m);
    const at=want.map(w=>m.shops.find(s=>s.id===w.shop&&s.lit&&s.here&&s.spot)).find(Boolean); // the shop of the most wanted thing that is open and beside you
    const hk=at&&at.key+'@'+(m.day*24+m.clock);if(at&&(shopTried.get(hk)||0)<3){shopTried.set(hk,(shopTried.get(hk)||0)+1); /* (up to 3 tries an hour: session 62 went into xact once, the shop never opened, and it dived without trading) */say(`  into ${at.id} for ${want.filter(w=>w.shop===at.id).map(w=>w.id).join(', ')} (wanted: ${want.slice(0,6).map(w=>w.id).join(', ')})`);await sleep(1500);const m1=await M(),a1=m1.shops.find(s=>s.id===at.id&&s.lit&&s.here&&s.spot);if(!a1||m1.clock!==m.clock||m1.view!==m.view){say(`    ${at.id} not opened: ${!a1?'its spot is gone':'the hour or view changed'}`);continue;} /* (the camera settles after a rest or a sail: the shop's spot is read again once it has, so the click lands on the shop and not on a hex, which would sail and spend 3 hours) */await click(...a1.spot);await sleep(1500);const m2=await M();if(m2.clock!==m.clock)say(`  that click sailed instead of opening ${at.id} (${m.clock}:00 → ${m2.clock}:00)`);else if(!m2.shop)say(`    the click on ${at.id} did not open it (view ${m2.view})`);continue;}
    const here=m.cells.find(x=>x.q===m.buoy[0]&&x.r===m.buoy[1]);
    const buy=want.filter(w=>!w.sell),shopFirst=buy.length&&m.shops.some(s=>s.lit&&buy.some(w=>w.shop===s.id)); // (a Dim or exotic sale is only made when already beside XACT: it never holds back a dive or steers a sail, which cost whole afternoons for 10 Bright) // something wanted is affordable and its shop is open: buy it before diving again (an upgrade bought now pays on every dive after)
    const reach=[here,...m.moves.map(k=>m.cells.find(x=>x.q===k[0]&&x.r===k[1]))].filter(x=>x&&!x.cap&&!x.rift&&!x.ice),nearBest=Math.max(0,...reach.map(x=>x.v));dayV[m.day]=Math.max(dayV[m.day]||0,nearBest);const thin=(dived[m.day]||0)>0&&nearBest<dayV[m.day]*(+process.env.VFRAC||0.35); // (measured on what is in reach today, and never before the day's first dive) // the day spreads the light thinner each time of day: once a hex holds under 35% of the day's best (15:00 at ~40% still took 65-107 things a dive; 18:00 at ~28% took ~34), a dive there is little; the night's rest brings a full day back
    const hd0=k=>(Math.abs(k[0])+Math.abs(k[1])+Math.abs(k[0]+k[1]))/2,home=m.moves.filter(k=>{const c=m.cells.find(x=>x.q===k[0]&&x.r===k[1]);return !(c&&c.shop)&&!m.shops.some(s=>s.hex&&s.hex.q===k[0]&&s.hex.r===k[1])&&!noSail.has(m.day+'|'+k);}).sort((a,b)=>hd0(a)-hd0(b))[0],goHome=async why=>{if(!(home&&hd0(home)<m.ring))return false;say(`  heading in to dock (${why}, ring ${m.ring}, ${m.clock}:00) via ${home.join(',')}`);const xy=await scr(home.join(','));await click(xy[0],xy[1]);await sleep(2500);const m2=await M();if(m2.buoy+''!==home+''){say(`    still at ${m2.buoy.join(',')}, not ${home.join(',')}; shop read ${m2.shop?m2.shop.id:'none'}: not sailed for again today`);noSail.add(m.day+'|'+home);await p.mouse.click(5,5,{button:'right'});await sleep(800);await p.keyboard.press('Escape');await sleep(800);}return true;}; /* (session 55: heading in clicked the same hex for 35 minutes without moving) */ // docked (ring 0-1) at Midnight nothing on the mounts goes overboard; further out each piece may (ring x 12%)
    const diveHere=here&&!here.cap&&here.v>0&&!gaveUp.has(m.day+'|'+m.buoy); // (a dive spends no hours: the hex sailed to is dived before heading in, even if the day has thinned it on the way)
    if(thin&&!diveHere&&!m.tired&&!shopFirst&&m.ring>1&&await goHome('to rest'))continue;
    // thin but no way in (a slide over cleared hexes): never rest out there; keep diving what is in reach until the late rule or 21:00 brings you in
    if(thin&&m.canRest&&!m.tired&&!shopFirst&&m.ring<=1){say(`rest early: hexes in reach are thin now (${nearBest} of the day's best ${dayV[m.day]}) at ${m.clock}:00`);await click(...boxC(m.restBox));await sleep(4000);continue;}
    if(here&&!here.cap&&here.v>0&&!m.tired&&!gaveUp.has(m.day+'|'+m.buoy)&&(!thin||m.ring>1)){await p.keyboard.press('Space');await sleep(6000);continue;} // the hex you float on is not yet cleared: over the side (a dive spends no hours, so a wanted buy never holds it back: it only steers the next sail)
    {const k=m.day+'|'+m.clock+'|'+m.buoy;if(noDive!==k){noDive=k;say(`    no dive at ${m.buoy} (${m.clock}:00): ${!here?'hex not on the map':JSON.stringify({v:here.v,cap:here.cap,tired:m.tired,gaveUp:gaveUp.has(m.day+'|'+m.buoy),shopFirst:!!shopFirst,thin,ring:m.ring,want:want.slice(0,3).map(w=>w.id)})}`);}} // (sails that passed hexes without diving them: why, from the game's own record)
    if(m.canRest&&(m.tired||m.dry||!m.moves.length)){say(`rest (${m.tired?'Midnight':m.dry?'out of water':'nowhere to go'}) at ${m.clock}:00${m.dry?' · water '+m.drinks+', weather '+await p.evaluate(()=>JSON.stringify(wx)):''}`);await click(...boxC(m.restBox));await sleep(4000);continue;}
    // sail: toward a shop that has what is wanted and is open, else to the richest uncleared hex in reach
    if(m.ring>1&&m.clock+3*m.ring>=21&&await goHome('late'))continue; // late: back beside the light before Midnight, a move to spare (day 18 left it no way in from ring 2 at 21:00: it slept out there and the Midnight wreck took a mount item)
    if(m.clock>=21&&m.ring<=1&&m.canRest&&!(here&&!here.cap&&here.v>0)){say(`rest docked beside the light at ${m.clock}:00`);await click(...boxC(m.restBox));await sleep(4000);continue;}
    const mv=pickMove(m,buy);
    if(mv){say(`  sail to ${mv.join(',')} (${m.clock}:00, ring ${m.ring})`);let xy=await scr(mv.join(','));for(let i=0;i<10;i++){await sleep(300);const x2=await scr(mv.join(','));if(Math.hypot(x2[0]-xy[0],x2[1]-xy[1])<2){xy=x2;break;}xy=x2;} /* (the camera still gliding after a dive or a sail: the hex is clicked once it stands still) */await click(xy[0],xy[1]);await sleep(2500);const m2=await M();if(m2.buoy+''!==mv+''){say(`    landed at ${m2.buoy.join(',')} (ring ${m2.ring}, ${m2.clock}:00), not ${mv.join(',')}; shop read ${m2.shop?m2.shop.id:'none'}: leaving whatever covers the map; not sailed for again today`);noSail.add(m.day+'|'+mv);await p.mouse.click(5,5,{button:'right'});await sleep(800);await p.keyboard.press('Escape');await sleep(800);} /* (session 53: the BRiGHT IDEAS shelf stayed over the map for 40 min and every sail click landed on it) */continue;}
    if(m.ring>1&&!m.tired&&await goHome('nothing better'))continue;
    if(m.canRest){say('rest (nothing better)');await click(...boxC(m.restBox));await sleep(4000);continue;}
    await sleep(1500);
  }
  say(`END · dives ${dives} · ${await progress(await M())} · bought: ${boughtLog.join(', ')}`);
  await p.close().catch(()=>{});await Promise.race([c.b.close(),sleep(20000)]);process.exit(0); // (the page closed first: its video is finished; a browser that will not close is left)
  // ── helpers ──
  async function wanted(m){const C=await cat(),own=new Set(C.filter(i=>i.own).map(i=>i.id));
    const goal=FIRST.map(id=>C.find(i=>i.id===id)).find(i=>i&&!i.own&&i.shelf&&(!i.req||own.has(i.req))&&!(notShown.get(i.id)===m.day)),reserve=goal&&goal.cur==='bright'?goal.cost:0; // save toward the next upgrade that matters
    if(goal&&wanted.said!==m.day+goal.id){wanted.said=m.day+goal.id;say(`  saving toward ${goal.id} (${goal.cost} ${goal.cur}${goal.req?', needs '+goal.req:''}, rank ${goal.rank||1}); have ${m.inv[goal.cur]||0}`);}
    const w=C.filter(i=>i.once&&!i.own&&i.shelf&&i.cur!=='gift'&&(!i.req||own.has(i.req))&&(m.inv[i.cur]||0)>=i.cost+(i.shop==='dim'&&i.id!=='admission'?((C.find(x=>x.id==='admission')||{}).cost||0):0)&&!(notShown.get(i.id)===m.day)&&(i.rank||1)<=Math.max(...m.shops.filter(s=>s.id===i.shop).map(s=>s.rank))&&(i.cur!=='bright'||FIRST.includes(i.id)||(m.inv.bright||0)-i.cost>=reserve));
    for(const k of SELL)if((m.inv[k]||0)>=(k==='dim'?DIM_KEEP+100:100)&&notShown.get('xs_'+k+'_100')!==m.day)w.push({id:'xs_'+k+'_100',shop:'xact',cost:100,cur:k,sell:1}); // exotics sell at XACT change for 8.5 Bright each (Dim for a tenth of one, so only what is beyond what Dim's shelves need)
    return w.sort((a,b)=>(b.sell||0)-(a.sell||0)||((FIRST.indexOf(a.id)+1||999)-(FIRST.indexOf(b.id)+1||999))||a.cost-b.cost);}
  async function shopHere(m){ // a shop is open: buy what is wanted on each tab, cheapest first, then leave
    const m0={id:m.shop.id,day:m.day};
    for(let round=0;round<40;round++){m=await M();if(!m.shop)return;for(const i of m.shop.items)if(i.id)shopSeen.push(i.id);
      const items=m.shop.items.filter(i=>i.id&&!i.own&&!i.poor&&!i.out&&i.cost!=null);
      const C=await cat(),once=new Set(C.filter(i=>i.once).map(i=>i.id));
      const sell=items.find(i=>/^xs_(neutron|magnetic|pulsing|dim)_100$/.test(i.id)&&(m.inv[i.cur]||0)>=(i.cur==='dim'?DIM_KEEP+100:100));
      const admit=items.find(i=>i.id==='admission'); // Dim's: in through the gate first (its shelves show only once admitted for the day)
      const okIds=new Set((await wanted(m)).map(w=>w.id)),pick=admit||sell||items.filter(i=>once.has(i.id)&&okIds.has(i.id)).sort((a,b)=>((FIRST.indexOf(a.id)+1||999)-(FIRST.indexOf(b.id)+1||999))||a.cost-b.cost)[0];
      if(pick){const L=m.shop.list,b=pick.box;
        const top=Math.max(L?L[1]:0,0),bot=Math.min(L?L[1]+L[3]:VH,VH)-4,cy=b[1]+b[3]/2;
        if(L&&(cy-20<top||cy+20>bot)){await p.mouse.move(L[0]+L[2]/2,(top+bot)/2);await p.mouse.wheel(0,cy<top+20?-150:150);await sleep(300);continue;} // scroll the shelf to it
        await p.evaluate(()=>{if(!window._bh){window._bh=1;addEventListener('message',e=>{if(e.data&&e.data.type==='bought')window._lastBuy=e.data;});}window._lastBuy=null;}); /* (the surface's answer to a purchase, with its reason when it says no) */const at0=[b[0]+b[2]/2,Math.min(Math.max(cy,top+20),bot-20)],at=await p.evaluate(([b,x0,y0,t,bt])=>{ // a point on the row that is not under something else (the Status card beside a shop's menu covers its right-hand column on a small screen)
          const rows=[...document.querySelectorAll('.srow,.sitem')],r=rows.find(e=>{const q=e.getBoundingClientRect();return Math.abs(q.left-b[0])<3&&Math.abs(q.top-b[1])<3;});if(!r)return'gone';
          const ok=(x,y)=>{const e=document.elementFromPoint(x,y);return e&&e.closest('.srow,.sitem')===r;};if(ok(x0,y0))return[x0,y0];
          for(let fy=0.15;fy<=0.85;fy+=0.1)for(let fx=0.1;fx<=0.9;fx+=0.1){const x=b[0]+b[2]*fx,y=b[1]+b[3]*fy;if(y>t+4&&y<bt-4&&ok(x,y))return[x,y];}return null;},[b,at0[0],at0[1],top,bot]);
        if(at==='gone'){await sleep(300);continue;} // (no row where the shelf said it was: read it again rather than click blind)
        if(!at){say(`  ${pick.id}: its row is covered on screen, nowhere on it to click (not wanted again today)`);notShown.set(pick.id,m.day);break;}
        {await sleep(300);const m1=await M(),b1=m1.shop&&(m1.shop.items.find(i=>i.id===pick.id)||{}).box;if(!b1||Math.abs(b1[0]-b[0])>2||Math.abs(b1[1]-b[1])>2)continue;} // (the shelf still moving: day 20 a click meant for Neutron processing landed on Zone charts and bought it; the row is clicked only once it has stood still)
        await click(at[0],at[1]);await sleep(1500);const m2=await M(),it=(m2.shop&&m2.shop.items.find(i=>i.id===pick.id));
        const ok=(sell||admit)?(m2.inv[pick.cur]||0)<(m.inv[pick.cur]||0)||await p.evaluate(()=>!!(window._lastBuy&&window._lastBuy.ok))/* (sessions 53, 57, 61: the game answered ok:1 '10 Bright' before the purse showed it) */:!!((await cat()).find(i=>i.id===pick.id)||{}).own; /* owned by the game's own record, not by how the row looks */say(`  ${ok?'BOUGHT':'tried'} ${pick.id} (${pick.text}) for ${pick.cost} ${pick.cur}${ok?'':' · the game answered: '+await p.evaluate(()=>window._lastBuy?JSON.stringify({ok:window._lastBuy.ok,msg:window._lastBuy.msg}):'nothing (the click did not reach the row)')}`);if(ok)boughtLog.push(pick.id);else{if(!sell&&!admit)notShown.set(pick.id,m.day);break;}continue;} // (refused: not chased again today, which spent whole days sailing back to the same counter)
      const tabs=m.shop.tabs.filter(t=>t.t!==m.shop.tab&&!shopTabs.has(m.shop.id+t.t));if(tabs.length){shopTabs.add(m.shop.id+tabs[0].t);await click(...boxC(tabs[0].box));await sleep(800);continue;}
      break;}
    {const C=await cat(),seen=new Set(shopSeen);for(const i of C)if(i.shop===m0.id&&!seen.has(i.id)&&!i.own)notShown.set(i.id,m0.day);shopSeen.length=0;} // (what this shop did not show today: not wanted from it again today)
    shopTabs.clear();await p.mouse.click(5,5,{button:'right'});await sleep(800);m=await M();if(m.shop){await p.keyboard.press('Escape');await sleep(800);}}
  function pickMove(m,want){
    const cell=k=>m.cells.find(x=>x.q===k[0]&&x.r===k[1]),hd=(a,b)=>(Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])+Math.abs(a[0]+a[1]-b[0]-b[1]))/2;
    const goShop=want.length&&m.shops.some(s=>s.lit&&want.some(w=>w.shop===s.id));
    if(goShop){const s=want.map(w=>m.shops.find(s=>s.lit&&s.id===w.shop)).find(Boolean),h=[s.hex.q,s.hex.r];const best=m.moves.slice().sort((a,b)=>hd(a,h)-hd(b,h))[0];if(best&&hd(best,h)<hd(m.buoy,h))return best;}
    const open=m.moves.map(k=>({k,c:cell(k)})).filter(o=>o.c&&!o.c.shop&&!m.shops.some(s=>s.hex&&s.hex.q===o.k[0]&&s.hex.r===o.k[1])&&!noSail.has(m.day+'|'+o.k)&&!o.c.cap&&o.c.v>0&&!o.c.rift&&!o.c.ice&&(hd(o.k,[0,0])<=Math.max(1,m.ring)||m.clock+3*hd(o.k,[0,0])<=21)).sort((a,b)=>b.c.v-a.c.v);
    if(open.length)return open[0].k;
    return null;}
})();
let noDive='';const noSail=new Set()/* (a hex a sail click failed to reach, by day: session 54 clicked 0,-1 for an hour and opened BRiGHT IDEAS each time) */,gaveUp=new Set()/* (a hex left unfinished, by day: hexes reset each day) */,shopTried=new Map(),shopTabs=new Set(),notShown=new Map(),shopSeen=[],SELL=['neutron','magnetic','pulsing','dim'],DIM_KEEP=+(process.env.DIM_KEEP||3200);
