/* Локальный предпросмотр с общими данными. Файл базы находится за пределами сайта. */
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const {DatabaseSync} = require('node:sqlite');
const root = path.resolve(__dirname,'..');
const db = new DatabaseSync(process.env.K1_PREVIEW_DB || path.join(root,'..','k1tsune-preview.sqlite'));
db.exec('CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT, until INTEGER)');
const get = k => db.prepare('SELECT v FROM kv WHERE k=? AND (until IS NULL OR until>?)').get(k,Date.now())?.v ?? null;
function set(k,v,until=null){db.prepare('INSERT OR REPLACE INTO kv VALUES (?,?,?)').run(k,String(v),until);return 'OK';}
function command(op,k,...args){
  const v=get(k);
  switch(op){
    case 'GET':return v;
    case 'SET':return args.includes('NX') && v !== null ? null : set(k,args[0],args.includes('EX')?Date.now()+1000*Number(args.at(-1)):null);
    case 'INCR':set(k,Number(v)+1);return Number(v)+1;
    case 'LRANGE':return JSON.parse(v||'[]').slice(+args[0],+args[1]+1);
    case 'LTRIM':return set(k,JSON.stringify(JSON.parse(v||'[]').slice(+args[0],+args[1]+1)));
    case 'LPUSH':return set(k,JSON.stringify([args[0],...JSON.parse(v||'[]')]));
    case 'SADD':return set(k,JSON.stringify([...new Set([...JSON.parse(v||'[]'),args[0]])]));
    case 'EVAL': {
      const [,order,sold,record,qty,max]=args;
      db.exec('BEGIN IMMEDIATE');
      try {
        let saved=get(order);
        if (!saved && Number(get(sold)) + Number(qty)<=Number(max)){
          set(sold,Number(get(sold))+Number(qty));set(order,record);saved=record;
        }
        db.exec('COMMIT');return saved;
      } catch(e){db.exec('ROLLBACK');throw e;}
    }
    default:throw Error('Unsupported storage operation');
  }
}
require('../api/_redis').redis = command;
const handlers = Object.fromEntries(['orders','wall','guestbook','counter'].map(n=>['/api/'+n,require('../api/'+n)]));
// The rate limiter in _redis uses the same local store.
const types={html:'text/html; charset=utf-8',js:'application/javascript',css:'text/css',svg:'image/svg+xml',webp:'image/webp',png:'image/png',woff:'font/woff'};
http.createServer(async(req,res)=>{
  try {
    let pathname=new URL(req.url,'http://localhost').pathname;
    if(handlers[pathname])return await handlers[pathname](req,res);
    if(pathname==='/')pathname='/index.html';
    if(!/^\/(?:[a-z]+\.html|assets\/[\w./@-]+)$/.test(pathname) || pathname.includes('..')){res.writeHead(404);return res.end();}
    const file=path.join(root,pathname), data=await fs.promises.readFile(file);
    res.writeHead(200,{'Content-Type':types[file.split('.').pop()]||'application/octet-stream','Cache-Control':'no-cache'});res.end(data);
  }catch{res.writeHead(404);res.end();}
}).listen(Number(process.env.K1_PREVIEW_PORT||8766),'127.0.0.1');
