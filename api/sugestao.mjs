// Recebe uma sugestão de quem joga e guarda-a (Vercel Blob, privado). Não guarda quem mandou.
// Quem lê e limpa a lista é ferramentas/sugestoes.mjs, a cada montagem do site.
import {put} from '@vercel/blob';
import crypto from 'node:crypto';
const visto=new Map(); // travão simples, só na memória desta instância
const r=(c,o={})=>Response.json(o,{status:c,headers:{'cache-control':'no-store'}});
const limpa=(x,n)=>typeof x==='string'?x.replace(/[\p{C}\s]+/gu,' ').trim().slice(0,n):'';
export async function POST(q){
  const o=q.headers.get('origin'),h=q.headers.get('host');try{if(!o||new URL(o).host!==h)return r(403)}catch{return r(403)}
  const ip=q.headers.get('x-forwarded-for')||'',t=Date.now(),l=(visto.get(ip)||[]).filter(x=>t-x<36e5);if(l.length>=6)return r(429);
  let d;try{const x=await q.text();if(x.length>1500)return r(413);d=JSON.parse(x)}catch{return r(400)}
  const v={texto:limpa(d?.texto,300),versao:limpa(d?.versao,8)};if(v.texto.length<4)return r(400);
  visto.set(ip,[...l,t]);if(visto.size>5000)visto.clear();
  const k=`sugestoes/${crypto.createHash('sha1').update(v.texto.toLowerCase()).digest('hex').slice(0,16)}.json`;
  try{await put(k,JSON.stringify(v),{access:'private',addRandomSuffix:false,allowOverwrite:true,contentType:'application/json'})}catch(e){console.error(e.message);return r(503)}
  return r(200,{ok:1})}
