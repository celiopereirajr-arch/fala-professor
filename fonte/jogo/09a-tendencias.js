// ---------- tendências de cada jogador, tiradas da carreira real (dados/tendencias.json): cartões, gols, lesões e pênaltis, de -2 a 2. Sem dado, tudo zero. Nada disto aparece na tela
const TDM=new Map();TEND.forEach(l=>{const[k,v]=l.split('|'),t=[...k].map(x=>+x-2);v.split(',').forEach(n=>TDM.set(n,t))});
const TD0=[0,0,0,0],tend=p=>TDM.get(p.n+' '+p.o+((S?.y||0)-p.a))??TDM.get(p.n+' '+p.o)??TD0;
// Quanto cada nível muda a chance. Na média dos jogadores dá 1: o total de cartões, gols e lesões por jogo continua o mesmo
const TAM=[.39,.68,.97,1.29,1.75],TVE=[.29,.58,.91,1.44,2.3],TLE=[.5,.72,.97,1.4,2],TGO=[.55,.78,1,1.35,1.8],nv=(p,i,t)=>t[tend(p)[i]+2];
// A conta que equilibra: quem é mais expulso defende um pouco melhor, e quem faz mais gols do que os outros da posição ataca melhor e defende pior, na mesma medida
const TDEF=.5,TATQ=4;
// Em rate, sg*sg*.03 devolve o pouco que um time inteiro de um estilo só perderia no saldo
// Números de cada um nesta carreira: jogos, gols, amarelos, expulsões, lesões, pênaltis batidos e convertidos
function contaC(m){const h=id=>{const p=id==null?null:get(id);return p?p.h??=[0,0,0,0,0,0,0]:null},mais=(id,i,n=1)=>{const q=h(id);if(q)q[i]+=n};
 [m.h,m.a].forEach(s=>{new Set([...s.xi,...(s.out||[]),...(s.rd||[])]).forEach(id=>mais(id,0));Object.entries(s.am||{}).forEach(([id,n])=>mais(+id,2,n))});
 (m.gs||[]).forEach(g=>mais(g[2],1));(m.rx||[]).forEach(g=>mais(g[2],3));(m.lx||[]).forEach(id=>mais(id,4));(m.pk||[]).forEach(([id,ok])=>{mais(id,5);if(ok)mais(id,6)})}
function fichaP(p){const h=p.h||[0,0,0,0,0,0,0];fechaAj();const d=document.createElement('div');d.className='bv';d.innerHTML=`<div role="dialog" aria-modal="true" aria-labelledby="fct"><h2 id="fct">${flag(p)}${esc(full(p))}</h2><p class="m" style="margin:0 0 14px">${ps(p)}, ${esc(S.t[p.c].n)}, ${p.a} anos${peT(p)}</p><dl class="fcn">${[['Jogos',h[0]],['Gols',h[1]],['Amarelos',h[2]],['Expulsões',h[3]],['Lesões',h[4]],['Gols de pênalti',h[5]?`${h[6]}/${h[5]}`:0]].map(([n,v])=>`<div><dt>${n}</dt><dd class="n">${v}</dd></div>`).join('')}</dl><button class="p" data-a="fechaaj">Fechar</button></div>`;d.onclick=e=>{if(e.target===d)A.fechaaj()};document.body.append(d);d.querySelector('button').focus({preventScroll:true})}
// Na Taça, no fim do jogo que decide a vaga, falta um gol e o goleiro vai para a área. Quase nunca dá certo
function desespero(m,x){const k=S.tc?.k,t=m.t;if(!G.tc||!t||G.m<88||G.pen||G.vr||k==null||!(k===10||mao(k)===1)||R()>=.01)return false;const s=m[x],p=s.sl[0]==='G'&&s.xi[0]!=null?get(s.xi[0]):null;if(!p||p.sc)return false;
 const ver=n=>{const g=[...t.g];g[mao(k)]=[m.h.g+(x==='h'?n:0),m.a.g+(x==='a'?n:0)];return decide({a:t.a,b:t.b,g},fase(k))},w=ver(0);if(w==null||w===s.c||ver(1)===w)return false;
 marcaG(m,x,p);if(s.c===S.me||m[x==='h'?'a':'h'].c===S.me)G.ev.unshift(`${G.m}' O goleiro ${p.n} foi para a área!`);return true}
const nomeF=p=>`<button class="fic" data-a="fic" data-v="${p.id}">${nomeP(p,1)}</button>`;
