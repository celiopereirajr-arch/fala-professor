// Monta o jogo a partir de dados/, fonte/ e arte/, e deixa tudo em publico/. Roda sozinho no Vercel a cada envio: node ferramentas/montar.mjs
// Se algum dado estiver errado, para aqui com uma explicação, e o site fica na versão anterior.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const R=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..')+'/',erros=[],mal=t=>erros.push(t);
const txt=f=>fs.readFileSync(R+f,'utf8');
const le=f=>{const t=txt('dados/'+f);try{return JSON.parse(t)}catch(e){const p=/position (\d+)/.exec(e.message),l=p?t.slice(0,+p[1]).split('\n').length:null;console.error(`ERRO em dados/${f}${l?', perto da linha '+l:''}: falta ou sobra uma vírgula, aspa ou chaveta.\n${e.message}`);process.exit(1)}};
const L={ZAG:'z',LE:'e',LD:'d',VOL:'v',MC:'c',MO:'o',ME:'l',MD:'r',PE:'p',PD:'q',SA:'s',CA:'a',ALE:'E',ALD:'F'},PES={direito:'D',esquerdo:'E','os dois':'A'};
const campos=new Set(['nome','linha','forca','idade','potencial','posicao','tambem','ala','pe','pais','antes','fora','clube']);

// ---------- países, clubes e jogadores
const paises=le('paises.json'),bandeira=new Map(paises.bandeiras.map((b,i)=>[b.nome,i])),clubes=[],J=[];
const confere=(p,o,ano)=>{
  if(!p.nome||/[|,"\\\n<>]/.test(p.nome)||/ \d/.test(p.nome))mal(`${o}: nome inválido (sem vírgulas, aspas ou números)`);
  if(!'GDMA'.includes(p.linha)||p.linha?.length!==1)mal(`${o}: linha tem de ser G, D, M ou A`);
  if(!(Number.isInteger(p.forca)&&p.forca>=40&&p.forca<=99))mal(`${o}: forca tem de ser um número de 40 a 99`);
  if(!(Number.isInteger(p.idade)&&p.idade>=14&&p.idade<=45))mal(`${o}: idade tem de ser um número de 14 a 45`);
  if(p.potencial!=null&&!(Number.isInteger(p.potencial)&&p.potencial>=p.forca&&p.potencial<=99))mal(`${o}: potencial tem de ficar entre a forca e 99`);
  if(p.posicao!=null&&(!L[p.posicao]||p.posicao[0]==='A'))mal(`${o}: não conheço a posição ${p.posicao}`);
  if(p.linha==='G'&&p.posicao)mal(`${o}: goleiro não leva posição`);
  if(p.tambem&&(!Array.isArray(p.tambem)||!p.posicao||p.tambem.some(s=>!L[s]||s===p.posicao)))mal(`${o}: "tambem" tem de ser uma lista de outras posições, como ["LD"]`);
  if(p.antes!=null&&!(Number.isInteger(p.antes)&&p.antes>1995&&p.antes!==ano))mal(`${o}: "antes" é o ano em que ele entrava no jogo até a 10.5, diferente do atual`);
  if(p.pe!=null&&!PES[p.pe])mal(`${o}: pe tem de ser "direito", "esquerdo" ou "os dois". Se não souber, apague o campo`);
  if(p.pais!=null&&!bandeira.has(p.pais))mal(`${o}: o país "${p.pais}" não está em paises.json`);
  for(const k in p)if(!campos.has(k))mal(`${o}: não conheço o campo "${k}"`);
  return{...p,ano,nasc:ano-p.idade,cod:p.posicao?L[p.posicao]+(p.tambem||[]).map(s=>L[s]).join('')+(p.ala?'+':''):''}};
for(const f of paises.comClubes){const d=le(`clubes/${f}.json`);if(!bandeira.has(d.pais))mal(`clubes/${f}.json: o país "${d.pais}" não está em paises.json`);
  for(const c of d.clubes){const o=`clubes/${f}.json: ${c.nome}`;if(clubes.some(q=>q.nome===c.nome))mal(o+' aparece duas vezes');
    if(c.cores?.length!==2||c.cores.some(x=>!/^#[0-9a-f]{6}$/i.test(x)))mal(o+' precisa de duas cores, como "#c8102e"');if(!(c.lugares>0))mal(o+' precisa de lugares (o tamanho do estádio)');if(!c.treinador||/[|"\\<>]/.test(c.treinador))mal(o+' precisa de treinador (quem estava no banco em agosto de 1995)');
    clubes.push({...c,pais:d.pais});for(const p of c.jogadores)J.push({pais:d.pais,...confere(p,`${o}, ${p.nome}`,1995),pais:p.pais||d.pais,clube:c.nome,base:d.pais});
    for(const l of'GDMA')if(!c.jogadores.some(p=>p.linha===l))mal(`${o} não tem ninguém na linha ${l}`)}}
if(clubes.length!==60)mal(`São precisos 60 clubes (seis divisões de dez) e há ${clubes.length}. As carreiras guardadas dependem da ordem deles.`);
const paisC=new Map(clubes.map(c=>[c.nome,c.pais])),anos=fs.readdirSync(R+'dados/revelacoes').map(f=>+f.replace('.json','')).sort((a,b)=>a-b);
for(const y of anos){const d=le(`revelacoes/${y}.json`);if(d.ano!==y)mal(`revelacoes/${y}.json: o ano lá dentro é ${d.ano}`);
  for(const p of d.jogadores){const o=`revelacoes/${y}.json, ${p.nome}`;if(!paisC.has(p.clube)){mal(`${o}: o clube "${p.clube}" não existe no jogo`);continue}
    J.push({...confere(p,o,y),pais:p.pais||paisC.get(p.clube),base:paisC.get(p.clube)})}}

// ---------- treinadores que chegam depois de 1995 e o ano em que cada um parou
const TR=le('treinadores.json'),FIMT={...TR.ultimo_ano},iC=n=>clubes.findIndex(c=>c.nome===n);
for(const n in TR.ultimo_ano)if(!clubes.some(c=>c.treinador===n))mal(`treinadores.json: ${n} está em "ultimo_ano", mas não treina nenhum clube em 1995`);
const RK=le('ranking.json').clubes.map(o=>{const i=iC(o.nome);if(i<0)mal(`ranking.json: o clube "${o.nome}" não existe`);return i});if(new Set(RK).size!==clubes.length)mal('ranking.json: precisa ter os 60 clubes, uma vez cada');
const NTREI=TR.chegam.map(o=>{const w=`treinadores.json: ${o.nome}`;if(!(o.ano>1995))mal(w+' precisa de um ano depois de 1995');if(o.clube&&iC(o.clube)<0)mal(`${w}: o clube "${o.clube}" não existe no jogo`);if(o.jogador&&!J.some(p=>p.nome===o.jogador))mal(`${w}: não há nenhum jogador chamado "${o.jogador}"`);if(clubes.some(c=>c.treinador===o.nome)||TR.chegam.filter(q=>q.nome===o.nome).length>1)mal(w+' aparece duas vezes');if(o.ate)FIMT[o.nome]=Math.max(o.ate,o.ano+1);return[o.ano,o.nome,o.clube?iC(o.clube):-1,o.jogador||'']});

// ---------- o que se procura por nome: posição, país e pé. Quando há dois jogadores com o mesmo nome na mesma linha, o ano de nascimento separa os dois
const grupos=new Map();for(const p of J){const k=p.nome+'|'+p.linha;grupos.has(k)?grupos.get(k).push(p):grupos.set(k,[p])}
const por=(campo,padrao)=>{const s={};for(const l of grupos.values()){const q=padrao(l[0]),v=l[0][campo]??'';if(v!==q)(s[v]??=[]).push([l[0],'']);
  const visto=new Map();for(const p of l){const w=p[campo]??'';if(visto.has(p.nasc)&&visto.get(p.nasc)!==w)mal(`${p.nome} (${p.linha}, nascido em ${p.nasc}) aparece duas vezes com "${campo}" diferente`);visto.set(p.nasc,w);if(w!==v&&!(s[w]||[]).some(z=>z[0].nome===p.nome&&z[0].linha===p.linha&&z[1]===p.nasc))(s[w]??=[]).push([p,p.nasc])}}return s};
const pos=por('cod',()=>''),nac=por('pais',p=>p.base),pes=por('pe',()=>'');
const POS=Object.entries(pos).flatMap(([c,l])=>[...'GDMA'].map(o=>{const q=l.filter(z=>z[0].linha===o);return q.length?`${o}${c||'-'}|${q.map(z=>z[0].nome+z[1]).join(',')}`:''}).filter(Boolean));
const NAC=paises.bandeiras.map(b=>`${b.codigo}|${b.nome}|${(nac[b.nome]||[]).map(z=>z[0].nome+' '+z[0].linha+z[1]).join(',')}`);
const PE=Object.entries(pes).map(([k,l])=>`${PES[k]||'-'}|${l.map(z=>z[0].nome+' '+z[0].linha+z[1]).join(',')}`);
const jog=p=>`${p.nome} ${p.forca} ${p.idade}${p.potencial?' '+p.potencial:''}`;
const BASE=clubes.map(c=>[c.nome,c.pais,...c.cores,c.lugares,...[...'GDMA'].map(l=>c.jogadores.filter(p=>p.linha===l).map(jog).join(','))].join('|'));
const NOVOS=J.filter(p=>p.ano>1995).map(p=>[p.ano,p.clube,p.nome,p.linha,p.forca,p.idade,p.potencial||'',...(p.fora?['x']:p.antes?[p.antes]:[])].join('|'));

// ---------- tendências: [cartões, gols, lesões, pênaltis], cada uma de -2 a 2, guardadas como quatro algarismos de 0 a 4
const tnd={};for(const t of le('tendencias.json').jogadores){const o=`tendencias.json: ${t.nome}`,l=grupos.get(t.nome+'|'+t.linha)||[],v=['cartoes','gols','lesoes','penaltis'].map(k=>t[k]??0);
  if(!l.some(p=>p.nasc===t.nasc)){console.log(`Aviso: ${o}, nascido em ${t.nasc}, não está no jogo`);continue}
  if(v.some(x=>!Number.isInteger(x)||x<-2||x>2))mal(`${o}: cada tendência tem de ser um número inteiro de -2 a 2`);
  (tnd[v.map(x=>x+2).join('')]??=[]).push(t.nome+' '+t.linha+(l.some(p=>p.nasc!==t.nasc)?t.nasc:''))}
const TEND=Object.entries(tnd).map(([k,l])=>`${k}|${l.join(',')}`);

// ---------- esquemas, épocas, treinos e cartões do caderno
const E=le('esquemas.json'),cod=(l,o)=>l.map(s=>{if(!L[s])mal(`esquemas.json: ${o} usa a posição "${s}", que não existe`);return L[s]}).join('');
const SUB=Object.fromEntries(Object.entries(E.posicoes).map(([k,p])=>[L[k],[k,p.nome,p.plural,p.linha]]));
const APT=Object.fromEntries(Object.entries(E.rendimento).map(([k,o])=>[L[k],Object.fromEntries(Object.entries(o).map(([a,v])=>{if(!(v>0&&v<=1))mal(`esquemas.json: ${a} jogando de ${k} tem de ficar entre 0 e 1`);return[L[a],v]}))]));
const ESQ=Object.fromEntries(Object.entries(E.esquemas).map(([k,e])=>{if(!e.defesa)return[k,[e.desde||0]];if(e.defesa.length+e.meio.flat().length+e.ataque.length!==10)mal(`esquemas.json: ${k} não tem 10 jogadores de linha`);return[k,[e.desde||0,cod(e.defesa,k),e.meio.map(l=>cod(l,k)),cod(e.ataque,k)]]}));
const ep=le('epocas.json'),TAT=ep.taticas,FATO=Object.fromEntries(Object.entries(ep.noticias).map(([y,n])=>[y,[n.titulo,n.texto]]));
const TRE=Object.fromEntries(Object.entries(le('treinos.json')).map(([k,t])=>[k,[t.nome,t.texto]]));
const I=le('ideias.json'),IDEIA=Object.fromEntries(Object.entries(I.cartoes).map(([k,c])=>{for(const x of['nome','o_que_e','pista'])if(!c[x])mal(`ideias.json: falta "${x}" em ${k}`);if(!(c.jogos>0))mal(`ideias.json: ${k} precisa de jogos`);return[k,{n:c.jogos,a:c.ataque,d:c.defesa,t:c.valor_ate,nm:c.nome,oq:c.o_que_e,p:c.pista}]})),ABRIU=Object.fromEntries(Object.entries(I.cartoes).filter(([,c])=>c.nomes).map(([k,c])=>[k,c.nomes]));
const seg=Object.values(I.segmentos).flat();if(seg.length!==Object.keys(IDEIA).length||seg.some(k=>!IDEIA[k]))mal('ideias.json: cada cartão tem de estar num segmento, e só num');
const li=le('listas.json');for(const n of[...li.liberos,...li.goleiros_b])if(!J.some(p=>p.nome===n))console.log(`Aviso: listas.json fala de ${n}, que não está no jogo`);

// ---------- línguas: dados/idiomas/<língua>.json liga cada frase em português à tradução; pt.json é a lista das frases
const frases=le('idiomas/pt.json'),IDIOMAS={pt:frases},marcas=s=>(s.match(/\{\w?\d\}/g)||[]).map(x=>x.replace('o','d')).sort().join();
for(const f of fs.readdirSync(R+'dados/idiomas').filter(f=>f!=='pt.json')){const t=le('idiomas/'+f);for(const k in t)if(!frases.includes(k))console.log(`Aviso: idiomas/${f}: "${k.slice(0,60)}" já não existe no jogo`);
  IDIOMAS[f.slice(0,-5)]=frases.map(k=>{if(!t[k]){console.log(`Aviso: idiomas/${f}: falta traduzir "${k.slice(0,60)}"`);return''}if(marcas(k)!==marcas(t[k]))mal(`idiomas/${f}: "${k.slice(0,60)}" tem que manter as mesmas marcas {n1}, {d1}…`);return t[k]})}

// ---------- desenhos
const uri=f=>`data:image/${f.split('.').pop()};base64,${fs.readFileSync(R+'arte/'+f).toString('base64')}`,pasta=d=>Object.fromEntries(fs.readdirSync(R+'arte/'+d).filter(f=>/\.(webp|png|jpg)$/.test(f)).sort().map(f=>[f.replace(/\.\w+$/,''),uri(d+'/'+f)]));

if(erros.length){console.error(`O jogo não foi montado. ${erros.length} coisa(s) a corrigir:\n- `+erros.slice(0,40).join('\n- '));process.exit(1)}

const j=JSON.stringify,bl=l=>'`\n'+l.join('\n')+'\n`.trim().split(\'\\n\')';
const dados=[`const BASE=${bl(BASE)}`,`NOVOS=${bl(NOVOS)}`,`POS=${bl(POS)}`,`NAC=${bl(NAC)}`,`PEP=${bl(PE)}`,`TEND=${bl(TEND)}`,`SUB=${j(SUB)}`,`APT=${j(APT)}`,`ESQ=${j(ESQ)}`,`TAT=${j(TAT)}`,`FATO=${j(FATO)}`,`TRE=${j(TRE)}`,`IDEIA=${j(IDEIA)}`,`SEGM=${j(I.segmentos)}`,`ABRIU=${j(ABRIU)}`,`LIBN=new Set(${j(li.liberos)})`,`BONB=new Set(${j(li.goleiros_b)})`,`PAB=new Set(${j(li.paises_goleiro_b)})`,`PAC=new Set(${j(li.paises_goleiro_c)})`,
  `BAND=${j(uri('bandeiras.webp'))}`,`TREI=${j(clubes.map(c=>c.treinador))}`,`RANK=${j(RK)}`,`COR95=${j(((c)=>[c.muda,c.sai.map(([n,o,b,p,q])=>[n,o,b,p?L[p]:'',q])])(le("correcoes1995.json")))}`,`NTREI=${j(NTREI)}`,`FIMT=${j(FIMT)}`,`IDIOMAS=${j(IDIOMAS)}`,`CONTR=${j(pasta('contratos'))}`,`GESTOR=${j(uri('gestor/escritorio.webp'))}`,`PENS70=${j(pasta('penaltis/ate-1997'))}`,`PENS98=${j(pasta('penaltis/desde-1998'))}`,`PENS70B=${j(pasta('goleiros/ate-1997-b'))}`,`PENS98B=${j(pasta('goleiros/desde-1998-b'))}`,`PENS98C=${j(pasta('goleiros/desde-1998-c'))}`,`ARB=${j(pasta('arbitros'))}`,`BANDS=${j(pasta('bandeirinhas'))}`,`VERM=${j(pasta('cartoes'))}`,`VERMT=${j(JSON.parse(txt('arte/cartoes/medidas.json')))}`].join(',\n')+';\n';
const jogo=fs.readdirSync(R+'fonte/jogo').filter(f=>f.endsWith('.js')).sort().map(f=>txt('fonte/jogo/'+f)).join(''),troca=(t,o)=>t.replace(/@@([\w./-]+)@@/g,(m,k)=>o[k]??(k.startsWith('arte/')?txt(k).trim():(()=>{throw Error('Marca desconhecida: '+m)})()));
const versao=le('jogo.json').versao,html=troca(txt('fonte/pagina.html'),{estilo:txt('fonte/estilo.css'),jogo:troca(jogo,{versao})});
// publico/ é o site; claude/ é a mesma coisa para a página do Claude (sem ícones nem arquivos à parte)
const O=R+'publico/',C=R+'claude/',nome=`dados.${crypto.createHash('sha1').update(dados).digest('hex').slice(0,8)}.js`,SITE='https://falaprofessor.vercel.app/',desc='Jogo de manager de futebol: 60 clubes, seis divisões e uma prancheta, de 1995 a hoje.';
for(const d of[O,C]){fs.rmSync(d,{recursive:true,force:true});fs.mkdirSync(d)}
fs.writeFileSync(C+'index.html',html);fs.writeFileSync(C+'dados.js',dados);
fs.writeFileSync(O+nome,dados);for(const f of fs.readdirSync(R+'arte/site'))fs.copyFileSync(R+'arte/site/'+f,O+f);
const h=crypto.createHash('sha1').update(html+dados).digest('hex').slice(0,10);fs.writeFileSync(O+'versao.json',j({v:versao,h})); // h muda com qualquer correção, mesmo sem mudar a versão
fs.writeFileSync(O+'manifest.webmanifest',j({name:'Fala, Professor! 95',short_name:'Fala, Professor!',lang:'pt-BR',start_url:'/',display:'standalone',background_color:'#f6efdc',theme_color:'#0b6b3a',icons:[192,512].map(n=>({src:`icone-${n}.png`,sizes:`${n}x${n}`,type:'image/png',purpose:'any'}))}));
fs.writeFileSync(O+'index.html',html.replace('src="dados.js"',`src="${nome}"`).replace('<style>',`<meta name="montagem" content="${h}"><meta name="description" content="${desc}"><meta name="theme-color" content="#0b6b3a"><link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icone-180.png"><meta property="og:type" content="website"><meta property="og:title" content="Fala, Professor! 95"><meta property="og:description" content="${desc}"><meta property="og:url" content="${SITE}"><meta property="og:image" content="${SITE}partilha.jpg"><meta name="twitter:card" content="summary_large_image">\n<style>`));
console.log(`Fala, Professor! ${versao}: ${clubes.length} clubes, ${J.filter(p=>p.ano===1995).length} jogadores em 1995 e ${NOVOS.filter(l=>!l.endsWith('|x')).length} revelações de ${anos[0]} a ${anos.at(-1)}. ${J.filter(p=>p.pe).length} com pé conhecido.`);
