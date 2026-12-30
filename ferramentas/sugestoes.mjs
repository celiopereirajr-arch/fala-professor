// A cada montagem no Vercel: apaga as sugestões já decididas (dados/sugestoes.json) e escreve as que faltam decidir no registo da montagem.
// Nunca impede o site de sair.
import fs from 'node:fs';
try{const{list,get,del}=await import('@vercel/blob'),ja=new Set(JSON.parse(fs.readFileSync(new URL('../dados/sugestoes.json',import.meta.url),'utf8')).decididas.map(d=>d.chave)),b=[];let c;
  do{const l=await list({prefix:'sugestoes/',cursor:c,limit:1000});b.push(...l.blobs);c=l.hasMore?l.cursor:null}while(c&&b.length<5000);
  const fora=b.filter(x=>ja.has(x.pathname)),f=b.filter(x=>!ja.has(x.pathname));if(fora.length)await del(fora.map(x=>x.url));
  console.log(`SUGESTOES por decidir: ${f.length}; apagadas agora: ${fora.length}`);
  for(const x of f.slice(0,200)){const g=await get(x.pathname,{access:'private',useCache:false});console.log('SUGESTAO '+JSON.stringify({...await new Response(g.stream).json(),chave:x.pathname}))}
}catch(e){console.log('SUGESTOES não lidas: '+e.message)}
