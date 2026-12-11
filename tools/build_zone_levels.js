// Builds example zone levels in Build mode with the game's own shapes, saves them in the Build library format (content/levels.json)
const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/chromatic_nebula.html?build=1',{waitUntil:'load'});await p.waitForTimeout(7000);
await p.evaluate(()=>{
 window.LV={};const cx=window.cx=W/2,cy=window.cy=H/2,P=window.P=(x,y)=>({x,y}),circ=window.circ=(x,y,r,n,a0=0)=>Array.from({length:n},(_,i)=>P(x+r*Math.cos(a0+i*2*Math.PI/n),y+r*Math.sin(a0+i*2*Math.PI/n)));
 const base={acc:0,lastSweep:0,broken:{}};
 window.SH={glass:(pts,t,pane)=>fixedShapes.push(Object.assign({id:++shapeSeq,cat:'shape_glass',variant:t,pts,closed:true,glass:true,tint:tintOf(t),pane:!!pane},base,{broken:{}})),
  bar:(pts,closed=true,v='hard')=>fixedShapes.push(Object.assign({id:++shapeSeq,cat:'shape_barrier',variant:v,pts,closed},base,{broken:{}})),
  kase:(pts)=>fixedShapes.push(Object.assign({id:++shapeSeq,cat:'shape_barrier',variant:'soft',pts,closed:true,gate:true,gateOwn:true,crate:true,case:true},base,{broken:{}})),
  prism:(pts,t)=>fixedShapes.push(Object.assign({id:++shapeSeq,cat:'shape_prism',variant:t,pts,closed:true},base,{broken:{}})),
  knot:(pts,closed=false)=>fixedShapes.push(Object.assign({id:++shapeSeq,cat:'shape_knot',variant:null,pts,closed},base,{broken:{}})),
  dark:(x,y,m)=>buildDarks.push({x,y,mass:m||T.darkMass,energy:T.collEnergy})};
 window.mk=(name,kind,frame,build)=>{if(typeof buildBack==='function'&&buildTest)buildBack();rebuild();fixedShapes.length=0;buildDarks=[];edgeQ=[];if((kind==='bright')!==!!invertMode)toggleInvertMode();build();rebuildGlassList();
  const d=JSON.parse(JSON.stringify(serializeMap(true)));delete d.T;d.extra.shapes=d.extra.shapes.map(sh=>{const o={};for(const k in sh)if(k[0]!=='_')o[k]=sh[k];return o;});d.dormant=buildPack(d.dormant.filter(q=>frame.some(F=>pointInPolyXY(q.x,q.y,F))));
  LV[name]={name,kind,zone:({'Rose Window':'prism','Lancet Triptych':'prism','Knot Cell':'knot','Lantern':'lens'})[name],data:d,darks:buildDarks.map(x=>Object.assign({},x)),edge:[],at:Date.now()};buildApply(LV[name]);return d.dormant.rows.length;};
});

const L=[
['Rose Window','dark',`(()=>{const R=400,ring=circ(cx,cy,R,48),hub=circ(cx,cy,70,6,Math.PI/6);
  return [ring,()=>{SH.bar(ring);SH.bar(circ(cx,cy,R-34,48));for(let i=0;i<12;i++){const a=i*Math.PI/6,da=Math.PI/14,r0=150,r1=R-70;
     SH.glass([P(cx+r0*Math.cos(a-da),cy+r0*Math.sin(a-da)),P(cx+r1*Math.cos(a-da*0.8),cy+r1*Math.sin(a-da*0.8)),P(cx+(r1+18)*Math.cos(a),cy+(r1+18)*Math.sin(a)),P(cx+r1*Math.cos(a+da*0.8),cy+r1*Math.sin(a+da*0.8)),P(cx+r0*Math.cos(a+da),cy+r0*Math.sin(a+da))],i%6,true);}
   SH.kase(hub);SH.dark(cx,cy);for(let i=0;i<3;i++){const a=i*2*Math.PI/3-Math.PI/2;SH.prism(circ(cx+105*Math.cos(a),cy+105*Math.sin(a),26,3,a),['white',2,4][i]);}}];})()`],
['Lancet Triptych','dark',`(()=>{const arch=(x,w,top,bot)=>[P(x-w/2,bot),P(x-w/2,top+w*0.6),P(x-w*0.35,top+w*0.2),P(x,top),P(x+w*0.35,top+w*0.2),P(x+w/2,top+w*0.6),P(x+w/2,bot)];
  const A=[arch(cx-330,220,150,800),arch(cx,260,90,820),arch(cx+330,220,150,800)];
  return [A,()=>{A.forEach((a,i)=>{SH.bar(a);for(let k=0;k<4;k++){const y0=(i===1?260:300)+k*130;const w=(i===1?260:220)-40,x=a[0].x+20;SH.glass([P(x,y0),P(x+w,y0),P(x+w,y0+110),P(x,y0+110)],[[0,1,2,3],[5,'white',4,5],[3,2,1,0]][i][k],true);}});
   SH.kase(circ(cx,175,48,8));SH.dark(cx,175);SH.prism(circ(cx-330,230,30,3,-Math.PI/2),1);SH.prism(circ(cx+330,230,30,3,-Math.PI/2),4);}];})()`],
['Knot Cell','bright',`(()=>{const box=[P(cx-520,cy-330),P(cx+520,cy-330),P(cx+520,cy+330),P(cx-520,cy+330)];
  return [[box],()=>{SH.bar(box);SH.bar([P(cx-520,cy),P(cx-110,cy)],false,'soft');SH.bar([P(cx+110,cy),P(cx+520,cy)],false,'soft');SH.bar([P(cx,cy-330),P(cx,cy-110)],false,'soft');SH.bar([P(cx,cy+110),P(cx,cy+330)],false,'soft');
   SH.knot(circ(cx,cy,150,8,Math.PI/8),true);SH.knot([P(cx-380,cy-200),P(cx-200,cy-80)]);SH.knot([P(cx+380,cy+200),P(cx+200,cy+80)]);SH.knot([P(cx+380,cy-200),P(cx+200,cy-80)]);SH.knot([P(cx-380,cy+200),P(cx-200,cy+80)]);
   SH.glass(circ(cx,cy,64,6),'white',false);SH.kase(circ(cx,cy,58,6));SH.dark(cx,cy);}];})()`],
['Lantern','dark',`(()=>{const o=circ(cx,cy,380,6,Math.PI/6),m=circ(cx,cy,300,6,Math.PI/6),n=circ(cx,cy,130,6,Math.PI/6);
  return [[o],()=>{SH.bar(o);for(let i=0;i<6;i++){const j=(i+1)%6;SH.glass([m[i],m[j],n[j],n[i]],i,true);SH.bar([o[i],m[i]],false);}
   SH.kase(circ(cx,cy,90,6,Math.PI/6));SH.dark(cx,cy);SH.dark(cx+230*Math.cos(Math.PI/2),cy+230);}];})()`],
];
const out={};for(const [name,kind,src] of L){const n=await p.evaluate(([name,kind,src])=>{const [frame,build]=eval(src);return mk(name,kind,Array.isArray(frame[0])?frame:[frame],build);},[name,kind,src]);
 await p.waitForTimeout(1200);await p.screenshot({path:'lv_'+name.replace(/ /g,'_')+'.png'});console.log(name,'particles kept',n);}
const lib=await p.evaluate(()=>({levels:LV,prefabs:{}}));fs.writeFileSync('levels_out.json',JSON.stringify(lib));console.log('bytes',JSON.stringify(lib).length,errs);
await b.close();})();
