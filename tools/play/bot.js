// An automated player for the surface. It reads the surface as data (?sense=1: playSense, read only)
// and acts only as a player would: left clicks to wake/shine, a right click to stop shining.
// Run (game served on :8765): node tools/play/bot.js [seconds]   env SHOTS=<dir> for a screenshot every 15 s
// NET=dim: only Dim remnants are netted (Bright ones are left for the clear). NET=0: remnants are left lying: a bright clear counts each one left at 10 × its energy, where the net (without Bright processing) takes it as 1.
// GATHER=1: once a point stands, a THROW grain is woken just behind a remnant or pigment, on the far side from the heaviest point, so it is pushed in.
// Strategy (what the colours do): THROW/FLING grains woken where the dust is thick send pigments flying through it;
// a moving pigment takes in the dust it crosses (unshined, it costs no life); a moving puller (WHIRL/CATCH/ORBIT)
// shone while it travels sweeps a wider lane. Nothing is let burn out: shining stops before life runs low.
const start=require('./start.js');
const SECS=+(process.argv[2]||1200),SHOTS=process.env.SHOTS||'',GATHER=!!process.env.GATHER; // GATHER=1: herd everything into the heaviest point (no net, no shining out)
const PUSH=new Set(['THROW','FLING']),PULL=new Set(['WHIRL','CATCH','ORBIT']);
async function playSurface({p,S,sleep},SECS,GATHER,SHOTS){let s=await S();const tap=(x,y,o)=>Number.isFinite(x)&&Number.isFinite(y)?p.mouse.click(x,y,o):Promise.resolve();const dust0=Math.max(s.dormant,Math.round(s.W*s.H/400)); // (the surface full: one grain a 20px cell, so a surface resumed half done still knows its endgame) (tap: a thing with no place yet is not clicked)
  const SPEED=+(process.env.SPEED||1);for(let i=0;i<6&&s.speed!==SPEED;i++){const sc=s.dock.find(d=>d.k==='speedctl');if(!sc)break;await tap(sc.box[0]+sc.box[2]/2,sc.box[1]+sc.box[3]/2);await sleep(200);s=await S();} // the dock's game speed (1×, 2×, 4×, 8×)
  const inBox=(b,x,y,m)=>b&&x>b[0]-m&&x<b[0]+b[2]+m&&y>b[1]-m&&y<b[1]+b[3]+m,hidden=(x,y)=>s.dock.some(d=>inBox(d.box,x,y,8))||inBox(s.feedBox,x,y,6); // under the dock or the feed: a click there lands on the panels
  const flip=async()=>{const f=s.feedBox;if(f&&f[2]>0){await tap(f[0]+f[2]/2,f[1]+f[3]/2);await sleep(400);s=await S();}}; // a click on the feed moves the dock to the other edge
  const tapClear=async(x,y)=>{if(hidden(x,y))await flip();await tap(x,y);};
  const slot=async k=>{for(let i=0;i<5;i++){const d=s.dock.find(x=>x.k===k);if(d)return d;if(s.shining)await tap(400,250,{button:'right'});await tap(400,250,{button:'right'});await sleep(250);s=await S();}return null;}; // a dock item: right clicks (nothing shining) step through the dock's sets until it shows
  const t0=Date.now(),seen=new Map(),rest=new Map(),tried=new Map(),stat={scatter:0,ride:0,stop:0,collect:0,points:0,dims:0,peak:0};
  const say=m=>console.log(`${((Date.now()-t0)/1000).toFixed(1).padStart(6)}s ${m}`);
  const sp=t=>Math.hypot(t.vx,t.vy),near=(d,x,y,r)=>Math.hypot(d[0]-x,d[1]-y)<=r;
  const fps=await p.frames()[1].evaluate(()=>new Promise(r=>{let n=0;const t=performance.now(),k=()=>{n++;performance.now()-t<1000?requestAnimationFrame(k):r(n);};requestAnimationFrame(k);}));
  say(`fps ${fps}  dust ${s.dormant}  need mass > ${s.collMass}`);
  let job=null,shot=0; // job: what is shining now and why {id,kind,since,last}
  const stop=async why=>{await tap(640,400,{button:'right'});stat.stop++;if(job)rest.set(job.id,Date.now());say(`  stop #${job&&job.id} (${why})`);job=null;await sleep(120);};
  const shine=async(t,kind)=>{const t2=(await S()).things.find(x=>x.id===t.id);if(!t2)return false;if(hidden(t2.x+s.ox,t2.y+s.oy))await flip(); // under the dock: the dock goes to the other edge first
    await tap(t2.x+s.ox,t2.y+s.oy);job={id:t.id,kind,since:Date.now(),m0:t.mass};
    await sleep(60);{const t3=(await S()).things.find(x=>x.id===t.id);stat.shines=(stat.shines||0)+1;if(t3&&!t3.on)stat.miss=(stat.miss||0)+1;} /* a shine that did not take: counted (at 4x a moving target can be missed) */
    return true;};
  while(Date.now()-t0<SECS*1000){
    s=await S();const now=Date.now();if(s.cleared){say('CLEARED '+JSON.stringify(s.clear));stat.cleared=1;stat.clear=s.clear;break;}if(s.dark&&!stat.dark){stat.dark=1;say('*** DARK REMNANT');}
    const th=s.things,pig=th.filter(t=>t.kind==='pigment');
    for(const t of th){const k=seen.get(t.id);if(k!==t.kind){if(t.kind==='point'){stat.points++;say(`** POINT #${t.id} mass ${t.mass}${t.mass>15000?' (bright fusion)':''}`);}else if(/neutron|magnetic|pulsing/.test(t.kind)){say(`exotic ${t.kind} #${t.id} m${t.mass}`);}else if(t.kind==='brown'){stat.dims++;say(`dim remnant #${t.id} m${t.mass}`);}seen.set(t.id,t.kind);}if(t.kind==='pigment')stat.peak=Math.max(stat.peak,t.mass);}
    // remnants lying about (not points): take them, whatever is shining (a click on a remnant takes it, it wakes nothing)
    const rem=!GATHER&&process.env.NET!=='0'&&th.find(t=>t.kind!=='pigment'&&t.kind!=='point'&&(process.env.NET!=='dim'||t.kind==='brown')&&!(rest.get('r'+t.id)>now-4000));
    if(rem){const r2=(await S()).things.find(t=>t.id===rem.id);if(r2){await tap(r2.x+s.ox,r2.y+s.oy);rest.set('r'+rem.id,now+3000);tried.set(rem.id,rem.kind);say(`net over ${rem.kind} #${rem.id} m${rem.mass}`);await sleep(150);continue;}}
    for(const[id,k]of tried)if(!th.some(t=>t.id===id)){tried.delete(id);stat.collect++;stat[k]=(stat[k]||0)+1;say(`  taken: ${k} #${id}`);} // (the net draws it in, then flips: it is gone a moment later)
    if(now-(stat._m||0)>30000){stat._m=now;const dm=s.dust.reduce((a,d)=>a+d[3],0),tm=th.reduce((a,t)=>a+t.mass,0);const hp=th.filter(t=>t.kind==='point').sort((a,b)=>b.mass-a.mass)[0];say(`  heaviest point ${hp?hp.mass:'-'}${s.dark?'  DARK REMNANT':''}  mass: dust ${Math.round(dm)} + woken ${tm} = ${Math.round(dm+tm)} (${s.dormant} grains, ${pig.length} pigments, ${th.length-pig.length} other)`);}
    // derisk: a Point at WARNING (half the Dark Remnant mass) or DANGER is unwound with a Spindle, before it meets another or dies into a Dark Remnant
    if(!GATHER&&s.risk.length&&(s.inv.leash||0)>=5&&!(stat._unw>now-4000)){stat._unw=now;const r=th.find(t=>t.id===s.risk[0].id);const d=r&&await slot('leash');
      if(d){await tap(d.box[0]+d.box[2]/2,d.box[1]+d.box[3]/2);await sleep(200);const r2=(await S()).things.find(t=>t.id===r.id);if(r2)await tap(r2.x+s.ox,r2.y+s.oy);await sleep(300);await tap(400,250,{button:'right'});stat.unwind=(stat.unwind||0)+1;say(`Spindle: unwound Point #${r.id} m${r.mass} (risk ${s.risk[0].risk})`);job=null;continue;}}
    if(!GATHER&&s.risk.length&&!((s.inv.leash||0)>=5)){const r=th.find(t=>t.id===s.risk[0].id);if(r){ // no Spindles to spare: mop it (a hold on a Point drains its life) so it dies at WARNING, into an exotic remnant, before it can reach DANGER or meet another
      if(s.shining){await tap(400,250,{button:'right'});await sleep(150);}await p.mouse.move(r.x+s.ox,r.y+s.oy);await p.mouse.down();const h0=Date.now();
      while(Date.now()-h0<15000){await sleep(200);const t=(await S()).things.find(x=>x.id===r.id);if(!t||t.kind!=='point')break;await p.mouse.move(t.x+s.ox,t.y+s.oy);}
      await p.mouse.up();stat.mopped=(stat.mopped||0)+1;say(`mopped Point #${r.id} m${r.mass} (risk ${s.risk[0].risk})`);job=null;continue;}}
    const cur=job&&th.find(t=>t.id===job.id);
    if(job&&!cur){say(`  #${job.id} is gone (taken in / collapsed)`);job=null;}
    if(cur){ // tend what is shining
      if(cur.kind!=='pigment'){job=null;continue;}
      if(cur.life<1000&&!cur.ready&&job.kind!=='finish'){await stop(`life ${cur.life}, m${cur.mass} tri${cur.tri}`);continue;}
      if(job.kind==='ride'&&sp(cur)<0.15&&now-job.since>1500){await stop(`stalled m${cur.mass}`);continue;}
      if(job.kind==='herd'){const o=th.find(t=>t.id===job.tgt),h=th.find(t=>t.id===job.to);if(!o||!h||now-job.since>1800||(sp(o)>1&&now-job.since>600)){await stop(`herded #${job.tgt}${o?' v'+sp(o).toFixed(1):' (taken in)'}`);continue;}}
      if(job.kind==='scatter'){const busy=s.dust.filter(d=>near(d,cur.x,cur.y,40)).length;if(now-job.since>2500&&busy<2){await stop(`pushed clear, m${cur.mass}`);continue;}}
    }
    if(!cur){
      // endgame: little dust left, so a lopsided pigment will never balance; shine it out (a dim remnant, taken in the net) so the surface can clear
      if(!GATHER&&s.dormant<dust0*(+process.env.FINISH_AT||0.12)){const F=pig.filter(t=>!t.on&&!((stat._tries||{})[t.id]>=3)&&(s.dormant===0||!(t.tri>=0.15&&t.mass>120))).sort((a,b)=>b.mass-a.mass).slice(0,s.shineMax); // as many as the nib can shine at once
        if(F.length){const ids=[];stat._tries=stat._tries||{};for(const f of F){stat._tries[f.id]=(stat._tries[f.id]||0)+1;if(await shine(f,'finish'))ids.push(f.id);}stat.finish=(stat.finish||0)+ids.length;say(`finish: shine out ${F.map(f=>'#'+f.id+' '+f.fx+' m'+f.mass+' @'+f.x+','+f.y).join(', ')}`);
          await sleep(200);const lt=F[F.length-1],l2=(await S()).things.find(x=>x.id===lt.id);if(l2)await p.mouse.move(l2.x+s.ox,l2.y+s.oy);await p.mouse.down(); // a hold while they shine mops their life away (every one shining)
          const h0=Date.now();while(Date.now()-h0<12000){await sleep(150);const T=(await S()).things;if(!ids.some(id=>{const t=T.find(x=>x.id===id);return t&&t.kind==='pigment';}))break;}
          await p.mouse.up();
          {const h1=Date.now();while(Date.now()-h1<90000){const T=(await S()).things;if(!ids.some(id=>{const t=T.find(x=>x.id===id);return t&&t.kind==='pigment'&&t.on;}))break;await sleep(500);}} // the hold no longer drains (an overheated nib): let them shine out on their own
          job=null;await sleep(300);continue;}
        if(!pig.some(t=>t.on)&&s.dust.length){const vis=s.dust.filter(g=>!hidden(g[0]+s.ox,g[1]+s.oy)),hid=s.dust.filter(g=>hidden(g[0]+s.ox,g[1]+s.oy));
          let gs=vis.slice(0,Math.max(1,s.shineMax));
          if(!gs.length){ // every grain left is under the dock or the feed: wake what is beside one (its effect reaches it), else give the surface up for now
            const g=hid[0],nb=th.filter(t=>!hidden(t.x+s.ox,t.y+s.oy)&&Math.hypot(t.x-g[0],t.y-g[1])<60).sort((a,b)=>Math.hypot(a.x-g[0],a.y-g[1])-Math.hypot(b.x-g[0],b.y-g[1]))[0];
            if((stat.hiddenLeft||0)%2===0){await flip();stat.hiddenLeft=(stat.hiddenLeft||0)+1;continue;}
            if(nb){await tap(nb.x+s.ox,nb.y+s.oy);await sleep(1500);continue;}
            stat.hiddenLeft=(stat.hiddenLeft||0)+1;if(stat.hiddenLeft>40){say(`  giving up: ${hid.length} grain(s) only under the panels, e.g. ${JSON.stringify(hid[0])}`);stat.gaveUp=1;for(const t of (await S()).things.filter(t=>t.kind!=='pigment'&&t.kind!=='point')){await tapClear(t.x+s.ox,t.y+s.oy);await sleep(300);}break;}}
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
      // a) ride: shine the heaviest moving puller (it gathers along its path)
      const ride=pig.filter(t=>PULL.has(t.fx)&&sp(t)>0.4&&t.life>2500&&!(rest.get(t.id)>now-4000)).sort((a,b)=>b.mass*sp(b)-a.mass*sp(a))[0];
      if(ride&&await shine(ride,'ride')){stat.ride++;say(`ride #${ride.id} ${ride.fx} m${ride.mass} v${sp(ride).toFixed(1)} tri${ride.tri} life${ride.life}`);continue;}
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
    {const k=s.dormant+'|'+pig.length+'|'+th.length;if(k!==stat._pk){stat._pk=k;stat._pkAt=now;}else if(now-stat._pkAt>180000&&s.dormant<dust0*0.12){say(`  giving up: nothing has changed for 3 minutes (${s.dormant} grains, ${pig.length} pigments, ${th.length-pig.length} remnants)`);stat.gaveUp=1;for(const t of (await S()).things.filter(t=>t.kind!=='pigment'&&t.kind!=='point')){await tapClear(t.x+s.ox,t.y+s.oy);await sleep(300);}break;}} // the endgame stalled
    if(s.paused||s.speed<SPEED){const sc=s.dock.find(d=>d.k==='speedctl'); // paused (the speed button cycles round to Pause, or Esc): the speed button plays on (Pause → 1× → 2× → 4×)
      if(s.paused&&!stat._pz){stat._pz=1;say('  paused: playing on');}
      if(sc&&!(stat._spAt>now-600)){stat._spAt=now;await tap(sc.box[0]+sc.box[2]/2,sc.box[1]+sc.box[3]/2);await sleep(250);continue;}
      if(!sc&&s.paused){await p.keyboard.press('Escape');await sleep(500);continue;}}else stat._pz=0;
    if(SHOTS&&now-t0>shot*15000){await p.screenshot({path:`${SHOTS}/bot${String(shot).padStart(2,'0')}.png`});shot++;}
    await sleep(100);
  }
  s=await S();const k={},top=s.things.filter(t=>t.kind==='pigment').sort((a,b)=>b.mass-a.mass).slice(0,5).map(t=>`${t.fx} m${t.mass} tri${t.tri}`);for(const t of s.things)k[t.kind]=(k[t.kind]||0)+1;
  delete stat._m;delete stat._sig;delete stat._pz;delete stat._unw;delete stat._tries;delete stat._spAt;delete stat._pk;delete stat._pkAt;delete stat._sigAt;say(`END ${JSON.stringify(stat)}\n   dust left ${s.dormant}, things ${JSON.stringify(k)}, heaviest: ${top.join(' | ')}`);
  if(SHOTS)await p.screenshot({path:`${SHOTS}/bot_end.png`});
  return stat;}
module.exports=playSurface;
if(require.main===module)(async()=>{const c=await start();await playSurface(c,SECS,GATHER,SHOTS);await c.b.close();})();
