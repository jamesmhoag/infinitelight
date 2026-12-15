// A nova lays its whole mass onto the particles actually laid: a light one (outer ring), a heavy one wider than the screen, and one into occupied cells
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/chromatic_nebula.html?build=1',{waitUntil:'load'});await p.waitForTimeout(6000);await p.evaluate(()=>buildPlay());await p.waitForTimeout(1000);
for(const [mass,clear] of [[300,true],[60000,true],[900,false]]){
 const r=await p.evaluate(([mass,clear])=>new Promise(res=>{const tot=()=>dormant.reduce((a,d)=>a+(d?d.mass||0:0),0)+active.reduce((a,q)=>a+(q.dying||q.captured?0:q.mass||0),0);
  if(clear){for(let i=0;i<dormant.length;i++)if(dormant[i]){dormant[i]=null;}dormantCount=0;}active.length=0;
  const before=tot(),now=performance.now(),m=[mass/6,mass/6,mass/6,mass/6,mass/6,mass/6];
  const deb=triggerNova({x:W/2,y:H/2,vx:0,vy:0,rot:0,mass,energy:1,masses:m,sigR:255,sigG:255,sigB:255,peakEffectR:0},now);for(const d of deb)active.push(d);
  const t=setInterval(()=>{if(dispersions.length)return;clearInterval(t);res({mass,clear,before,after:+tot().toFixed(2),gain:+(tot()-before).toFixed(2),cells:dormantCount});},100);}),[mass,clear]);
 console.log(JSON.stringify(r));}
console.log(errs);await b.close();})();
