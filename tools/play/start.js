// Shared start for automated play: a fresh game, the buoy named, up on deck and over the side; returns {b,p,fr,S}
const {chromium}=require('playwright');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
// the game is served from the repo by this process when nothing serves it yet (so a run never outlives its server)
const serve=()=>new Promise(res=>{const http=require('http'),fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'../..'),T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.csv':'text/csv','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.mp3':'audio/mpeg','.wav':'audio/wav','.ogg':'audio/ogg','.woff2':'font/woff2'};
  const s=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(root)){r.writeHead(403);return r.end();}fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});r.end(b);});});
  s.on('error',()=>res(false));s.listen(8765,()=>res(true));});
module.exports=async(url='http://localhost:8765/Surface_Map_HUB.html?sense=1')=>{await serve();
  const vp={width:+(process.env.VW||1280),height:+(process.env.VH||800)},args=(process.env.GLARGS||'').split(' ').filter(Boolean);
  let b,p;if(process.env.PROFILE){b=await chromium.launchPersistentContext(process.env.PROFILE,{viewport:vp,args,...(process.env.VIDEO?{recordVideo:{dir:process.env.VIDEO,size:vp}}:{})});p=b.pages()[0]||await b.newPage();} // PROFILE=<dir>: the browser keeps its save there, so a run picks up where the last one stopped
  else{b=await chromium.launch({args});p=await(await b.newContext({viewport:vp,...(process.env.VIDEO?{recordVideo:{dir:process.env.VIDEO,size:vp}}:{})})).newPage();}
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
