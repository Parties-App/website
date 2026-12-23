import http from 'http';import fs from 'fs';import path from 'path';
const root=path.resolve('..'),T={'.html':'text/html','.js':'text/javascript','.ttf':'font/ttf','.png':'image/png'};fs.mkdirSync('f',{recursive:true});let n=0;
http.createServer((q,s)=>{const u=new URL(q.url,'http://x');if(q.method==='POST'){const b=[];q.on('data',d=>b.push(d));q.on('end',()=>{s.end();if(u.pathname==='/done'){console.log('frames',n);process.exit(0)}n++;fs.writeFileSync('f/'+path.basename(u.pathname)+'.jpg',Buffer.concat(b))});return}
const f=path.join(root,decodeURIComponent(u.pathname));if(!f.startsWith(root)||!fs.existsSync(f)){s.statusCode=404;return s.end()}s.setHeader('content-type',T[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(s)}).listen(48731,'127.0.0.1');
setTimeout(()=>{console.log('timeout',n);process.exit(1)},280000);
