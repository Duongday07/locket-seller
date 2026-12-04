import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
dotenv.config();
const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(cors({origin: process.env.NODE_ENV === 'production' ? false : true}));
app.use(express.json({limit:'2mb'}));
const BASE = (process.env.API_BASE_URL || 'https://caidat.xyz/api/v1').replace(/\/$/,'');
const KEY = process.env.LOCKET_API_KEY;
app.get('/api/health', (_req,res)=>res.json({ok:true, configured:Boolean(KEY), message:KEY?'API key configured':'Add LOKET_API_KEY to .env'}));
app.use('/api/proxy', async (req,res) => {
  if (!KEY) return res.status(503).json({error:'API key chưa được cấu hình trên máy chủ.'});
  const allowed = ['/me','/plans','/wallet/history','/lookup','/accounts','/orders','/trials','/presets','/guides'];
  const pathname = req.path;
  const safe = allowed.some(p => pathname === p || pathname.startsWith(p+'/'));
  if (!safe || pathname.includes('..')) return res.status(404).json({error:'Endpoint không được hỗ trợ'});
  try {
    const url = new URL(BASE + pathname);
    for (const [k,v] of Object.entries(req.query)) url.searchParams.set(k,String(v));
    const upstream = await fetch(url, {
      method:req.method,
      headers:{'Authorization':`Bearer ${KEY}`,'Content-Type':'application/json','Accept':'application/json'},
      ...(req.method !== 'GET' && req.method !== 'HEAD' ? {body:JSON.stringify(req.body ?? {})}: {})
    });
    const body = await upstream.text();
    res.status(upstream.status).type(upstream.headers.get('content-type') || 'application/json').send(body);
  } catch (e) { res.status(502).json({error:'Không kết nối được API đối tác',detail:e.message}); }
});
if (process.env.NODE_ENV === 'production') app.use(express.static(path.join(__dirname,'dist')));
app.listen(process.env.PORT || 3000, ()=>console.log(`Seller web running on ${process.env.PORT || 3000}`));