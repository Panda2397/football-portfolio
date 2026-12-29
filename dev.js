const port = Number(process.env.PORT || 5173);
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
const files = new Map([['index.html','text/html'],['three.js','text/javascript'],['game.js','text/javascript'],['LICENSE','text/plain'],['YueSaiLung_CV.pdf','application/pdf']]);
createServer(async (req,res)=>{
  const name=req.url.split('?')[0].slice(1)||'index.html';
  if(!files.has(name)) return res.writeHead(404).end();
  try {
    const data=await readFile(new URL('./docs/'+name,import.meta.url));
    if (files.get(name) === 'application/pdf') {
      return res.writeHead(200, {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="YueSaiLung_CV.pdf"',
        'Cache-Control': 'no-store'
      }).end(data);
    }
    res.writeHead(200,{'Content-Type':files.get(name)+'; charset=utf-8','Cache-Control':'no-store'}).end(data);
  } catch { res.writeHead(404).end(); }
}).listen(port,'127.0.0.1',()=>console.log('Open http://127.0.0.1:' + port));
