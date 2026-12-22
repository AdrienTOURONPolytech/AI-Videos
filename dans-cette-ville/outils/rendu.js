// Rendu des images (1080x1920, 30 i/s).
//   node rendu.js controle 3.2,17.5   images fixes à ces secondes -> travail/controle/
//   node rendu.js morceau 0 4         1er quart de la vidéo -> travail/images/00.mp4 (lancer 0, 1, 2 et 3 en parallèle)
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
(async()=>{const A=path.join(__dirname,'..','scenes'),mt={'.js':'text/javascript','.html':'text/html','.json':'application/json'};
const sv=http.createServer((q,r)=>{const f=path.join(A,path.basename(q.url.split('?')[0])||'index.html');if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mt[path.extname(f)]||'application/octet-stream'});r.end(fs.readFileSync(f))}).listen(0);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage();p.on('console',m=>['error'].includes(m.type())&&console.log(m.text()));p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(`http://localhost:${sv.address().port}/index.html`);await p.waitForFunction('window.ready',null,{timeout:20000});
const get=async t=>Buffer.from((await p.evaluate(t=>draw(t),t)).slice(23),'base64');const [,,m,a,n]=process.argv,O=path.join(__dirname,'..','travail');for(const d of['images','controle'])fs.mkdirSync(path.join(O,d),{recursive:true});
if(m==='controle'){for(const t of a.split(',')){const s=Date.now();fs.writeFileSync(path.join(O,'controle',`${(+t).toFixed(2).padStart(6,'0')}.jpg`),await get(+t));console.log(t,Date.now()-s,'ms')}}
else{const D=await p.evaluate('DUR'),N=Math.round(D*30),i0=Math.floor(N*a/n),i1=Math.floor(N*(+a+1)/n);const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p',path.join(O,'images',`${String(a).padStart(2,'0')}.mp4`)],{stdio:['pipe','inherit','inherit']});for(let i=i0;i<i1;i++){if(!ff.stdin.write(await get(i/30)))await new Promise(r=>ff.stdin.once('drain',r));if(i%30==0)console.log(i-i0,'/',i1-i0)}ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log('OK')}
await b.close();sv.close()})().catch(e=>{console.log(e);process.exit(1)});
