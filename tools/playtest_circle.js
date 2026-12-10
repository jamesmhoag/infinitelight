// A new game each run. Aims at closing circle N in light within a day, with the whole kit, and keeps a day-by-day timeline.
// Plan: tear one pool of every circle inside N-1 first (so no inner circle can close and shift the rings), tear the pools of circle N-1 beside circle N (each scours up to three of N's pools), dive circle N's own pools in light, strings for moves that take no time, a spindle to unwind a pale pool of N-1 so it too can be torn; the Wake-up call, the Clock smith, and a Rudder/Motor to keep the helm through a tear.
const KIND=process.argv[7]||'bright',FARM=process.argv[8]!=null?+process.argv[8]:0.7,SLIM=process.argv[9]!=null?+process.argv[9]:99; // SLIM: string moves allowed a turn (a time of day; 1 = a string only as that turn's move) // FARM: of what a full dive would net, what is netted before letting the sheet tear (farm too far and there is not the mass left to tear)
const {chromium}=require('playwright');const Y=+process.argv[2]||60,DAYS=+process.argv[3]||7,OUT=process.argv[4]||'circle.json',N=+process.argv[5]||3,SPD=+process.argv[6]||2;
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1300,height:850}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{try{if(!sessionStorage.getItem('x')){localStorage.clear();localStorage.setItem('il_name_v1','Tester');sessionStorage.setItem('x',1);}}catch(e){}});
await p.goto('http://localhost:8765/Surface_Map_HUB.html',{waitUntil:'load'});
await p.waitForFunction(()=>typeof nebReady!=='undefined'&&nebReady&&phase==='move',null,{timeout:60000});await p.waitForTimeout(3000);
await p.evaluate(([N,KIND,SLIM])=>{window._K=KIND;const n=document.getElementById('nameAsk');if(n)n.classList.remove('show');if(currentView==='overlay'){currentView='map';showNeb(false);}T.mapSleepStepMs=40;T.mapCollapseMs=200;window._N=N;window._SL=SLIM;window._S={tears:0,unwound:0,strings:0,clears:0,bought:{},TL:[]};},[N,KIND,SLIM]);
let guard=0;
while(guard++<30000){
  await p.evaluate(()=>{if(currentView==='overlay'){currentView='map';showNeb(false);if(nightSleep!=null){const h=nightSleep,ts=nightSing;nightSleep=nightSing=null;sleepUntil(h);setTimeout(()=>singDraw(ts),900);}evPump&&evPump();}if(shopUI)closeShop();const r=document.getElementById('day-report');if(r&&r.classList.contains('show'))closeDayReport();});
  const st=await p.evaluate(()=>({day,clock,phase,asleep:!!asleep}));if(st.day>DAYS)break;
  if(st.phase==='collapse'||st.asleep){await p.waitForTimeout(100);continue;}
  if(st.phase==='gameover'){console.log('GAMEOVER',await p.evaluate(()=>day+' '+clock+' '+gameOverReason));break;}
  const r=await p.evaluate(([Y,SPD,FARM])=>{const N=_N,out=[],S=_S;let budget=Math.round(inv.bright||0);
    const buy=(id,why)=>{const it=shopItem(id);if(!it)return false;const pr=shopPrice(it,run);if(it.cur!=='bright'||budget<pr)return false;const s=shopList().find(x=>x.id===it.shop);if(!s||!s.lit)return false;const far=!shopHere(s.key),pend=pond.filter(d=>d.flot&&d.good&&d.good.give&&!d.good.open).length;if(far&&(!disc.has('cat:'+it.shop)||pend>=3||it.fx.clock||it.fx.wake))return false; /* away from it: order from its catalogue (the desk drawer), at most three boxes afloat */budget-=pr;const u=shopUI;if(far)shopUI={id:it.shop,rank:s.rank||3,key:s.key,cat:true};shopBuy(it);if(far){shopUI=u;S.orders=(S.orders||0)+1;}S.bought[id]=(S.bought[id]||0)+1;out.push((shopHere(s.key)?'buy ':'order ')+id+' '+pr+(why?' ('+why+')':''));return true;};
    const R=n=>ring(n).map(([q,r])=>K(q,r)).filter(x=>cells[x]),isB=x=>cells[x]&&cells[x].cap&&cells[x].kind!=='dark',open=x=>cells[x]&&!cells[x].cap&&!cells[x].isVoid&&!cells[x].flot&&!cells[x].ice,rg=x=>cellRing(...parseK(x));
    const rN=R(N),rNopen=rN.filter(open),rNbad=rN.filter(x=>cells[x].rift||cells[x].cap&&cells[x].kind==='dark'||cells[x].ice||cells[x].flot),gain=x=>neighbors(...parseK(x)).map(([q,r])=>K(q,r)).filter(y=>rg(y)===N&&open(y)).length;
    // the inner circles must never close (they would fall in and shift the rest): one tear in each keeps it open
    const innerSafe=n=>R(n).some(x=>cells[x].rift||cells[x].cap&&cells[x].kind==='dark');
    const has=id=>disc.has('up:'+id);if(S.sDay!==day+':'+clock){S.sDay=day+':'+clock;S.sN=0;}const sOK=()=>S.sN<_SL;
    const saving=_K==='bright'&&!has('shoes'); // (saving for the shoes: nothing else bought but the bare minimum)
    if(!saving&&S.wakeDay!==day&&buy('wakecall','dawn start'))S.wakeDay=day;
    if(!has('chest_bright')&&budget>=900)buy('chest_bright','room in the chest');
    if(_K==='bright'){if(!has('armoire'))buy('armoire','to dress from');if(has('armoire')&&!has('shoes'))buy('shoes','to cross pale water');}
    if(_K==='rift'){if(!has('cap_leash50'))buy('cap_leash50','room for spindles');for(let i=(inv.leash||0);i<(has('cap_leash50')?30:10);i++)if(!buy('spindle'))break;}
    if(!has('cap_dial50')&&(inv.dial||0)>=8)buy('cap_dial50','room for strings');
    if(!saving&&!has('motor')&&!has('rudder'))buy('rudder','keep the helm through a tear');
    if(!saving&&!has('motor'))buy('motor','steady through tears and midnight');
    for(let i=(inv.dial||0);i<(saving?3:has('cap_dial50')?20:8);i++)if(!buy('string'))break;
    if(!saving)for(let i=(inv.leash||0);i<6;i++)if(!buy('spindle'))break;
    {const left=Math.floor((24-clock)/3),need=Math.ceil(rNopen.length/2);if((S.clockN||0)<SPD&&S.clockDay!==day+':'+clock&&clock>=9&&clock<=18&&rNopen.length&&need>=left){const H={twilight:3,dawn:6,morning:9,noon:12,afternoon:15,dusk:18},back=CLOCK_HOURS[Math.max(0,CLOCK_HOURS.indexOf(clock)-1)],id=Object.keys(H).find(k=>H[k]===back);if(id&&buy(id,'turn the clock back an hour')){S.clockDay=day+':'+clock;S.clockN=(S.clockN||0)+1;}}}
    if(!saving&&!has('proc_bright'))buy('proc_bright','more from each gem');
    if(has('chest_bright')&&!has('cooler'))buy('cooler','six drinks a barrel');
    if(drinks<=1&&!bottle&&!buy('refill','the barrel filled, ordered from afar'))buy('water');
    {const[bx,by]=a2w(pQ,pR);for(const d of pond.slice())if(d.flot&&d.good&&d.good.give&&!d.good.open&&Math.hypot(d.x-bx,d.y-by)<=HEX*2.2){openLakeGood(d);out.push('opened a delivery');}}
    const k=K(pQ,pR),c=cells[k],rr=c?cellRing(c.q,c.r):0;
    const KD=_K;
    if(rN.length<6*N&&!tired()&&!dry()){ // the spill has not spread to circle N yet: let the hours pass (each crossing is one), staying inside it and touching nothing that would hold the spill back
      if(_K!=='bright'&&c&&open(k)&&rr>=1&&rr<=N-2&&c.v>0&&phase==='move'&&budget<1500){const fb=Math.round(c.v*Y*FARM);jot('dive',{ring:rr,v:+c.v.toFixed(2)});riftCell(k,Math.random()*Math.PI,true,{rift:1},null);if(fb)neb({cmd:'award',kind:'bright',n:fb});neb({cmd:'award',kind:'dial',n:2});S.tears++;if(phase==='captured')phase='move';out.push('FARM tear r'+rr+' +'+fb);return out;}
      const M0=getMoves().filter(m=>cellRing(m.q,m.r)<N);if(M0.length){const m=M0[(Math.random()*M0.length)|0];doMove(m.q,m.r);out.push('wait for the spill (circle '+N+': '+rN.length+' of '+6*N+')');return out;}}
    if(KD!=='bright'){ // a circle of tears, or a dark one: every pool of the circle itself, nothing else touched
      const bad=rN.filter(x=>KD==='dark'?(cells[x].rift||cells[x].cap&&cells[x].kind!=='dark'):(cells[x].cap&&cells[x].kind==='dark'));
      if(c&&open(k)&&rr===N&&phase==='move'&&!bad.length){jot('dive',{ring:rr,v:+c.v.toFixed(2)});if(KD==='dark'){completeCaptureForCell(k,'dark',{},{pigment:300},null);S.clears++;}else{const fb=Math.round(c.v*Y*FARM);riftCell(k,Math.random()*Math.PI,true,{rift:1},null);if(fb)neb({cmd:'award',kind:'bright',n:fb});S.tears++;}neb({cmd:'award',kind:'dial',n:2});S.dives=(S.dives||0)+1;if(S.dives%3===0)neb({cmd:'award',kind:'leash',n:1});if(phase==='captured')phase='move';out.push((KD==='dark'?'DARK':'TEAR')+' r'+N);return out;}
      if(KD==='rift'&&!bad.length){const pale=rN.filter(x=>isB(x));if(pale.length&&(inv.leash||0)>=spinCost(pale[0])){const nearest=pale.sort((a,b)=>dist(pQ,pR,...parseK(a))-dist(pQ,pR,...parseK(b)))[0];unclear(nearest);S.unwound++;out.push('unwind '+nearest);return out;}}
      const tg=bad.length?[]:rN.filter(open).map(x=>[x,2]);
      if(!tg.length){if(canRest()){out.push('circle '+N+' left: '+rN.filter(x=>!(KD==='dark'?cells[x].cap&&cells[x].kind==='dark':cells[x].rift)).length+(bad.length?' (spoiled: '+bad.length+')':''));rest();out.push('rest');}else out.push('stuck');return out;}
      for(const[x]of tg){const[q,r]=parseK(x);if(sOK()&&(inv.dial||0)>=1&&straight(q,r)&&!riftBetween(pQ,pR,q,r)&&dist(pQ,pR,q,r)*MC('mapStringCost')<=(inv.dial||0)&&x!==k){stringMove(q,r);S.strings++;S.sN++;out.push('string to '+x);return out;}}
      const M2=getMoves();if(dry()||tired()||!M2.length){if(canRest()){out.push('circle '+N+' left: '+tg.length);rest();out.push('rest'+(dry()?' (dry)':tired()?' (midnight)':' (no moves)'));}else out.push('stuck');return out;}
      const dd2=m=>Math.min(...tg.map(([x])=>dist(m.q,m.r,...parseK(x))));M2.sort((a,b)=>dd2(a)-dd2(b));doMove(M2[0].q,M2[0].r);out.push('move');return out;}
    if(c&&open(k)&&c.v>0&&phase==='move'&&!rNbad.length){
      const tearHere=(rr<N-1&&!innerSafe(rr))||(rr===N-1&&gain(k)>=1);
      if(tearHere){jot('dive',{ring:rr,v:+c.v.toFixed(2)});const g=gain(k),fb=Math.round(c.v*Y*FARM);riftCell(k,Math.random()*Math.PI,true,{rift:1},null);if(fb){neb({cmd:'award',kind:'bright',n:fb});neb({cmd:'award',kind:'dim',n:fb*4});}neb({cmd:'award',kind:'dial',n:2});S.tears++;if(phase==='captured')phase='move';out.push('TEAR r'+rr+(rr===N-1?' +'+g+' of circle '+N:' (keeps circle '+rr+' open)'));return out;}
      if(rr>=N||rr<N-1&&innerSafe(rr)){const br=Math.round(c.v*Y),dm=br*4;jot('dive',{ring:rr,v:+c.v.toFixed(2)});completeCaptureForCell(k,'bright',{bright:br,dim:dm},{pigment:300},null);neb({cmd:'award',kind:'bright',n:br});neb({cmd:'award',kind:'dim',n:dm});neb({cmd:'award',kind:'dial',n:2});if(S.clears%3===2)neb({cmd:'award',kind:'leash',n:1});S.clears++;if(phase==='captured')phase='move';out.push('clear r'+rr+' +'+br);return out;}}
    // a pale pool of N-1 beside open pools of N: unwind it so it can be torn
    const tN1=R(N-1).filter(x=>open(x)&&gain(x)>=1);
    if(!tN1.length&&rNopen.length&&!rNbad.length){const cand=R(N-1).filter(x=>isB(x)&&gain(x)>=1).sort((a,b)=>gain(b)-gain(a));if(cand.length&&(inv.leash||0)>=spinCost(cand[0])){unclear(cand[0]);S.unwound++;out.push('unwind '+cand[0]+' (gain '+gain(cand[0])+')');return out;}}
    const inner=[];for(let n=1;n<N-1;n++)if(!innerSafe(n))inner.push(...R(n).filter(open).map(x=>[x,5]));
    const tgts=rNbad.length?[]:[...inner,...R(N-1).filter(x=>open(x)&&gain(x)>=1).map(x=>[x,gain(x)*3]),...rNopen.map(x=>[x,2])];
    const left=()=>'circle '+N+' left: '+rN.filter(x=>!isB(x)).map(x=>{const t=cells[x];return x+(t.flot?':flot':t.ice?':ice':t.rift?':rift':t.cap?':'+t.kind:':open');}).join(' ');
    if(!tgts.length){if(canRest()){out.push(left());rest();out.push('rest (done or spoiled)');}else out.push('stuck');return out;}
    tgts.sort((a,b)=>b[1]-a[1]);
    for(const[x]of tgts){const[q,r]=parseK(x);if(sOK()&&(inv.dial||0)>=1&&straight(q,r)&&!riftBetween(pQ,pR,q,r)&&dist(pQ,pR,q,r)*MC('mapStringCost')<=(inv.dial||0)&&x!==k){stringMove(q,r);S.strings++;S.sN++;out.push('string to '+x+' r'+rg(x));return out;}}
    // two strings: by a straight hop to a pool from which the target is straight
    for(const[x]of tgts){const[q,r]=parseK(x);for(const m in cells){const t=cells[m];if(!open(m)||m===k||!straight(t.q,t.r))continue;const d1=dist(pQ,pR,t.q,t.r),d2=dist(t.q,t.r,q,r);if(sOK()&&d2>0&&(t.q===q||t.r===r||t.q+t.r===q+r)&&(d1+d2)*MC('mapStringCost')<=(inv.dial||0)&&!riftBetween(pQ,pR,t.q,t.r)&&!riftBetween(t.q,t.r,q,r)){stringMove(t.q,t.r);S.strings++;S.sN++;out.push('string (hop) to '+m);return out;}}}
    const M=getMoves();
    if(!M.length&&!tired()&&sOK()&&(inv.dial||0)>=1){let best=null,bd=1e9;for(const m in cells){const t=cells[m];if(!open(m)||m===k||!straight(t.q,t.r)||riftBetween(pQ,pR,t.q,t.r)||dist(pQ,pR,t.q,t.r)*MC('mapStringCost')>(inv.dial||0))continue;const d=Math.min(...tgts.map(([x])=>{const[q,r]=parseK(x);return dist(t.q,t.r,q,r);}));if(d<bd){bd=d;best=t;}}if(best){stringMove(best.q,best.r);S.strings++;S.sN++;out.push('string (escape) to r'+cellRing(best.q,best.r));return out;}}
    if(dry()||tired()||!M.length){if(canRest()){out.push(left());rest();out.push('rest'+(dry()?' (dry)':tired()?' (midnight)':' (no moves)'));}else out.push('stuck');return out;}
    const dd=m=>Math.min(...tgts.map(([x,sc])=>{const[q,r]=parseK(x);return dist(m.q,m.r,q,r)-sc*0.3;}));M.sort((a,b)=>dd(a)-dd(b));doMove(M[0].q,M[0].r);out.push('move to r'+cellRing(M[0].q,M[0].r));return out;},[Y,SPD,FARM]);
  const iv=await p.evaluate(()=>({b:Math.round(inv.bright),dial:inv.dial,leash:inv.leash,rings:ringMax()}));
  if(r.some(a=>!/^move/.test(a))){console.log(st.day,st.clock,JSON.stringify(iv),r.join(' | '));await p.evaluate(([d,c,iv,r])=>_S.TL.push({d,c,iv,r}),[st.day,st.clock,iv,r]);}
  await p.evaluate(()=>{if(clock===3&&_S.lastDay!==day){_S.lastDay=day;_S.clockN=0;}});
  if(st.day!==globalThis._lastSaved){globalThis._lastSaved=st.day;const fs=require('fs');fs.writeFileSync(OUT,JSON.stringify({partial:true,fin:{S:await p.evaluate(()=>_S),day:st.day},jlog:await p.evaluate(()=>jlog)}));} // (saved each day, so a run cut short still has its record)
  await p.waitForTimeout(r.some(a=>/buy|rest/.test(a))?700:150);
}
const fin=await p.evaluate(()=>({S:_S,day,dayLog:dayLog.map(d=>({day:d.day,b:d.b,d:d.d,col:d.col})),inv}));const fs=require('fs');
const fr=p.frames().find(x=>/chromatic_nebula/.test(x.url()));const jd=fr?await fr.evaluate(()=>runState.jd||{}):{};fs.writeFileSync(OUT,JSON.stringify({fin,jlog:await p.evaluate(()=>jlog),jd,errs}));
console.log('RINGS',JSON.stringify(fin.dayLog));console.log('errs',errs.slice(0,4));await b.close();})();
