// A player's hands only: mouse, keyboard, screenshots. Control: curl localhost:9100/<cmd>?...
const {chromium}=require('playwright');const http=require('http');const url=require('url');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:800}});const p=await ctx.newPage();
await p.goto('http://localhost:8765/Surface_Map_HUB.html?sense=1',{waitUntil:'load'});let n=0;
http.createServer(async(req,res)=>{const u=url.parse(req.url,true),q=u.query,c=u.pathname.slice(1);let out='ok';try{
 const X=+q.x,Y=+q.y;
 if(c==='click')await p.mouse.click(X,Y,{button:q.b||'left',clickCount:+(q.n||1)});
 else if(c==='move')await p.mouse.move(X,Y,{steps:+(q.s||1)});
 else if(c==='down'){await p.mouse.move(X,Y);await p.mouse.down({button:q.b||'left'});}
 else if(c==='up')await p.mouse.up({button:q.b||'left'});
 else if(c==='hold'){await p.mouse.move(X,Y);await p.mouse.down();await p.waitForTimeout(+(q.ms||500));await p.mouse.up();}
 else if(c==='drag'){await p.mouse.move(X,Y);await p.mouse.down();const pts=(q.path||'').split(';').filter(Boolean).map(s=>s.split(',').map(Number));for(const [a,bb] of pts)await p.mouse.move(a,bb,{steps:+(q.s||8)});await p.mouse.up();}
 else if(c==='key')await p.keyboard.press(q.k);
 else if(c==='type')await p.keyboard.type(q.t);
 else if(c==='wheel'){await p.mouse.move(X,Y);await p.mouse.wheel(0,+q.dy);}
 else if(c==='reload'){await p.reload({waitUntil:'load'});}
 else if(c==='sense'){const f=p.frames().find(f=>/chromatic/.test(f.url()));out=JSON.stringify(await f.evaluate(()=>window.playSense&&playSense()));}
 else if(c==='msense'){out=JSON.stringify(await p.evaluate(K=>{const s=mapSense();s.at=K?s.screen(K):s.screen(s.buoy.join(','));delete s.screen;return s;},q.k||null));}
 else if(c==='ev'){out=JSON.stringify(await p.evaluate(x=>{try{return eval(x);}catch(e){return 'EXC '+e.message;}},q.x));}
 else if(c==='fev'){const f=p.frames().find(f=>/chromatic/.test(f.url()));out=JSON.stringify(await f.evaluate(x=>{try{return eval(x);}catch(e){return 'EXC '+e.message;}},q.x));}
 else if(c==='wait')await p.waitForTimeout(+q.ms);
 if(q.shot!==undefined||c==='shot'){await p.waitForTimeout(+(q.after||300));const f=`s${String(++n).padStart(3,'0')}${q.name?'_'+q.name:''}.png`;await p.screenshot({path:f});out=f;}
}catch(e){out='ERR '+e.message.slice(0,200);}res.end(out+'\n');}).listen(9100);console.log('ready');})();
