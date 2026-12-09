// Aims at closing the second circle in light, with the whole kit: tears on the first circle (a spindle unwinds a pale one so it can be torn too), strings for moves that take no time, the Wake-up call and the Clock smith for more of the day, and the shops on main street to pay for it
const {chromium}=require('playwright');const Y=+process.argv[2]||150,DAYS=+process.argv[3]||7,OUT=process.argv[4]||'ring2.json';
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1300,height:850}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{try{if(!sessionStorage.getItem('x')){localStorage.clear();localStorage.setItem('il_name_v1','Tester');sessionStorage.setItem('x',1);}}catch(e){}});
await p.goto('http://localhost:8765/Surface_Map_HUB.html',{waitUntil:'load'});
await p.waitForFunction(()=>typeof nebReady!=='undefined'&&nebReady&&phase==='move',null,{timeout:60000});await p.waitForTimeout(3000);
await p.evaluate(()=>{const n=document.getElementById('nameAsk');if(n)n.classList.remove('show');if(currentView==='overlay'){currentView='map';showNeb(false);}T.mapSleepStepMs=40;T.mapCollapseMs=200;window._L=[];window._S={tears:0,unwound:0,strings:0,clears:0,bought:{}};});
let guard=0;
while(guard++<20000){
  await p.evaluate(()=>{if(currentView==='overlay'){currentView='map';showNeb(false);if(nightSleep!=null){const h=nightSleep,ts=nightSing;nightSleep=nightSing=null;sleepUntil(h);setTimeout(()=>singDraw(ts),900);}evPump&&evPump();}if(shopUI)closeShop();const r=document.getElementById('day-report');if(r&&r.classList.contains('show'))closeDayReport();});
  const st=await p.evaluate(()=>({day,clock,phase,asleep:!!asleep}));if(st.day>DAYS)break;
  if(st.phase==='collapse'||st.asleep){await p.waitForTimeout(120);continue;}
  if(st.phase==='gameover'){console.log('GAMEOVER',await p.evaluate(()=>day+' '+clock+' '+gameOverReason+' dial '+(inv.dial||0)));break;}
  const r=await p.evaluate((Y)=>{const out=[],S=_S;let budget=Math.round(inv.bright||0);const buy=(id,why)=>{const it=shopItem(id);if(!it)return false;const pr=shopPrice(it,run);if(it.cur!=='bright'||budget<pr)return false;const s=shopList().find(x=>x.id===it.shop);if(!s||!s.lit||!shopHere(s.key))return false;budget-=pr;shopBuy(it);S.bought[id]=(S.bought[id]||0)+1;out.push('buy '+id+' '+pr+(why?' ('+why+')':''));return true;};
    const R=n=>ring(n).map(([q,r])=>K(q,r)).filter(x=>cells[x]),isB=x=>cells[x]&&cells[x].cap&&cells[x].kind!=='dark',open=x=>cells[x]&&!cells[x].cap&&!cells[x].isVoid&&!cells[x].flot&&!cells[x].ice;
    const r2=R(2),r2open=r2.filter(open),r2bad=r2.filter(x=>cells[x].rift||cells[x].cap&&cells[x].kind==='dark'),gain=x=>neighbors(cells[x].q,cells[x].r).map(([q,r])=>K(q,r)).filter(y=>cellRing(...parseK(y))===2&&open(y)).length;
    // shopping on main street (only beside the light)
    const has=id=>disc.has('up:'+id);
    if(S.wakeDay!==day&&buy('wakecall','dawn start'))S.wakeDay=day;
    if(!has('chest_bright')&&budget>=900)buy('chest_bright','room in the chest');
    if(!has('motor')&&!has('rudder'))buy('rudder','keep the helm through a tear');
    if(!has('motor'))buy('motor','steady through tears and midnight');
    if(!has('cap_dial50')&&(inv.dial||0)>=8)buy('cap_dial50','room for strings');
    for(let i=(inv.dial||0);i<8;i++)if(!buy('string'))break;
    {const left=Math.floor((24-clock)/3),need=Math.ceil(r2open.length/2);if(S.clockDay!==day&&clock>=9&&clock<=18&&r2open.length&&need>=left){const back=CLOCK_HOURS[Math.max(0,CLOCK_HOURS.indexOf(clock)-1)],id=Object.keys({twilight:3,dawn:6,morning:9,noon:12,afternoon:15,dusk:18}).find(k=>({twilight:3,dawn:6,morning:9,noon:12,afternoon:15,dusk:18})[k]===back);if(id&&buy(id,'turn the clock back an hour'))S.clockDay=day;}}
    for(let i=(inv.leash||0);i<3;i++)if(!buy('spindle'))break;
    if(drinks<=1&&!bottle)buy('water');
    if((clock===15||clock===18)&&r2open.length>2&&S.clockDay!==day){if(buy('noon','turn the clock back')||buy('afternoon','turn the clock back'))S.clockDay=day;}
    const k=K(pQ,pR),c=cells[k],rr=c?cellRing(c.q,c.r):0;
    // act here
    if(c&&open(k)&&c.v>0&&phase==='move'&&!r2bad.length){
      if(rr===1&&gain(k)>=1){jot('dive',{ring:1,v:+c.v.toFixed(2)});const g=gain(k);riftCell(k,Math.random()*Math.PI,true,{rift:1},null);S.tears++;if(phase==='captured')phase='move';out.push('TEAR r1 +'+g+' of circle 2');return out;}
      const br=Math.round(c.v*Y),dm=br*4;jot('dive',{ring:rr,v:+c.v.toFixed(2)});completeCaptureForCell(k,'bright',{bright:br,dim:dm},{pigment:300},null);neb({cmd:'award',kind:'bright',n:br});neb({cmd:'award',kind:'dim',n:dm});neb({cmd:'award',kind:'dial',n:2});if(S.clears%3===2)neb({cmd:'award',kind:'leash',n:1});S.clears++; /* (a dive's pursuits pay strings, as a real one did: ten in the bot's first dive; two here, to be safe) */if(phase==='captured')phase='move';out.push('clear r'+rr+' +'+br);return out;}
    if(!r2bad.length&&!r2open.length){out.push('circle 2 should have closed');}
    // spindle: a pale pool of the first circle beside open pools of the second, unwound so it can be torn
    const t1=R(1).filter(x=>open(x)&&gain(x)>=1);
    if(!t1.length&&r2open.length&&!r2bad.length){const cand=R(1).filter(x=>isB(x)&&gain(x)>=1).sort((a,b)=>gain(b)-gain(a));if(cand.length&&(inv.leash||0)>=spinCost(cand[0])){unclear(cand[0]);S.unwound++;out.push('unwind '+cand[0]+' (gain '+gain(cand[0])+')');return out;}}
    // where to: a first-circle pool to tear (by what it brightens), else a second-circle pool to dive
    const tgts=r2bad.length?[]:[...R(1).filter(x=>open(x)&&gain(x)>=1).map(x=>[x,gain(x)*3]),...r2open.map(x=>[x,2])];
    if(!tgts.length){if(canRest()){rest();out.push('rest (done or spoiled: '+r2bad.length+' bad)');}else out.push('stuck');return out;}
    const M=getMoves();tgts.sort((a,b)=>b[1]-a[1]);
    for(const[x,sc]of tgts){const[q,r]=parseK(x);if((inv.dial||0)>=1&&straight(q,r)&&!riftBetween(pQ,pR,q,r)&&dist(pQ,pR,q,r)*MC('mapStringCost')<=(inv.dial||0)&&open(x)&&x!==k){stringMove(q,r);S.strings++;out.push('string to '+x+' r'+cellRing(q,r));return out;}}
    if(dry()||tired()||!M.length){if(canRest()){out.push('ring2 left: '+r2.filter(x=>!isB(x)).map(x=>{const t=cells[x];return x+(t.flot?':flot':t.ice?':ice':t.rift?':rift':t.cap?':'+t.kind:t.shop?':shop':':open v'+(t.v||0).toFixed(2));}).join(' '));rest();out.push('rest'+(dry()?' (dry)':tired()?' (midnight)':' (no moves)'));}else out.push('stuck');return out;}
    const dd=m=>Math.min(...tgts.map(([x,sc])=>{const[q,r]=parseK(x);return dist(m.q,m.r,q,r)-sc*0.3;}));M.sort((a,b)=>dd(a)-dd(b));doMove(M[0].q,M[0].r);out.push('move to r'+cellRing(M[0].q,M[0].r));return out;},Y);
  const inv=await p.evaluate(()=>({b:inv.bright,dial:inv.dial,leash:inv.leash,dr:drinks}));
  if(r.some(a=>!/^move/.test(a)))console.log(st.day,st.clock,JSON.stringify(inv),r.join(' | '));
  await p.waitForTimeout(r.some(a=>/buy|rest/.test(a))?700:150);
}
const fin=await p.evaluate(()=>({S:_S,day,dayLog:dayLog.map(d=>({day:d.day,b:d.b,d:d.d,col:d.col})),inv}));const fs=require('fs');
const fr=p.frames().find(x=>/chromatic_nebula/.test(x.url()));const jd=fr?await fr.evaluate(()=>runState.jd||{}):{};fs.writeFileSync(OUT,JSON.stringify({fin,jlog:await p.evaluate(()=>jlog),jd,errs}));
console.log(JSON.stringify(fin));console.log('errs',errs.slice(0,4));await b.close();})();
