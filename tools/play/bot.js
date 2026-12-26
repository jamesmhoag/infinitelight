// An automated player for the surface. It reads the surface as data (?sense=1: playSense, read only)
// and acts only as a player would: left clicks to wake/shine, a right click to stop shining.
// Run (game served on :8765): node tools/play/bot.js [seconds]   env SHOTS=<dir> for a screenshot every 15 s
// Every remnant is netted as it appears (NET=dim: only Dim ones). NET=0: remnants are left lying: a bright clear counts each one left at 10 × its energy, where the net (without Bright processing) takes it as 1.
// GATHER=1: once a point stands, a THROW grain is woken just behind a remnant or pigment, on the far side from the heaviest point, so it is pushed in.
// Strategy (what the colours do): THROW/FLING grains woken where the dust is thick send pigments flying through it;
// a moving pigment takes in the dust it crosses (unshined, it costs no life); a moving puller (WHIRL/CATCH/ORBIT)
// shone while it travels sweeps a wider lane. Nothing is let burn out: shining stops before life runs low.
const start=require('./start.js');
const SECS=+(process.argv[2]||1200),SHOTS=process.env.SHOTS||'',GATHER=!!process.env.GATHER; // GATHER=1: herd everything into the heaviest point (no net, no shining out)
const PUSH=new Set(['THROW','FLING']),PULL=new Set(['WHIRL','CATCH','ORBIT']);
async function playSurface({p,S,sleep},SECS,GATHER,SHOTS){let s=await S();let lastTap=0,gap=420,mx=400,my=250;const GAP=(process.env.GAP||'420').split('-').map(Number),tap=async(x,y,o)=>{if(!(Number.isFinite(x)&&Number.isFinite(y)))return;const left=!(o&&o.button==='right'),id=o&&o.id,dur=left?Math.max(0,lastTap+gap-Date.now()):0,g0=Date.now(),x0=mx,y0=my;
    while(dur>60){const k=Math.min(1,(Date.now()-g0)/dur);if(id!=null){const s1=await S(),t=typeof id==='string'?(s1.goods||[]).sort((a,b)=>Math.hypot(a.x+s.ox-x,a.y+s.oy-y)-Math.hypot(b.x+s.ox-x,b.y+s.oy-y))[0]:s1.things.find(q=>q.id===id);if(t){x=t.x+s.ox;y=t.y+s.oy;}}const e=k<0.5?2*k*k:1-2*(1-k)*(1-k);mx=x0+(x-x0)*e;my=y0+(y-y0)*e;await p.mouse.move(mx,my);if(k>=1)break;await sleep(30);} // the wait is the move: the hand travels to the target (following it as it drifts) and dabs on arrival
    mx=x;my=y;if(id!=null&&hidden(x,y))return; /* a target followed under the dock or the feed: no click (it would land on a slot, e.g. the Journal, and pause the scene) */await p.mouse.click(x,y,{button:o&&o.button||'left'});if(left){lastTap=Date.now();gap=GAP[0]+Math.random()*((GAP[1]||GAP[0])-GAP[0]);}}; /* GAP=400-5000: a random time between dabs, spent moving there (never under 420 ms: quicker is a double dab) */const dust0=Math.max(s.dormant,Math.round(s.W*s.H/400)); // (the surface full: one grain a 20px cell, so a surface resumed half done still knows its endgame) (tap: a thing with no place yet is not clicked; left clicks at least 420 ms apart: two quicker ones are a double dab, another gesture)
  const SPEED=+(process.env.SPEED||1);for(let i=0;i<6&&s.speed!==SPEED;i++){const sc=s.dock.find(d=>d.k==='speedctl');if(!sc)break;await tap(sc.box[0]+sc.box[2]/2,sc.box[1]+sc.box[3]/2);await sleep(200);s=await S();} // the dock's game speed (1×, 2×, 4×, 8×)
  const inBox=(b,x,y,m)=>b&&x>b[0]-m&&x<b[0]+b[2]+m&&y>b[1]-m&&y<b[1]+b[3]+m,hidden=(x,y)=>s.dock.some(d=>inBox(d.box,x,y,8))||inBox(s.feedBox,x,y,6); // under the dock or the feed: a click there lands on the panels
  const flip=async()=>{if(!(s.feedBox&&s.feedBox[2]>0)){const fr=p.frames().find(f=>/chromatic/.test(f.url())),r=fr&&await fr.evaluate(()=>{const e=document.querySelector('#inventoryPanel .slot.dmin');if(!e)return null;const b=e.getBoundingClientRect();return[b.left+b.width/2,b.top+b.height/2];});if(r){await tap(r[0]+s.ox,r[1]+s.oy);await sleep(400);s=await S();say('  the feed was put away: ▴ brings it back');}} // the feed put away (▾): its arrow brings it back, so the dock can be flipped
    const f=s.feedBox;if(f&&f[2]>0){await tap(f[0]+f[2]/2,f[1]+f[3]/2);await sleep(400);s=await S();}}; // a click on the feed moves the dock to the other edge
  const tapClear=async(x,y)=>{if(hidden(x,y))await flip();await tap(x,y);};
  const slot=async k=>{for(let i=0;i<5;i++){const d=s.dock.find(x=>x.k===k);if(d)return d;if(s.shining)await tap(400,250,{button:'right'});await tap(400,250,{button:'right'});await sleep(250);s=await S();}return null;}; // a dock item: right clicks (nothing shining) step through the dock's sets until it shows
  const t0=Date.now(),seen=new Map(),rest=new Map(),tried=new Map(),stat={scatter:0,ride:0,stop:0,collect:0,points:0,dims:0,peak:0};
  const SIGHT=process.env.SIGHT||'',fs=require('fs'),last=new Map(),seenN={},gotN={},goneN={},gain={};let inv0=s.inv;const sight=e=>{if(SIGHT)fs.appendFileSync(SIGHT,JSON.stringify(Object.assign({t:+((Date.now()-t0)/1000).toFixed(1)},e))+'\n');};
  const say=m=>console.log(`${((Date.now()-t0)/1000).toFixed(1).padStart(6)}s ${m}`);
  const sp=t=>Math.hypot(t.vx,t.vy),near=(d,x,y,r)=>Math.hypot(d[0]-x,d[1]-y)<=r;
  const fps=await p.frames()[1].evaluate(()=>new Promise(r=>{let n=0;const t=performance.now(),k=()=>{n++;performance.now()-t<1000?requestAnimationFrame(k):r(n);};requestAnimationFrame(k);}));
  say(`fps ${fps}  dust ${s.dormant}  need mass > ${s.collMass}`);
  let job=null,shot=0; // job: what is shining now and why {id,kind,since,last}
  const stop=async why=>{await tap(640,400,{button:'right'});stat.stop++;if(job)rest.set(job.id,Date.now());say(`  stop #${job&&job.id} (${why})`);job=null;await sleep(120);};
  const shine=async(t,kind)=>{const t2=(await S()).things.find(x=>x.id===t.id);if(!t2)return false;if(hidden(t2.x+s.ox,t2.y+s.oy))await flip(); // under the dock: the dock goes to the other edge first
    await tap(t2.x+s.ox,t2.y+s.oy,{id:t.id});job={id:t.id,kind,since:Date.now(),m0:t.mass};
    await sleep(60);{const t3=(await S()).things.find(x=>x.id===t.id);stat.shines=(stat.shines||0)+1;if(t3&&!t3.on&&t3.life>800&&!(s.shining>=s.shineMax)){stat.miss=(stat.miss||0)+1;if(process.env.SHOTS&&stat.miss%8===1){await p.mouse.move(t3.x+s.ox,t3.y+s.oy);await p.screenshot({path:`${process.env.SHOTS}/miss_${Date.now()}_${Math.round(t3.x+s.ox)}_${Math.round(t3.y+s.oy)}_${t3.fx}.png`});say(`  miss: #${t3.id} ${t3.fx} m${t3.mass} @${Math.round(t3.x)},${Math.round(t3.y)} life ${t3.life} hot ${(await S()).hot} con ${s.con} armed ${s.armed}`);}}} /* a shine that did not take: counted (at 4x a moving target can be missed) */
    return true;};
  const dab=async(x,y,wid)=>{await sleep(Math.max(0,lastTap+450-Date.now()));const w=(await S()).things.find(t=>t.id===wid);if(w&&Math.hypot(w.x-x,w.y-y)<20){say(`  (no dab @${x},${y}: the white #${wid} has drifted onto it)`);return false;}await p.mouse.move(x+s.ox,y+s.oy);await p.mouse.click(x+s.ox,y+s.oy);mx=x+s.ox;my=y+s.oy;lastTap=Date.now();return true;}; // a push dabbed beside a farmed white at once, never on it (session 20: a white of m88 was shone by a dab that waited while it drifted onto the push, and burned out)
  while(Date.now()-t0<SECS*1000){
    s=await S();const now=Date.now();if(s.cleared){say('CLEARED '+JSON.stringify(s.clear));stat.cleared=1;stat.clear=s.clear;break;}if(s.dark&&!stat.dark){stat.dark=1;say('*** DARK REMNANT');}
    if(!(stat._rlT>now)){stat._rlT=now+2000;const bk=await p.$('#rlClose');if(bk&&await bk.isVisible().catch(()=>false)){say('  the Journal is open over the scene: back to the game');await bk.click().catch(()=>{});await sleep(400);continue;}} // the Journal over the scene, paused or not (a stray dab on its dock slot; day 11: open over a running dive, 30 min of clicks behind it)
    if(s.armed){say(`  an item is in hand (${s.armed}) and nothing here is using it: let go (right-click), so a tap shines again`);await tap(400,250,{button:'right'});await sleep(200);stat.letGo=(stat.letGo||0)+1;continue;} // (a stray tap on the dock picks one up, and every tap after links or places it instead of shining: dives 59-61 lost 450 shines so)
    if(s.paused||s.speed<SPEED){const sc=s.dock.find(d=>d.k==='speedctl'); // paused (the speed button cycles round to Pause, or Esc): the speed button plays on (Pause → 1× → 2× → 4×)
      if(s.paused&&!stat._pz){stat._pz=1;say('  paused: playing on');}
      if(!(stat._evT>Date.now())){stat._evT=Date.now()+2000;const ok=await p.$('#evOk');if(ok&&await ok.isVisible().catch(()=>false)){say('  a card is up over the scene (something found): closing it');await ok.click().catch(()=>{});await sleep(400);continue;}} // a box opened on the lake shows what it held on a card over the scene, and nothing under it can be clicked until it is closed
      if(sc&&!(stat._spAt>now-600)&&!(s.paused&&(stat._spN=(stat._spN||0)+1)>8)){stat._spAt=now;await tap(sc.box[0]+sc.box[2]/2,sc.box[1]+sc.box[3]/2);await sleep(250);continue;}
      if((!sc||stat._spN>8)&&s.paused&&!s.dark&&!(stat._escAt>now-3000)){stat._escAt=now;await p.keyboard.press('Escape');await sleep(500);continue;}}else{stat._pz=0;stat._spN=0;} // (no speed button: a Dark Remnant hides the dock; Esc at most every 3 s, so a menu it opened is closed again, never toggled forever)
    const th=s.things,cryId=stat._cry&&stat._cry.id,pig=th.filter(t=>t.kind==='pigment'&&t.id!==cryId); // (the white being farmed is never shone: a shine costs it life and its push is what grows it)
    {const k=s.dormant+'|'+pig.length+'|'+th.length;if(k!==stat._pk){stat._pk=k;stat._pkAt=now;}else if(now-stat._pkAt>60000&&(s.dormant<dust0*0.12||!pig.length)){say(`  giving up: nothing has changed for a minute (${s.dormant} grains, ${pig.length} pigments, ${th.length-pig.length} remnants)`);stat.gaveUp=1;for(const t of (await S()).things.filter(t=>t.kind!=='pigment'&&t.kind!=='point')){await tapClear(t.x+s.ox,t.y+s.oy);await sleep(300);}break;}} // the endgame stalled
    {const ids=new Set(th.map(t=>t.id)),d={};for(const k in s.inv){const v=(s.inv[k]||0)-(inv0[k]||0);if(v)d[k]=+v.toFixed(2);}inv0=s.inv;const gone=[...last.values()].filter(t=>!ids.has(t.id));
      for(const t of gone){last.delete(t.id);const nm=t.kind+(t.relic?' relic':'');if(tried.has(t.id)){gotN[nm]=(gotN[nm]||0)+1;sight({ev:'collected',id:t.id,kind:t.kind,relic:t.relic,mass:t.mass,energy:t.energy,purse:d});}else{goneN[nm]=(goneN[nm]||0)+1;sight({ev:'gone',id:t.id,kind:t.kind,fx:t.fx,relic:t.relic,mass:t.mass});}}
      if(Object.keys(d).length){for(const k in d)gain[k]=+((gain[k]||0)+d[k]).toFixed(2);sight({ev:'purse',d,n:gone.filter(t=>tried.has(t.id)).length});}
      for(const t of th)last.set(t.id,t);}
    for(const g of (s.goods||[])){const key='g'+g.kind+g.shop;if(!seen.has(key+Math.round(g.x/80)+Math.round(g.y/80))&&!(stat._gs||[]).some(o=>o.k===key&&Math.hypot(o.x-g.x,o.y-g.y)<60)){(stat._gs=stat._gs||[]).push({k:key,x:g.x,y:g.y});seenN['package '+g.kind]=(seenN['package '+g.kind]||0)+1;sight({ev:'seen',kind:'package '+g.kind,shop:g.shop,x:g.x,y:g.y});}else{const o=(stat._gs||[]).find(o=>o.k===key&&Math.hypot(o.x-g.x,o.y-g.y)<60);if(o){o.x=g.x;o.y=g.y;}}}
    for(const t of th){const k=seen.get(t.id);if(k!==t.kind){{const nm=t.kind+(t.relic?' relic':'');seenN[nm]=(seenN[nm]||0)+1;sight({ev:k?'became':'seen',id:t.id,kind:t.kind,was:k||undefined,fx:t.fx,relic:t.relic,mass:t.mass,energy:t.energy,x:t.x,y:t.y});}if(t.kind==='point'){stat.points++;say(`** POINT #${t.id} mass ${t.mass}${t.w===1?' CRYSTALIZE (burns out into a Bright relic)':t.w===2?' ECLIPSE (burns out into a Dim relic)':''}${t.mass>15000?' (bright fusion)':''}`);}else if(/neutron|magnetic|pulsing/.test(t.kind)){say(`exotic ${t.kind} #${t.id} m${t.mass}`);}else if(t.kind==='brown'){stat.dims++;say(`dim remnant #${t.id} m${t.mass}`);}seen.set(t.id,t.kind);}if(t.kind==='pigment')stat.peak=Math.max(stat.peak,t.mass);}
    {const g=(s.goods||[]).find(g=>!(g.kind==='chest'&&!(s.inv.key>0))&&!((stat._gf||{})[g.kind]>=5)&&!hidden(g.x+s.ox,g.y+s.oy)&&!((stat._gt||{})[g.kind+Math.round(g.x/40)+','+Math.round(g.y/40)]>=3));
      if(g){const key=g.kind+Math.round(g.x/40)+','+Math.round(g.y/40);stat._gt=stat._gt||{};stat._gt[key]=(stat._gt[key]||0)+1;const i0=JSON.stringify(s.inv);await tap(g.x+s.ox,g.y+s.oy,{id:'good'});await sleep(700);const s2=await S(),d={};for(const k in s2.inv){const v=(s2.inv[k]||0)-(s.inv[k]||0);if(v)d[k]=v;}
        stat.goods=(stat.goods||0)+1;say(`open ${g.kind}${g.shop?' ('+g.shop+')':''} @${g.x},${g.y} → purse ${JSON.stringify(d)}`);sight({ev:'package',kind:g.kind,shop:g.shop,x:g.x,y:g.y,purse:d,opened:!(s2.goods||[]).some(h=>Math.hypot(h.x-g.x,h.y-g.y)<40&&h.kind===g.kind)});{const gf=stat._gf=stat._gf||{},o=JSON.stringify(d)!=='{}'||!(s2.goods||[]).some(h=>Math.hypot(h.x-g.x,h.y-g.y)<40&&h.kind===g.kind);gf[g.kind]=o?0:(gf[g.kind]||0)+1;}continue;}} // (a chest opens only with a Key; a kind that will not open five times running is let be: it drifts, so its place never repeats)
    // CRYSTALIZE farm (the designer's tip): wake a white grain beside a pushing grain and let it go at once (unshined it costs no life), then shine the push so the white is thrown
    // through the dust: it takes in what it crosses, collapses into a white Point past mass 202, and that Point burns out into a Bright relic (collected as 100 × its energy; netted like any remnant)
    if(stat._cry&&s.dormant<dust0*0.12){say(`  white #${stat._cry.id} let go: the endgame shines everything out (session 19 gave up two dives on a farmed white nothing would shine)`);stat._cry=null;}
    if(!GATHER&&process.env.CRYS!=='0'&&s.dormant>=dust0*0.12){const C=stat._cry,c=C&&th.find(t=>t.id===C.id);if(c){C.x=c.x;C.y=c.y;C.lm=c.mass;}
      if(C&&!c){const nb=th.filter(t=>Math.hypot(t.x-C.x,t.y-C.y)<40).sort((a,b)=>Math.hypot(a.x-C.x,a.y-C.y)-Math.hypot(b.x-C.x,b.y-C.y)).slice(0,3).map(t=>`${t.kind}${t.fx?' '+t.fx:''}${t.w===1?' white':''}${t.relic?' RELIC':''} #${t.id} m${t.mass}${t.on?' shining':''}`);say(`  white #${C.id} m${C.lm} is gone (${C.pt?'its Point burned out':'before it became a Point'}) after ${((now-C.since)/1000).toFixed(0)} s; beside where it was: ${nb.join(', ')||'nothing'}`);stat._cry=null;}
      else if(c){if(!(C.logAt>now-10000)){C.logAt=now;say(`  white #${c.id}: ${c.kind} w${c.w} m${c.mass} @${c.x},${c.y} v${sp(c).toFixed(2)} life ${c.life}${c.on?" SHINING":""}`);}
        if(c.kind!=='point'&&c.kind!=='pigment'){say(`  white #${c.id} became a ${c.kind} (m${c.mass}${c.relic?', relic':''}): dropped`);stat._cry=null;}
        else if(c.kind==='point'&&!C.pt){C.pt=1;stat.cryPoints=(stat.cryPoints||0)+1;say(`** CRYSTALIZE POINT #${c.id} m${c.mass} energy ${c.energy} life ${c.life} (${((now-C.since)/1000).toFixed(0)} s after waking)`);}
        if(c.w!==1&&!C.pt){say(`  white #${c.id} lost its white (a colour field reached it) at m${c.mass}: dropped`);stat._cry=null;stat.cryLost=(stat.cryLost||0)+1;}
        else if(c.kind==='pigment'){if(c.mass>C.m){C.m=c.mass;C.grew=now;}
          if((now-C.grew>8000||sp(c)<0.3&&now-C.since>5000)&&!(C.pushAt>now-6000)){C.pushAt=now;const F=(s.field||[]).filter(f=>Math.hypot(f.x-c.x,f.y-c.y)>40&&Math.hypot(f.x-c.x,f.y-c.y)<300).sort((a,b)=>b.n-a.n)[0],ud=F?[(F.x-c.x)/Math.hypot(F.x-c.x,F.y-c.y),(F.y-c.y)/Math.hypot(F.x-c.x,F.y-c.y)]:null; // (session 20: whites stalled at m40-88 once the dust on their line was gone; each push now aims at the thickest dust in reach, a THROW grain on the far side of the white from it)
            const P=[...s.dust.filter(e=>s.fxOrder[e[2]]==="THROW"&&!e[4]).map(e=>[e[0],e[1],2,40]),...th.filter(t=>t.kind==='pigment'&&t.fx==='THROW'&&t.w!==1&&!t.on&&t.life>1500).map(t=>[t.x,t.y,t.mass,90])]; // a THROW grain within 40px, or an awake THROW pigment within 90px (a bigger one reaches further) (the designer: "if it stops... give it another push")
            const g=P.filter(e=>{const r=Math.hypot(e[0]-c.x,e[1]-c.y);return r>=20&&r<=e[3]&&!(C.used||[]).includes(Math.round(e[0])+','+Math.round(e[1]))&&!hidden(e[0]+s.ox,e[1]+s.oy);}).map(e=>{const r=Math.hypot(e[0]-c.x,e[1]-c.y),al=ud?-((e[0]-c.x)*ud[0]+(e[1]-c.y)*ud[1])/r:0;return{e,sc:al*20-r*(e[2]>2?0.3:1)};}).sort((a,b)=>b.sc-a.sc).map(o=>o.e)[0];
            if(!g&&!(C.noneAt>now-20000)){C.noneAt=now;say(`  white #${c.id} m${c.mass} v${sp(c).toFixed(2)} needs a push but no THROW is in reach`);}
            if(g){(C.used=C.used||[]).push(Math.round(g[0])+','+Math.round(g[1]));if(!await dab(g[0],g[1],c.id))continue;C.pushes++;say(`  white #${c.id} m${c.mass} stopped growing: pushed again with ${g[2]>2?'THROW pigment m'+g[2]:'THROW grain'} @${Math.round(g[0])},${Math.round(g[1])}${F?' toward the thickest dust ('+F.n+' grains @'+F.x+','+F.y+')':''}`);continue;}}
          if(now-C.grew>180000){say(`  white #${c.id} m${c.mass} has not grown for 3 minutes: dropped`);stat._cry=null;}}}
      else if(!(stat._cryAt>now-5000)){stat._cryAt=now; // a white grain with a pushing grain beside it, the push sending it toward the thickest dust
        let best=null;for(const d of s.dust){if(d[4]!==1||hidden(d[0]+s.ox,d[1]+s.oy))continue;for(const g of s.dust){if(s.fxOrder[g[2]]!=="THROW"||g[4])continue; /* (THROW only: the FLING grains woke beside whites in session 19 and never moved them) */const r=Math.hypot(g[0]-d[0],g[1]-d[1]);if(r<20||r>28||hidden(g[0]+s.ox,g[1]+s.oy))continue;
          const ux=(d[0]-g[0])/r,uy=(d[1]-g[1])/r,ahead=s.dust.filter(e=>{const ax=e[0]-d[0],ay=e[1]-d[1],t=ax*ux+ay*uy;return t>10&&t<180&&Math.abs(ax*uy-ay*ux)<30;}).length,sc=ahead-r*0.2;if(!best||sc>best.sc)best={d,g,sc,ahead};}}
        if(best){const{d,g}=best;if(s.shining){await tap(400,250,{button:'right'});await sleep(150);}await tap(d[0]+s.ox,d[1]+s.oy);await sleep(250);const s1=await S(),w=s1.things.filter(t=>t.w===1&&t.kind==='pigment').sort((a,b)=>Math.hypot(a.x-d[0],a.y-d[1])-Math.hypot(b.x-d[0],b.y-d[1]))[0];
          await tap(400,250,{button:'right'});await sleep(150); // let it go: it stays awake, unshined
          if(w&&Math.hypot(w.x-d[0],w.y-d[1])<20){await dab(g[0],g[1],w.id);stat._cry={id:w.id,since:now,m:w.mass,grew:now,pushes:1,used:[g[0]+','+g[1]]};await sleep(300);{const s2=await S(),pw=s2.things.find(t=>t.kind==='pigment'&&t.on&&Math.hypot(t.x-g[0],t.y-g[1])<10),w2=s2.things.find(t=>t.id===w.id);say(`  (the push ${pw?'woke and shines: #'+pw.id+' '+pw.fx:'did not wake'}; the white ${w2?(w2.on?'is shining (the dab took it)':'is not shining')+' life '+w2.life:'is gone'})`);}stat.cryWoke=(stat.cryWoke||0)+1;say(`CRYSTALIZE: woke white #${w.id} m${w.mass} @${d[0]},${d[1]}, pushed by ${s.fxOrder[g[2]]} ${Math.round(Math.hypot(g[0]-d[0],g[1]-d[1]))}px behind it (${best.ahead} grains ahead)`);continue;}
          say(`  CRYSTALIZE: tapped white grain @${d[0]},${d[1]} but no white pigment woke there`);}}}
    // remnants lying about (not points): take them, whatever is shining (a click on a remnant takes it, it wakes nothing)
    const rem=!GATHER&&process.env.NET!=='0'&&th.find(t=>t.kind!=='pigment'&&t.kind!=='point'&&(process.env.NET!=='dim'||t.kind==='brown')&&!((stat._nt||{})[t.id]>=3)&&!(rest.get('r'+t.id)>now-4000)&&!hidden(t.x+s.ox,t.y+s.oy));
    if(rem){const r2=(await S()).things.find(t=>t.id===rem.id);if(r2){await tap(r2.x+s.ox,r2.y+s.oy,{id:rem.id});rest.set('r'+rem.id,now+3000);tried.set(rem.id,rem.kind);stat._nt=stat._nt||{};stat._nt[rem.id]=(stat._nt[rem.id]||0)+1;say(`net over ${rem.kind}${rem.relic?' RELIC':''} #${rem.id} m${rem.mass}`);await sleep(150);continue;}}
    for(const[id,k]of tried)if(!th.some(t=>t.id===id)){tried.delete(id);stat.collect++;stat[k]=(stat[k]||0)+1;say(`  taken: ${k} #${id}`);} // (the net draws it in, then flips: it is gone a moment later)
    if(now-(stat._m||0)>30000){stat._m=now;const dm=s.dust.reduce((a,d)=>a+d[3],0),tm=th.reduce((a,t)=>a+t.mass,0);const hp=th.filter(t=>t.kind==='point').sort((a,b)=>b.mass-a.mass)[0];say(`  heaviest point ${hp?hp.mass:'-'}${s.dark?'  DARK REMNANT':''}  mass: dust ${Math.round(dm)} + woken ${tm} = ${Math.round(dm+tm)} (${s.dormant} grains, ${pig.length} pigments, ${th.length-pig.length} other) · speed ${s.speed}${s.paused?' PAUSED':''} shining ${s.shining}/${s.shineMax} con ${s.con} armed ${s.armed} hot ${s.hot} tries-out ${Object.values(stat._tries||{}).filter(v=>v>=3).length}`);}
    // derisk: a Point at WARNING (half the Dark Remnant mass) or DANGER is unwound with a Spindle, before it meets another or dies into a Dark Remnant
    if(!GATHER&&s.risk.length&&(s.inv.leash||0)>=5&&!(stat._unw>now-4000)){stat._unw=now;const r=th.find(t=>t.id===s.risk[0].id);const d=r&&await slot('leash');
      if(d){await tap(d.box[0]+d.box[2]/2,d.box[1]+d.box[3]/2);await sleep(200);const sa=await S(),armedNow=sa.armed;const r2=sa.things.find(t=>t.id===r.id);if(r2)await tap(r2.x+s.ox,r2.y+s.oy,{id:r.id});await sleep(300);const sb=await S();say(`  (Spindle armed: ${armedNow}, Spindles ${sa.inv.leash} -> ${sb.inv.leash}, hot ${sb.hot})`);await tap(400,250,{button:'right'});stat.unwind=(stat.unwind||0)+1;say(`Spindle: unwound Point #${r.id} m${r.mass} (risk ${(s.risk[0]||{}).risk||'?'})`);job=null;continue;}}
    if(!GATHER&&s.risk.length&&!((s.inv.leash||0)>=5)){const r=th.find(t=>t.id===s.risk[0].id);if(r){ // no Spindles to spare: mop it (a hold on a Point drains its life) so it dies at WARNING, into an exotic remnant, before it can reach DANGER or meet another
      if(s.shining){await tap(400,250,{button:'right'});await sleep(150);}await p.mouse.move(r.x+s.ox,r.y+s.oy);await p.mouse.down();const h0=Date.now();
      while(Date.now()-h0<15000){await sleep(200);const t=(await S()).things.find(x=>x.id===r.id);if(!t||t.kind!=='point')break;await p.mouse.move(t.x+s.ox,t.y+s.oy);}
      await p.mouse.up();stat.mopped=(stat.mopped||0)+1;say(`mopped Point #${r.id} m${r.mass} (risk ${(s.risk[0]||{}).risk||'?'})`);job=null;continue;}}
    job=null;const cur=null; // never waits on what it shone: every pass clicks something new (the nib's oldest shine gives way when it is full; what burns out is a remnant, netted)
    {
      // endgame: little dust left, so a lopsided pigment will never balance; shine it out (a dim remnant, taken in the net) so the surface can clear
      if(!GATHER&&(s.dormant<dust0*(+process.env.FINISH_AT||0.12)||!pig.length)){ // (or no pigment awake at all: only grains are left to wake, however many)
        const F=pig.filter(t=>!t.on&&!((stat._tries||{})[t.id]>=3)&&(s.dormant===0||!(t.tri>=0.15&&t.mass>120))).sort((a,b)=>b.mass-a.mass).slice(0,s.shineMax); // as many as the nib can shine at once
        if(F.length){const ids=[];stat._tries=stat._tries||{};for(const f of F){stat._tries[f.id]=(stat._tries[f.id]||0)+1;if(await shine(f,'finish'))ids.push(f.id);}stat.finish=(stat.finish||0)+ids.length;say(`finish: shine out ${F.map(f=>'#'+f.id+' '+f.fx+' m'+f.mass+' @'+f.x+','+f.y).join(', ')}`);
          await sleep(200);const lt=F[F.length-1],l2=(await S()).things.find(x=>x.id===lt.id);if(l2)await p.mouse.move(l2.x+s.ox,l2.y+s.oy);await p.mouse.down(); // a hold while they shine mops their life away (every one shining)
          const h0=Date.now();while(Date.now()-h0<4000){await sleep(150);const T=(await S()).things;if(!ids.some(id=>{const t=T.find(x=>x.id===id);return t&&t.kind==='pigment';}))break;}
          await p.mouse.up();
          {const h1=Date.now();while(Date.now()-h1<0){const T=(await S()).things;if(!ids.some(id=>{const t=T.find(x=>x.id===id);return t&&t.kind==='pigment'&&t.on;}))break;await sleep(500);}} // the hold no longer drains (an overheated nib): let them shine out on their own
          job=null;await sleep(300);continue;}
        if(!pig.some(t=>t.on)&&s.dust.length){const vis=s.dust.filter(g=>!hidden(g[0]+s.ox,g[1]+s.oy)),hid=s.dust.filter(g=>hidden(g[0]+s.ox,g[1]+s.oy));
          let gs=vis.slice(0,Math.max(1,s.shineMax));
          if(!gs.length){ // every grain left is under the dock or the feed: wake what is beside one (its effect reaches it), else give the surface up for now
            const g=hid[0],nb=th.filter(t=>!hidden(t.x+s.ox,t.y+s.oy)&&Math.hypot(t.x-g[0],t.y-g[1])<60).sort((a,b)=>Math.hypot(a.x-g[0],a.y-g[1])-Math.hypot(b.x-g[0],b.y-g[1]))[0];
            if((stat.flips||0)<2){await flip();stat.flips=(stat.flips||0)+1;await sleep(600);continue;} // the dock moves to the other edge
            if(nb){await tap(nb.x+s.ox,nb.y+s.oy);await sleep(1500);continue;}
            stat.hiddenLeft=(stat.hiddenLeft||0)+1;await sleep(500);if(stat.hiddenLeft>40){say(`  giving up: ${hid.length} grain(s) only under the panels, e.g. ${JSON.stringify(hid[0])}`);stat.gaveUp=1;for(const t of (await S()).things.filter(t=>t.kind!=='pigment'&&t.kind!=='point')){await tapClear(t.x+s.ox,t.y+s.oy);await sleep(300);}break;}}
          for(const g of gs)await tapClear(g[0]+s.ox,g[1]+s.oy);stat.sweep=(stat.sweep||0)+1;
          if(stat.sweep%20===0){say(`  sweep #${stat.sweep}: ${s.dust.length} grains left, e.g. ${JSON.stringify(gs)}; heat-blocked? ${s.hot} paused ${s.paused} shown ${JSON.stringify(s.shown)}`);if(process.env.SHOTS)await p.screenshot({path:`${process.env.SHOTS}/sweep_${stat.sweep}.png`});}
          await sleep(250);continue;}} // nothing left to shine out but a few grains: wake them (they are shone out next)
      // herd: GATHER pushes the heaviest loose thing (exotic remnants first: a point meeting one fuses) into the heaviest point;
      // HERD=white pushes each Bright remnant into its nearest Point (a Point meeting a Bright remnant leaves an exotic remnant, worth 8.5 Bright at XACT change)
      const HW=process.env.HERD==='white',pts=th.filter(t=>t.kind==='point');
      if((GATHER||HW)&&pts.length){const EX={neutron:3,magnetic:3,pulsing:3,white:2,brown:1},heavy=pts.slice().sort((a,b)=>b.mass-a.mass)[0];
        const near=o=>HW?pts.slice().sort((a,b)=>Math.hypot(a.x-o.x,a.y-o.y)-Math.hypot(b.x-o.x,b.y-o.y))[0]:heavy;
        const loose=th.filter(t=>t.kind!=='point'&&!t.on&&sp(t)<0.8&&(!HW||t.kind==='white')&&Math.hypot(t.x-near(t).x,t.y-near(t).y)>45&&!(rest.get('h'+t.id)>now-5000)).sort((a,b)=>((EX[b.kind]||0)*1e6+b.mass)-((EX[a.kind]||0)*1e6+a.mass));
        let done=false;for(const o of loose.slice(0,6)){const H=near(o),d=Math.hypot(H.x-o.x,H.y-o.y)||1,ux=(H.x-o.x)/d,uy=(H.y-o.y)/d,sx=o.x-ux*14,sy=o.y-uy*14;
          const g=s.dust.filter(e=>PUSH.has(s.fxOrder[e[2]])&&Math.hypot(e[0]-sx,e[1]-sy)<11&&(e[0]-o.x)*ux+(e[1]-o.y)*uy<-4).sort((a,b)=>Math.hypot(a[0]-sx,a[1]-sy)-Math.hypot(b[0]-sx,b[1]-sy))[0];
          rest.set('h'+o.id,now);if(!g)continue;
          await tap(g[0]+s.ox,g[1]+s.oy);await sleep(120);const w=(await S()).things.find(t=>t.on);
          if(w){job={id:w.id,kind:'herd',tgt:o.id,to:H.id,since:Date.now()};stat.herd=(stat.herd||0)+1;say(`herd ${o.kind} #${o.id} m${o.mass} toward point #${H.id} m${H.mass} (${Math.round(d)}px) with ${w.fx}`);done=true;break;}}
        if(done)continue;}
      // Weave: link Points into a Pattern (1 Weave), which collects its item while it holds: a Knot (a 3-loop round a Point inside it) collects Knots, a 5-loop collects Lenses, a 3-loop Prisms
      if(!GATHER&&!stat._cry&&(s.inv.weave||0)>0&&!(stat._wvAt>now-20000)){const P=th.filter(t=>t.kind==='point'&&!hidden(t.x+s.ox,t.y+s.oy));let order=null,close=null,what='';
        const ang=(a,b,c)=>{const u=[a.x-b.x,a.y-b.y],v=[c.x-b.x,c.y-b.y];return Math.acos(Math.max(-1,Math.min(1,(u[0]*v[0]+u[1]*v[1])/((Math.hypot(...u)*Math.hypot(...v))||1))))*57.3;},minAng=(a,b,c)=>Math.min(ang(b,a,c),ang(a,b,c),ang(a,c,b));
        const inTri=(p,a,b,c)=>{const d=(u,v,w)=>(u.x-w.x)*(v.y-w.y)-(v.x-w.x)*(u.y-w.y),d1=d(p,a,b),d2=d(p,b,c),d3=d(p,c,a);return!((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0));};
        {let best=null; // Knot: start on the Point inside, then the triangle round it (each leg as wide as the game's Min leg angle allows), back to its first corner
          const legs=c=>{let m=180;for(let n=2;n<c.length;n++)m=Math.min(m,ang(c[n-2],c[n-1],c[n]));return Math.min(m,ang(c[c.length-2],c[c.length-1],c[1]));};
          for(const q of P){const o=P.filter(x=>x!==q);for(let i=0;i<o.length;i++)for(let j=0;j<o.length;j++)for(let k=0;k<o.length;k++){if(i===j||j===k||i===k)continue;const A=o[i],B=o[j],C=o[k];if(!inTri(q,A,B,C))continue;const m=legs([q,A,B,C]);if(m>=22&&(!best||m>best.m))best={m,o:[q,A,B,C]};}}
          if(best){order=best.o;close=best.o[1];what='Knot';}}
        if(!order&&P.length>=5){const c=P.slice(0,5),cx=c.reduce((a,t)=>a+t.x,0)/5,cy=c.reduce((a,t)=>a+t.y,0)/5;order=c.sort((a,b)=>Math.atan2(a.y-cy,a.x-cx)-Math.atan2(b.y-cy,b.x-cx));close=order[0];what='Lens';}
        if(!order&&P.length>=3){let best=null;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++){const m=minAng(P[i],P[j],P[k]);if(m>=30&&(!best||m>best.m))best={m,o:[P[i],P[j],P[k]]};}if(best){order=best.o;close=order[0];what='Prism';}} // (a leg pinched under the game's Min leg angle will not close)
        if(order){stat._wvAt=now;if(s.shining)await tap(400,250,{button:'right'});await sleep(150);const d=await slot('weave');
          if(d){await tap(d.box[0]+d.box[2]/2,d.box[1]+d.box[3]/2);await sleep(250);
            const dbg=[];{const s1=await S();dbg.push('armed:'+s1.con);}
            for(const q of [...order,close]){const t=(await S()).things.find(x=>x.id===q.id);if(!t)break;await tap(t.x+s.ox,t.y+s.oy,{id:q.id});await sleep(400);const s2=await S();dbg.push(s2.chain+'/'+s2.bonds);}
            await sleep(300);const w2=(await S()).inv.weave;say(`Weave: ${what} pattern through ${order.length} Points (${w2<s.inv.weave?'formed':'did not form'}) [${dbg.join(' ')}]`);stat.weaves=(stat.weaves||0)+(w2<s.inv.weave?1:0);
            await tap(400,250,{button:'right'});await sleep(150);}
          job=null;continue;}}
      // String: load the shining pigments and fire them at a heavy, balanced pigment, so they merge into it on purpose (a String shot homes on what it is aimed at)
      if(!GATHER&&!stat._cry&&(s.inv.dial||0)>0&&!(stat._strAt>now-25000)){ // (not while a white is farmed: dive 8 of the test lost a white of m151 the moment a String fired)
        const T0=pig.filter(t=>t.tri>=0.15&&t.mass>=60&&t.mass<202).sort((a,b)=>b.mass-a.mass)[0];
        const L=T0&&pig.filter(t=>t!==T0&&t.mass>=5&&!(rest.get(t.id)>now-3000)).sort((a,b)=>Math.hypot(a.x-T0.x,a.y-T0.y)-Math.hypot(b.x-T0.x,b.y-T0.y)).slice(0,Math.max(1,s.shineMax));
        if(T0&&L.length){stat._strAt=now;if(s.shining)await tap(400,250,{button:'right'});await sleep(150);for(const q of L)await shine(q,'load');job=null;
          const d=await slot('dial');if(d){await tap(d.box[0]+d.box[2]/2,d.box[1]+d.box[3]/2);await sleep(250);s=await S();const t2=s.things.find(x=>x.id===T0.id);
            if(t2){let best=null;for(let k=0;k<12;k++){const a=k/12*6.2832,x=t2.x+Math.cos(a)*30,y=t2.y+Math.sin(a)*30;const clear=!s.things.some(o=>Math.hypot(o.x-x,o.y-y)<24)&&!hidden(x+s.ox,y+s.oy);if(clear){best=[x,y];break;}} // empty space just beside the target (a dab on a thing would shine it)
              if(best){await tap(best[0]+s.ox,best[1]+s.oy);stat.strings=(stat.strings||0)+1;say(`String: fired ${L.length} pigment(s) at #${T0.id} ${T0.fx} m${T0.mass} tri${T0.tri}`);}}
            await sleep(300);await tap(400,250,{button:'right'});await sleep(150);}
          continue;}}
      // a) ride: shine the heaviest moving puller (it gathers along its path)
      const ride=pig.filter(t=>!t.on&&PULL.has(t.fx)&&sp(t)>0.4&&t.life>2500&&!(rest.get(t.id)>now-4000)).sort((a,b)=>b.mass*sp(b)-a.mass*sp(a))[0];
      if(ride&&await shine(ride,'ride')){rest.set(ride.id,now);stat.ride++;say(`ride #${ride.id} ${ride.fx} m${ride.mass} v${sp(ride).toFixed(1)} tri${ride.tri} life${ride.life}`);continue;}
      const idle=pig.filter(t=>!t.on&&t.life>1500&&!(rest.get(t.id)>now-3000)&&!hidden(t.x+s.ox,t.y+s.oy)).sort((a,b)=>b.mass-a.mass)[0];
      if(idle&&s.shining<s.shineMax&&await shine(idle,'idle')){rest.set(idle.id,now);stat.idle=(stat.idle||0)+1;say(`shine #${idle.id} ${idle.fx} m${idle.mass}`);continue;}
      // c) scatter: wake a pushing grain in the thickest, most mixed dust
      const cand=s.dust.filter(d=>PUSH.has(s.fxOrder[d[2]])&&d[0]>30&&d[0]<s.W-30&&d[1]>30&&d[1]<s.H-110);
      let best=null;for(let i=0;i<cand.length;i+=Math.max(1,Math.floor(cand.length/150))){const d=cand[i],around=s.dust.filter(e=>near(e,d[0],d[1],60)),n=around.length;
        const c=[0,0,0];for(const e of around)c[[0,0,1,2,2,0][e[2]]]++; // (rough primaries: red-ish / yellow-ish / blue-ish)
        const sc=n*(0.5+Math.min(...c)/Math.max(1,...c));if(!best||sc>best.sc)best={d,sc,n};}
      if(best){await tap(best.d[0]+s.ox,best.d[1]+s.oy);await sleep(150);const s2=await S(),w=s2.things.find(t=>t.on);
        if(w){job={id:w.id,kind:'scatter',since:Date.now()};stat.scatter++;say(`scatter: woke ${w.fx} #${w.id} in dust ${best.n}`);}}
    }
    { // frozen? (nothing woken moves, nothing shines, for a while): say what is up, screenshot it, and try Esc
      const sig=th.slice(0,12).map(t=>t.x+','+t.y).join(';')+'|'+s.dormant;if(sig!==stat._sig){stat._sig=sig;stat._sigAt=now;}
      else if(now-stat._sigAt>8000&&th.length){stat._sigAt=now;stat.frozen=(stat.frozen||0)+1;say(`  FROZEN? paused ${s.paused} ts ${s.ts} shown ${JSON.stringify(s.shown)}`);if(SHOTS||process.env.FROZE)await p.screenshot({path:`${SHOTS||process.env.FROZE}/frozen_${Date.now()}.png`});}}
    if(SHOTS&&now-t0>shot*15000){await p.screenshot({path:`${SHOTS}/bot${String(shot).padStart(2,'0')}.png`});shot++;}
    await sleep(100);
  }
  s=await S();const k={},top=s.things.filter(t=>t.kind==='pigment').sort((a,b)=>b.mass-a.mass).slice(0,5).map(t=>`${t.fx} m${t.mass} tri${t.tri}`);for(const t of s.things)k[t.kind]=(k[t.kind]||0)+1;
  delete stat._gt;delete stat._gs;delete stat._m;delete stat._sig;delete stat._pz;delete stat._unw;delete stat._tries;delete stat._spAt;delete stat._strAt;delete stat._wvAt;delete stat._nt;delete stat._escAt;delete stat._pk;delete stat._pkAt;delete stat._sigAt;say(`SIGHTINGS seen ${JSON.stringify(seenN)} · collected ${JSON.stringify(gotN)} · gone otherwise ${JSON.stringify(goneN)} · purse gained ${JSON.stringify(gain)}`);sight({ev:'end',seen:seenN,collected:gotN,gone:goneN,gained:gain});stat.sightings={seen:seenN,collected:gotN,gained:gain};say(`END ${JSON.stringify(stat)}\n   dust left ${s.dormant}, things ${JSON.stringify(k)}, heaviest: ${top.join(' | ')}`);
  if(SHOTS)await p.screenshot({path:`${SHOTS}/bot_end.png`});
  return stat;}
module.exports=playSurface;
if(require.main===module)(async()=>{const c=await start();await playSurface(c,SECS,GATHER,SHOTS);await c.b.close();})();
