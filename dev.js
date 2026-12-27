import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
const files = new Map([['index.html','text/html'],['three.js','text/javascript'],['game.js','text/javascript'],['LICENSE','text/plain']]);
createServer(async (req,res)=>{
  const name=req.url.split('?')[0].slice(1)||'index.html';
  if(!files.has(name)) return res.writeHead(404).end();
  try {
    const data=await readFile(new URL('./dist/'+name,import.meta.url));
    res.writeHead(200,{'Content-Type':files.get(name)+'; charset=utf-8','Cache-Control':'no-store'}).end(data);
  } catch { res.writeHead(404).end(); }
}).listen(5173,'127.0.0.1',()=>console.log('Open http://127.0.0.1:5173'));
