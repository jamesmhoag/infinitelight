// Cut a session's video into one clip a dive, and write each dive's sightings table:
//   node tools/play/clips.js <run.log> <session video .webm> <out dir>
// Uses the log lines of the last session (after its last "start ·" line): "v<secs>s DIVE <n>" starts a dive, its "surface:" line ends it.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');const [log,vid,out]=process.argv.slice(2);
const L=fs.readFileSync(log,'utf8').trim().split('\n');let i0=0;L.forEach((l,i)=>{if(/ start · /.test(l))i0=i;});const S=L.slice(i0);
const v=l=>{const m=l.match(/ v(\d+)s /);return m?+m[1]:null;};const made=[];
for(let i=0;i<S.length;i++){const m=S[i].match(/ DIVE (\d+) /);if(!m)continue;const n=m[1],a=Math.max(0,v(S[i])-3);let b=null;
  for(let j=i+1;j<S.length;j++){if(/ surface: /.test(S[j])){b=v(S[j])+6;break;}if(/ DIVE \d+ | END /.test(S[j])){b=v(S[j]);break;}}
  const clip=path.join(out,`dive${n}.mp4`);execFileSync('ffmpeg',['-loglevel','error','-y','-ss',String(a),...(b?['-to',String(b)]:[]),'-i',vid,'-c:v','libx264','-preset','veryfast','-crf','27','-pix_fmt','yuv420p','-movflags','+faststart',clip]);
  const sj=fs.readdirSync(path.dirname(log)).find(f=>f.startsWith(`dive${n}_`)&&f.endsWith('.jsonl'));if(sj)execFileSync('node',[path.join(__dirname,'sightings.js'),path.join(path.dirname(log),sj),path.join(out,`dive${n}_sightings.txt`)]);
  made.push(`dive${n}: ${a}s–${b??'end'}s${sj?' + sightings':''}`);}
console.log(made.join('\n')||'no dives in the last session');
