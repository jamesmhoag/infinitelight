// Shared start for automated play: a fresh game, the buoy named, up on deck and over the side; returns {b,p,fr,S}
const {chromium}=require('playwright');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
module.exports=async(url='http://localhost:8765/Surface_Map_HUB.html?sense=1')=>{
  const b=await chromium.launch({args:(process.env.GLARGS||'').split(' ').filter(Boolean)}),p=await(await b.newContext({viewport:{width:+(process.env.VW||1280),height:+(process.env.VH||800)}})).newPage();
  p.on('pageerror',e=>console.log('PAGEERR',e.message));await p.goto(url,{waitUntil:'load'});
  const view=()=>p.evaluate(()=>window.mapSense?mapSense().view:'');
  for(let i=0;i<60;i++){const v=await view(); // whatever the game asks first: a name below deck, the ladder up, then Space dives the hex you float on
    if(v==='level')break;
    if(await p.isVisible('input[placeholder="Your name"]').catch(()=>false)){await p.fill('input[placeholder="Your name"]','Bot');await p.getByText('Set sail').click();}
    else if(v==='cabin')await p.keyboard.press('Escape');else if(v==='map')await p.keyboard.press('Space');
    if(process.env.DBG)console.log('start:',v);await sleep(1000);}
  const fr=p.frames().find(f=>/chromatic/.test(f.url())),S=()=>fr.evaluate(()=>window.playSense&&playSense());
  for(let i=0;i<40;i++){const s=await S();if(s&&s.dormant)break;await sleep(500);}
  return{b,p,fr,S,sleep,map:()=>p.evaluate(()=>{const s=mapSense();delete s.screen;return s;})};};
