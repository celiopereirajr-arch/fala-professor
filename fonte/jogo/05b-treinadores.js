// Treinadores: 60 clubes e 61 pessoas, contando você. Há sempre uma de fora, e é ela que entra quando alguém cai
// S.cd=[{n nome, v valor no mercado (3 a 99), d títulos por divisão, b acessos como vice por divisão, t Taças, q demissões}]
// S.ct=[treinador de cada clube; null é você], S.cf=quem está de fora (null quando é você)
const PTT=[100,50,30,20,12,8],PTTC=80,da=n=>art0(n)==='a'?'da':'do',na=n=>art0(n)==='a'?'na':'no';
const zeroT=()=>({d:[0,0,0,0,0,0],b:[0,0,0,0,0,0],t:0}),nomeTr=c=>S.ct?.[c]!=null?S.cd[S.ct[c]].n:'o treinador';
// O valor é o antigo nome no mercado, agora em dinheiro: de $ 20 mil a mais de $ 20 mi
const valT=v=>Math.max(2e4,Math.round(2e4*Math.pow(1.075,v)/1e4)*1e4);
// Uma Taça ganha de baixo dá mais respaldo: metade a mais por divisão abaixo da 1ª
const respTc=d=>Math.round(6*(1+.5*d));
function montaTr(){S.cd=TREI.map((n,i)=>({n,v:Math.round(fameFor(i)),...zeroT(),q:0}));S.ct=S.cd.map((_,i)=>i);S.cf=null}
// Carreiras de antes da 8.0: a roda começa agora, e o que você já ganhou conta
function velhaTr(){if(S.ct)return;montaTr();S.ctv=S.y;if(!S.sack){S.cf=S.ct[S.me];S.ct[S.me]=null}}
const valoT=(o,n)=>{o.v=clamp(o.v+n,3,99)};
// Você assume c: quem estava de fora fica com a vaga que você deixou, e quem estava em c passa a ficar de fora
function sentaTr(c){if(!S.ct)montaTr();const a=S.me,x=S.ct[c];let y=null;if(a!==c&&S.ct[a]==null&&S.cf!=null){y=S.cf;S.ct[a]=y;S.log.unshift(`${S.cd[y].n} assume ${oa(S.t[a].n)} ${S.t[a].n}`)}S.cf=x;S.ct[c]=null;S.nc=[c,x,a!==c&&y!=null?a:null,y]}
const caiTr=(c,saiu)=>{const o=S.cd[S.ct?.[c]];if(!o)return;valoT(o,saiu?-1:-ri(2,5));if(!saiu)o.q++};
// Quem está de fora assume c. Se o clube ainda tinha treinador, ele cai agora
function trocaTr(c){const x=S.ct?.[c],y=S.cf;if(x==null||y==null)return;if(!S.vac.includes(c))caiTr(c);S.vac=S.vac.filter(i=>i!==c);S.ct[c]=y;S.cf=x;S.log.unshift(`${S.cd[y].n} assume ${oa(S.t[c].n)} ${S.t[c].n} no lugar de ${S.cd[x].n}`)}
// Fim da temporada: títulos, acessos e quedas de todos, antes de os clubes mudarem de divisão
function contaTr(tb,tw){const g=(t,f)=>{const o=S.cd[S.ct[t.id]];if(o)f(o)};tb.forEach((l,i)=>{g(l[0],o=>{o.d[i]++;valoT(o,ri(5,9))});if(i){g(l[1],o=>o.b[i]++);l.slice(0,2).forEach(t=>g(t,o=>valoT(o,ri(3,5))))}if(i<5)l.slice(-2).forEach(t=>g(t,o=>valoT(o,-ri(5,9))))});if(tw!=null)g(S.t[tw],o=>{o.t++;valoT(o,respTc(S.t[tw].d0))});S.t.forEach(t=>g(t,o=>valoT(o,(fameFor(t.id)-o.v)*.12)))}
const meuTr=()=>(S.hist||[]).reduce((o,h)=>{if(h.pos===1)o.d[h.d-1]++;else if(h.pos===2&&h.d>1)o.b[h.d-1]++;if(h.tc==='Campeão')o.t++;return o},{...zeroT(),n:S.name||'Você',v:S.rep,me:1});
const titT=o=>o.t+o.d.reduce((a,b)=>a+b,0),ptsT=o=>o.t*PTTC+o.d.reduce((a,n,i)=>a+n*PTT[i]+o.b[i]*PTT[i]/2,0),aceT=o=>o.d.reduce((a,n,i)=>a+(i?n:0),0)+o.b.reduce((a,b)=>a+b,0);
const plT=(n,a,b)=>`${n} ${n===1?a:b}`;
function feitosUI(){const o=meuTr(),e=S.eu||[0,0,0,0],dm=(S.mv||[]).filter(m=>m.k==='d').length+(S.sack?1:0),cx=(n,t)=>`<div class="${n?'on':''}"><b class="n">${n}</b><span>${t}</span></div>`,li=(a,b)=>`<div class="row"><span class="g">${a}</span><span class="n">${b}</span></div>`;
 return`<h3>Seus feitos</h3><p class="m">Títulos por divisão e na Taça.</p><div class="fts">${o.d.map((n,i)=>cx(n,i+1+'ª')).join('')}${cx(o.t,'Taça')}</div>${li('Acessos',aceT(o))}${li('Jogos',e[0])}${li('Vitórias',e[0]?`${e[1]} (${Math.round(e[1]/e[0]*100)}%)`:0)}${li('Demissões',dm)}${li('Seu valor no mercado',money(valT(S.rep)))}<p class="m">${S.ctv!=null?'Jogos e vitórias contam desde a versão 8.0. ':''}O valor sobe com vitórias, títulos e acessos, e cai com derrotas, quedas e demissões. Ganhar a Taça vindo de baixo pesa mais. Quanto maior o valor, melhores os convites.</p>`}
let rkV='p',rkA=false;
function rankTr(){const f=rkV==='p'?[ptsT,titT]:[titT,ptsT],eu=meuTr(),l=[...S.cd.map((o,i)=>({...o,i})),eu].sort((a,b)=>f[0](b)-f[0](a)||f[1](b)-f[1](a)||b.v-a.v),pm=l.indexOf(l.find(o=>o.me)),on=o=>{if(o.me)return S.sack?'sem clube':me().n;const c=S.ct.indexOf(o.i);return c<0?'sem clube':S.t[c].n+(S.vac?.includes(c)?', de saída':'')};
 const fei=o=>[...o.d.map((n,i)=>n?plT(n,'título','títulos')+` da ${i+1}ª`:''),o.t?plT(o.t,'Taça','Taças'):'',...(rkV==='p'?o.b.map((n,i)=>n?plT(n,'acesso','acessos')+` da ${i+1}ª`:''):[])].filter(Boolean).join(', ');
 const lin=(o,i)=>`<div class="row ${o.me?'rkm':''}"><span class="g"><b>${i+1}. ${esc(o.n)}${o.me?' (você)':''}</b><span class="m">${esc(on(o))}, vale ${money(valT(o.v))}${fei(o)?`<br>${fei(o)}`:''}</span></span><span class="n">${f[0](o)}</span></div>`,v=rkA?l:l.slice(0,10);
 return`<h3>Ranking de treinadores</h3><div class="seg" style="grid-template-columns:1fr 1fr">${[['p','Pontos'],['t','Títulos']].map(([k,n])=>`<button data-a="rkv" data-v="${k}" aria-pressed="${rkV===k}">${n}</button>`).join('')}</div><p class="m">${rkV==='p'?`Título: ${PTT.map((p,i)=>`${i+1}ª ${p}`).join(', ')}. Taça ${PTTC}. Subir como vice vale metade.`:'Todos os títulos contam igual, da 6ª divisão à Taça.'}${S.ctv!=null?` Os outros contam desde ${epo(S.ctv)}.`:''}</p>${v.map(lin).join('')}${!rkA&&pm>9?lin(l[pm],pm):''}<button data-a="rka" style="width:100%;margin-top:12px">${rkA?'Mostrar só os 10 primeiros':`Ver os ${l.length}`}</button>`}
// Clube novo: o contrato, quem caiu e quem ficou com a vaga antiga
function popContr(){const[c,x,a,y]=S.nc;delete S.nc;save();const t=S.t[c],X=S.cd[x]?.n,d=document.createElement('div');d.className='bv';d.innerHTML=`<div role="dialog" aria-modal="true" aria-labelledby="ctt" class="ctr"><img src="${CONTR.contrato}" alt=""><h2 id="ctt">Contrato assinado</h2><p><b>${esc(X)}</b> caiu e você assume ${oa(t.n)} <b>${esc(t.n)}</b>, na ${t.d0+1}ª divisão.</p>${a!=null?`<p><b>${esc(S.cd[y].n)}</b>, que estava sem clube, fica com a sua vaga ${na(S.t[a].n)} ${esc(S.t[a].n)}.</p>`:''}<p>Agora quem está sem clube é ${esc(X)}. Se você cair ou recusar um convite, a vaga é dele.</p><button style="width:100%;min-height:50px;${corB(t)}" data-a="nojob">Começar o trabalho</button>${rever('Clube','História')}</div>`;document.body.append(d);d.querySelector('button').focus({preventScroll:true});d.scrollTop=0}
