// ---------- Taça: todos os clubes, a eliminar, em dois jogos; a final é jogo único em campo neutro
const FTC=['1ª fase','16 avos de final','Oitavas de final','Quartas de final','Semifinal','Final'],PTC=[3e5,5e5,8e5,14e5,22e5,5e6],DTC=[1,3,5,6,8,10,11,13,15,16,18];
const fase=k=>k<10?k>>1:5,mao=k=>k<10?k%2:0,baralha=l=>{const a=[...l];for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const pares=l=>{const a=baralha(l),o=[];for(let i=0;i<a.length;i+=2)o.push({a:a[i],b:a[i+1],g:[]});return o};
// r: quantas rodadas já passaram. No meio da temporada, as datas ficam apertadas; se não couberem mais, a Taça fica para a próxima
function novaTaca(r=0){if(r>8){S.tc=null;return}const d=r<2?DTC:DTC.map((x,i)=>Math.round(r+i*(18-r)/10)),l=[...S.t].sort((a,b)=>a.d0-b.d0||power(b.id)-power(a.id)).map(t=>t.id);const is=S.top4?.length===4?S.top4:l.slice(0,4);S.tc={y:S.y,k:0,d,is,m:S.top4?1:0,ch:[pares(l.filter(c=>!is.includes(c)))],w:null};avisaTc()}
const tcJa=()=>!!S.tc&&S.tc.k<11&&S.r>=S.tc.d[S.tc.k],tcTie=(c=S.me)=>S.tc?.ch[fase(S.tc.k)]?.find(t=>t.a===c||t.b===c),tcMeu=()=>tcJa()&&!!tcTie(),tcFora=t=>S.y<2021;
function avisaTc(){const t=tcTie();if(t)S.log.unshift(`Taça, ${FTC[fase(S.tc.k)].toLowerCase()}: o sorteio colocou você contra ${art0(S.t[t.a===S.me?t.b:t.a].n)==='a'?'a':'o'} ${S.t[t.a===S.me?t.b:t.a].n}`);else if(S.tc.k<2&&S.tc.is.includes(S.me))S.log.unshift('Taça: você entra direto na 2ª fase')}
// Soma dos dois jogos, do ponto de vista de a e de b. Em caso de empate valem os gols fora, até a regra acabar em 2021
function soma(t){const[i,v]=t.g,A=(i?.[0]||0)+(v?.[1]||0),B=(i?.[1]||0)+(v?.[0]||0);return[A,B]}
function decide(t,f){const[A,B]=soma(t);if(A!==B)return A>B?t.a:t.b;if(f<5&&tcFora()){const fa=t.g[1][1],fb=t.g[0][1];if(fa!==fb){t.gf=1;return fa>fb?t.a:t.b}}return null}
const jogosTc=()=>{const k=S.tc.k,f=fase(k);return S.tc.ch[f].map(t=>{const[h,a]=mao(k)?[t.b,t.a]:[t.a,t.b];return{d:'t',t,h:side(h),a:side(a),l:'',n:f===5?1:0}})};
// Pênaltis para desempatar jogos que não são seus
function penAuto(m){const q=[m.h,m.a].map(s=>camp(s).sort((a,b)=>shot(b)-shot(a))),n=[0,0],k=[0,0];for(let i=0;!fimDP(n,k)&&i<60;i++){const x=i%2,b=q[x][(k[x])%q[x].length];n[x]+=chute(b,get([m.h,m.a][1-x].xi[0]));k[x]++}return n}
const chute=(p,gk)=>R()<Math.max(.5,Math.min(.93,.76+(S.tp&&p.c===S.me?.04:0)+(shot(p)-84)*.007-((gk?gk.s:60)-82)*.006))?1:0;
function fimDP(n,k){if(Math.max(...k)<=5)return n[0]>n[1]+5-k[1]||n[1]>n[0]+5-k[0];return k[0]===k[1]&&n[0]!==n[1]}
// Fecha uma data da Taça: guarda os resultados, decide quem passa e sorteia a fase seguinte
function fechaTc(ms){const T=S.tc,k=T.k,f=fase(k),ult=f===5||mao(k)===1,jog=new Set();
 ms.forEach(m=>{const t=m.t;t.g[mao(k)]=[m.h.g,m.a.g,golsX(m).map(g=>g.join('.')).join(',')];jog.add(m.h.c).add(m.a.c);
  [m.h,m.a].forEach(s=>[...s.xi,...(s.out||[])].forEach(id=>{const p=id==null?null:get(id);if(p){p.e=Math.max(35,p.e-ri(1,3));p.ev=(p.ev||0)+(R()-.5)*.4}}));
  if(ult){let w=decide(t,f);if(w==null){const n=m.dp||penAuto(m);t.p=m.h.c===t.a?n:[n[1],n[0]];w=t.p[0]>t.p[1]?t.a:t.b}t.w=w}});
 S.p.forEach(p=>{if(jog.has(p.c)){if(p.x)p.x--;if(p.nx){p.x=p.nx;delete p.nx}if(!p.x)delete p.mt}p.e=Math.min(100,p.e+9)});
 T.k++;if(!ult)return;
 if(f===5){const t=T.ch[5][0];T.w=t.w;(S.tw??=[]).unshift({y:S.y,c:S.t[t.w].n,v:S.t[t.w===t.a?t.b:t.a].n});S.log.unshift(`${S.t[t.w].n} venceu a Taça`)}
 else{const v=T.ch[f].map(t=>t.w);if(f===0)v.push(...T.is);T.ch.push(pares(v));if(v.includes(S.me))avisaTc()}}
// Datas da Taça em que você não joga: se resolvem sozinhas
function tcAnda(){while(tcJa()&&!tcTie()){const g0=G;G={m:0,run:true,ms:jogosTc(),ev:[],tc:1};G.ms.forEach(rt);while(G.m<90){G.m++;minuto()}const ms=G.ms;G=g0;fechaTc(ms)}}
const tcTxt=(T=S.tc,c=S.me)=>{if(!T)return'';if(T.w===c)return'Campeão';let u=T.is.includes(c)?0:-1;T.ch.forEach((l,i)=>{if(l.some(t=>t.a===c||t.b===c))u=i});if(u<0)return'';const t=T.ch[u].find(t=>t.a===c||t.b===c);return u===5&&t?.w!=null?'Vice':FTC[u]};
// Fim do seu jogo da Taça: dinheiro, direção e nome
function acabaTc(){const[m,s]=my(),t=m.t,k=S.tc.k,f=fase(k),o=m.h===s?m.a:m.h,casa=m.h===s&&!m.n,me0=me(),dif=power(S.me)-power(o.c);fechaMeu();regista();
 const oc=clamp((.62+f*.06+S.conf/500)*Math.pow((22+(5-me0.d0)*6)/S.tk,1.3),.05,1),gate=m.n?me0.cap*.5*S.tk:casa?Math.min(me0.cap,torcida())*oc*S.tk:0;S.log.unshift(`Taça, ${FTC[f].toLowerCase()}: ${S.t[m.h.c].n} ${m.h.g} x ${m.a.g} ${S.t[m.a.c].n}`);fechaTc(G.ms);let pz=0;
 if(t.w!=null){const g=t.w===S.me;if(g)pz=PTC[f];else if(f===5)pz=22e5;S.conf=clamp(S.conf+(g?clamp(5-dif*.5,1,9)+(f===5?8:0):-clamp(4+dif*.8,0,10)/S.board.p),0,100);S.rep=clamp(S.rep+(g?clamp(1-dif*.12,.2,2.5)+(f===5?respTc(me0.d0):0):-clamp(dif*.15,0,1.5)),3,99)}
 G.fin=Math.round(gate+pz);S.cash+=G.fin;const dg=t.p?` nos pênaltis (${Math.max(...t.p)} a ${Math.min(...t.p)})`:t.gf?' pelos gols fora de casa':'';
 G.res=t.w==null?(f<5?'Falta o jogo de volta.':''):t.w===S.me?(f===5?`Campeão da Taça${dg}!`:`Você passou${dg}! Próxima fase: ${FTC[f+1].toLowerCase()}.`):f===5?`Vice da Taça. ${art0(S.t[t.w].n)==='a'?'A':'O'} ${S.t[t.w].n} levou a taça${dg}.`:`Eliminado${dg}. Quem segue é ${art0(S.t[t.w].n)==='a'?'a':'o'} ${S.t[t.w].n}.`;
 G.dp=null;G.fim=true;tcAnda();S.log=S.log.slice(0,20);save()}
// Desempate do seu jogo, cobrança a cobrança
function comecaTc(){const[m]=my(),t=m.t,f=fase(S.tc.k),ult=f===5||mao(S.tc.k)===1;if(ult){t.g[mao(S.tc.k)]=[m.h.g,m.a.g,''];if(decide(t,f)==null){G.dp={n:[0,0],k:[0,0],r:[[],[]],i:ri(0,1),u:[]};G.ev.unshift('Decisão nos pênaltis');G.a=G.b=null;return proxDP()}}acabaTc()}
function proxDP(){const d=G.dp,[m,s]=my();if(fimDP(d.n,d.k)){m.dp=d.n;G.pen=false;return acabaTc()}const x=(d.k[0]+d.k[1])%2?1-d.i:d.i,q=x?m.a:m.h;if(q===s)G.pen={m:1,f:'meu',dp:1};else{const l=camp(q).sort((a,b)=>shot(b)-shot(a));G.pen={m:0,f:'corre',b:l[d.k[x]%l.length].id,dp:1}}}
const bolas=()=>{const d=G.dp,[m]=my();return`<div class="dp">${[m.h,m.a].map((s,i)=>`<div><b>${esc(S.t[s.c].n)}</b><span aria-label="${d.n[i]} em ${d.k[i]}">${Array.from({length:Math.max(5,d.k[0],d.k[1])},(_,j)=>`<i class="${d.r[i][j]===1?'g':d.r[i][j]===0?'x':''}"></i>`).join('')}</span><b class="n">${d.n[i]}</b></div>`).join('')}</div>`};
const quandoTc=k=>S.tc.d[k]>=18?'depois da última rodada':S.tc.d[k]===0?'antes da 1ª rodada':`depois da rodada ${S.tc.d[k]}`;
// Aba da Taça, do mais recente ao mais antigo
function tacaV(){const T=S.tc,camp0=(S.tw||[]).length?`<h3>Vencedores</h3>${S.tw.map(w=>`<div class="row"><div class="g"><b>${esc(w.c)}</b><span class="m">Vice: ${esc(w.v)}${w.ar?`. Artilheiro: ${esc(w.ar)}, ${w.g} gols`:''}</span></div><span class="n">${w.y}/${String(w.y+1).slice(2)}</span></div>`).join('')}`:'';if(!T)return`<p>A Taça começa na próxima temporada: nesta não havia mais datas livres.</p>${camp0}`;
 const f0=fase(T.k),n=c=>`<span>${esc(S.t[c].n)}<small class="m"> ${S.t[c].d0+1}ª</small></span>`,sit=T.w!=null?`${art0(S.t[T.w].n)==='a'?'A':'O'} ${esc(S.t[T.w].n)} venceu a Taça desta temporada.`:tcTie()?`Você está vivo na Taça. Próximo jogo: ${mao(T.k)?'volta':f0===5?'final':'ida'}, ${quandoTc(T.k)}.`:T.k<2&&T.is.includes(S.me)?'Você entra direto nos 16 avos de final.':'Você já está fora da Taça.';
 const ar=artTc()[0];
 return`<p class="m">${sit} Dois jogos por fase e final em campo neutro. ${tcFora()?'Empate na soma: valem os gols fora de casa, depois os pênaltis.':'Empate na soma: pênaltis.'}</p>${ar?`<p><b>Artilheiro:</b> ${esc(ar.n)} (${esc(S.t[ar.c].n)}), ${ar.gt} gol${ar.gt>1?'s':''}. <button class="lk" data-a="artt">Ver todos</button></p>`:''}${T.ch.map((l,f)=>`<h3>${FTC[f]}</h3>${f?'':`<p class="m">Entram direto nos 16 avos: ${T.is.map(c=>esc(S.t[c].n)).join(', ')}. ${T.m?'São os 4 primeiros da 1ª divisão na temporada passada':'São os 4 elencos mais fortes da 1ª divisão. Na próxima temporada, a vaga direta é dos 4 primeiros da liga'}.</p>`}${[...l].sort((a,b)=>[b.a,b.b].includes(S.me)-[a.a,a.b].includes(S.me)).map(t=>{const mi=[t.a,t.b].includes(S.me),[A,B]=soma(t),j=t.g.length;return`<div class="gm ${mi?'me':''}">${n(t.a)}<span class="n">${j?A+' x '+B:'x'}</span>${n(t.b)}${j?`<small style="grid-column:1/-1;text-align:center">${f<5?`Ida ${t.g[0][0]} x ${t.g[0][1]}${t.g[1]?`, volta ${t.g[1][1]} x ${t.g[1][0]}`:', falta a volta'}`:''}${t.w!=null?`${f<5?'. ':''}${f<5?'Passa':'Vence'} ${art0(S.t[t.w].n)==='a'?'a':'o'} ${esc(S.t[t.w].n)}${t.p?`, ${Math.max(...t.p)} a ${Math.min(...t.p)} nos pênaltis`:t.gf?', pelos gols fora':''}`:''}</small>`:''}${mi||f===5?t.g.map((g,i)=>quem(i?g[2].split(',').filter(Boolean).map(z=>{const q=z.split('.');q[1]=1-q[1];return q.join('.')}).join(','):g[2])).join(''):''}</div>`}).join('')}`).reverse().join('')}<h3>Prêmios por passar</h3>${FTC.map((n,i)=>`<div class="row"><span class="g">${i===5?'Vencer a final':n}</span><span class="n">${money(PTC[i])}</span></div>`).join('')}<div class="row"><span class="g">Clube do artilheiro</span><span class="n">${money(ATC)}</span></div>${camp0}`}
