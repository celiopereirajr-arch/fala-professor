// Os outros clubes jogam no que a época usa, entre três ideias a que melhor serve a eles
const MODA=()=>{const y=S.y;return[...Array(5).fill(y<2010?'4-4-2':'4-3-3'),'4-3-3','4-3-3','3-5-2','3-5-2',...(y<2010?['4-4-2 quadrado','4-4-2 quadrado','4-4-2 losango','4-1-3-2']:['4-4-2','4-3-3 com MO','3-4-3']),...(y>=1998?Array(y>=2010?8:3).fill('4-2-3-1'):[]),...(y>=2014?['3-4-2-1','3-4-2-1']:[])]};
function side0(c){const mine=c===S.me;let f=S.form,xi=[...S.xi];if(!mine){const l=squad(c).filter(p=>!p.x);let b=null;for(const q of new Set([pick(MODA()),pick(MODA()),pick(MODA())])){const sl=slots(q),L=lay(q,sl),x=monta(l,q),v=x.reduce((a,id,i)=>a+(id==null?0:valor(get(id),sl[i],L[i].k)),0);if(!b||v>b.v)b={v,q,x}}f=b.q;xi=b.x}return{c,f,xi,sl:slots(f),sty:mine?S.sty:ri(-1,1),sub:NTR(),g:0}}
// Peso de cada função no ataque e na defesa. Cada esquema muda o estilo, mas nenhum ganha só por existir
const PM={v:[.5,.7],o:[.95,.3],p:[.95,.3],q:[.95,.3]},PL=(o,k)=>o==='A'?[1.5,0]:o==='M'?PM[k]||[.7,.5]:o==='D'?[.15,.9]:[0,1.6];
function rate(s){let a=0,d=0,x=0,y=0,sg=0;const L=lay(s.f,s.sl),n=s.sl.length;const[x0,y0]=s.sl.reduce((z,o,i)=>{const[u,v]=PL(o,L[i].k);return[z[0]+u,z[1]+v]},[0,0]);s.sl.forEach((o,i)=>{const[u,v]=PL(o,L[i].k),id=s.xi[i];x+=u;y+=v;if(id==null)return;const q0=get(id),e=eff(q0,o,L[i].k)*(q0.sc===2?.7:q0.sc?.9:1)+(s.c===S.me?clamp((moral(q0)-55)/20,-2,2)+forcaT():s.mo||0);a+=e*u;d+=e*v;if(o!=='G'){const[c,g]=tend(q0);sg+=g;a+=g*TATQ;d+=Math.max(0,c)*TDEF-g*TATQ*y0/x0}});d+=sg*sg*.03;const q=(46.1*(n/11)**2/(x*y))**.45;return[a*q*(1+s.sty*.1),d*q*(1-s.sty*.09)]}
// O que fica marcado antes de a bola rolar: o que o olheiro viu, o onze inicial e a moral deles
function iniJ(k){const[m,s]=my(),o=m.h===s?m.a:m.h;G.ok=k;G.lm=[...s.xi];G.lf=s.f;o.mo=moralO(o.c)}
function play(){tcAnda();fixXI();const kj=chaveJ()?.k;if(kj)olheiro();if(tcMeu()){G={m:0,run:true,sp:vel,tc:1,ms:jogosTc(),ev:[]};iniJ(kj);G.ms.forEach(rt);return tick()}G={m:0,run:true,sp:vel,ms:S.fx.flatMap((f,d)=>f[S.r].map(([h,a])=>({d,h:side(h),a:side(a),l:''}))),ev:[]};iniJ(kj);G.ms.forEach(rt);tick()}
function rt(m){const h=rate(m.h),a=rate(m.a);m.ph=.0148*(m.n?1.05:1.18)*Math.pow(h[0]/a[1],2.6)*1.02;m.pa=.0148*(m.n?1.07:.95)*Math.pow(a[0]/h[1],2.6);if(G&&(m.h.c===S.me||m.a.c===S.me)){const[p,q]=peso(m);if(m.h.c===S.me){m.ph*=p;m.pa/=q}else{m.pa*=p;m.ph/=q}}}
// Som de gol: um toque só, gerado aqui mesmo, e apenas nos gols do jogo do treinador
let mudo=false,AC=null,gq=false,gv=false,gb=false,vel=220;try{vel=+localStorage.getItem(KEY+'vel')||220}catch(e){}try{mudo=localStorage.getItem(KEY+'som')==='3'}catch(e){}
const wake=()=>{if(mudo)return;try{AC??=new(window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')AC.resume().catch(()=>{})}catch(e){}};
const gol=(s,o)=>{if(s.c===S.me||o.c===S.me)gq=true};
const note=(f,t,d,v)=>{const o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)};
// Bandeira levantada: apito curto e duas notas caindo, de balde de água fria
function toca(){const k=gq,v=gv,b=gb;gq=gv=gb=false;if(!k&&!v&&!b||mudo||!AC||AC.state!=='running')return;const t=AC.currentTime+.01;if(b){for(let i=0;i<9;i++)note(i%2?2050:2350,t+i*.026,.03,.09);[[415,330,.34,.3],[330,175,.68,.62]].forEach(([a,z,x,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.setValueAtTime(a,t+x);o.frequency.exponentialRampToValueAtTime(z,t+x+d);g.gain.setValueAtTime(.0001,t+x);g.gain.exponentialRampToValueAtTime(.2,t+x+.03);g.gain.exponentialRampToValueAtTime(.0001,t+x+d);o.connect(g).connect(AC.destination);o.start(t+x);o.stop(t+x+d+.02)})}if(v)[[0,6],[.24,18]].forEach(([a,n])=>{for(let i=0;i<n;i++)note(i%2?2050:2350,t+(k?.6:0)+a+i*.026,.03,.09)});if(k)[[659,0,.09],[784,.09,.09],[988,.18,.25]].forEach(([f,a,d])=>note(f,t+a,d,.12))}
// Médias reais das cinco grandes ligas: uns 4 amarelos por jogo e, em vermelhos, 0,28 até 2005 e 0,19 de 2020 em diante
// Pênaltis por jogo, média das ligas inglesa, italiana, alemã e espanhola: 0,27 até 2010, subindo para 0,31 com o árbitro de vídeo
const txPen=()=>(.27+.04*clamp((S.y-2010)/8,0,1))/176;
const cartoes=()=>{const v=.28-.09*clamp((S.y-2005)/15,0,1);return[.0247,v/4/84,v*1.05]};
// Motivo de cada desfalque: contra quem foi e o que aconteceu. A lesão combina com o tempo parado
const LESAO=[0,'pancada no tornozelo','entorse no tornozelo','estiramento na coxa','lesão no joelho'],CART={v:'vermelho direto',2:'segundo amarelo',3:'terceiro amarelo'};
const motivo=p=>{const[q,k]=p.mt||[];return p.mt&&S.t[q]?`: ${p.w==='suspenso'?CART[k]:LESAO[k]} contra ${/^(Lazio|Roma|Juventus|Fiorentina|Sampdoria|Inter)$/.test(S.t[q].n)?'a':'o'} ${esc(S.t[q].n)}`:''};
// Gols anulados e VAR no seu jogo, com as médias das ligas: parte dos pênaltis dados pelo VAR; pênaltis que ele tira e gols que ele anula, por jogo; parte dos vermelhos vinda do monitor; vermelhos que voltam a amarelo, por jogo; e parte dos gols válidos com revisão à vista
const varN=()=>S.y>=2017?[.25,.05,.13,.2,.01,.1]:null,BANDA=()=>S.y>=2017?.12:.2,VT={gol:1500,ouve:1900,corre:1500,monitor:2300,res:2300,band:4000,ama:1400,verm:2700};
const revisa=(k,x,ok,o)=>{G.vr={k,f:k==='band'||k==='gol'?'gol':'ouve',x,ok:ok?1:0,...o};G.run=false};
function autorG(s){const l=s.xi.map((id,i)=>{if(id===null)return null;const p=get(id);return[p,s.sl[i]==='G'?[.01,.01,.01,.15,1.2][tend(p)[1]+2]:{A:6,M:2.6,D:.7}[s.sl[i]]*nv(p,1,TGO)]}).filter(Boolean);let z=R()*l.reduce((a,b)=>a+b[1]*b[0].s,0),p=l[0][0];for(const b of l){z-=b[1]*b[0].s;if(z<=0){p=b[0];break}}return p}
function marcaG(m,x,p){const s=m[x],o=m[x==='h'?'a':'h'],nm=S.t[s.c].n;s.g++;G.tc?p.gt=(p.gt||0)+1:p.g++;(m.gs??=[]).push([G.m,x==='h'?0:1,p.id,0]);gol(s,o);m.l=`${G.m}' ${p.n}`;if(s.c===S.me||o.c===S.me){notaGol(s,o,p.id);G.ev.unshift(`${G.m}' Gol ${art0(nm)==='a'?'da':'do'} ${nm}: ${p.n}`)}}
function penalti(s){G.run=false;G.pen=s.c===S.me?{m:1,f:'meu'}:{m:0,f:'corre',b:camp(s).sort((a,b)=>shot(b)-shot(a))[0].id};G.ev.unshift(`${G.m}' Pênalti para ${art0(S.t[s.c].n)==='a'?'a':'o'} ${S.t[s.c].n}!`)}
function amarela(s,o,p,nm){(s.am??={})[p.id]=1;p.ca=(p.ca||0)+1;if(p.ca>=3){p.ca=0;p.nx=Math.max(p.nx||0,1);p.w='suspenso';p.mt=[o.c,3]}somaN(p.id,-.3);G.ev.unshift(`${G.m}' Amarelo: ${p.n} (${nm})${p.nx?', fora do próximo jogo':''}`)}
// Tira da lista o gol que acabou de ser anulado (pode ter entrado uma troca por cima)
const tiraGol=()=>{if(G.ntb)G.nt=G.ntb;const i=G.ev.findIndex(t=>t.startsWith(`${G.m}' Gol`));if(i>=0)G.ev.splice(i,1)};
function passoVar(){const v=G.vr,[m]=my(),s=m[v.x],o=m[v.x==='h'?'a':'h'],nm=S.t[s.c].n,p=v.p==null?null:get(v.p);
 if(v.f==='ama'){v.f='verm';v.ja=1}
 else if(v.f==='gol'){if(v.k==='band'){v.f='band';gb=true;s.g--;G.tc?p.gt--:p.g--;m.gs.pop();m.l=v.l||'';tiraGol();G.ev.unshift(`${G.m}' Gol anulado ${art0(nm)==='a'?'da':'do'} ${nm}: ${p.n}`);toca()}else v.f='ouve'}
 else if(v.f==='ouve'&&v.k!=='gol')v.f='corre';else if(v.f==='corre')v.f='monitor';
 else if(v.f==='ouve'||v.f==='monitor'){v.f='res';
  if(v.k==='gol'&&!v.ok){s.g--;G.tc?p.gt--:p.g--;m.gs.pop();m.l=v.l||'';tiraGol();G.ev.unshift(`${G.m}' Gol anulado ${art0(nm)==='a'?'da':'do'} ${nm}: ${p.n}`)}
  if(v.k==='pen'&&!v.ok)G.ev.unshift(`${G.m}' VAR: sem pênalti para ${art0(nm)==='a'?'a':'o'} ${nm}`);
  if(v.k==='verm'){if(v.ok)expulsa(m,s,s.xi.indexOf(v.p),p,true,nm,'Vermelho direto',o.c,'v');else amarela(s,o,p,nm)}
  toca()}
 else{G.vr=null;if(v.k==='pen'&&v.ok)penalti(s);G.run=!G.av&&!G.pen;save();draw();if(G.run)timer=setTimeout(tick,500);else anda();return}
 save();draw();anda()}
// Goleiro também se machuca (metade da chance de um jogador de linha) e, muito raramente, leva vermelho direto
const GLES=.5/10.5,GVER=.02,daLinha=g=>R()<g?0:ri(1,10);
// Derrubar o atacante na área sendo o último homem: pênalti e vermelho. Desde 2016 a regra perdoa quem tentou jogar a bola
const ultimoG=s=>s.xi[0]!=null&&get(s.xi[0]).o==='G'&&R()<(S.y<2016?.015:.004);
// Gol vazio, sem goleiro para entrar: alguém da linha vai para lá
function noGol(s,mine){if(s.xi[0]!=null)return;let k=-1;s.xi.forEach((id,i)=>{if(i&&id!=null&&(k<0||get(id).s<get(s.xi[k]).s))k=i});if(k<0)return;const p=get(s.xi[k]);s.xi[0]=p.id;s.xi[k]=null;if(mine)G.ev.unshift(`${G.m}' ${p.n} vai para o gol`)}
// Lesão em campo. ag: jogava no sacrifício e agravou
function lesiona(m,s,k,p,mine,nm,y,ag){ag||=p.sc?1:0;if(!ag)(m.lx??=[]).push(p.id);let n=ag?ri(2,4):ri(1,4);
   // Lesão leve, ou qualquer uma sem trocas: o treinador escolhe se ele sai ou se fica em campo mancando
   if(s.c===S.me&&!ag){const lv=n<3&&R()<.75;if(lv||!s.sub){if(lv)n=1;p.sc=lv?1:2;p.nx=n;p.w='lesionado';p.mt=[m[y].c,n];G.run=false;G.a=G.b=null;rt(m);G.ev.unshift(`${G.m}' Lesionado: ${p.n} (${nm})`);G.av={t:'les',lv:lv?1:0,esc:p.id,tx:`${p.n} lesionado`,sb:`${lv?'Lesão leve':LESAO[n][0].toUpperCase()+LESAO[n].slice(1)}. ${`Fora por ${jg(n)}`}. Se ficar em campo, rende ${lv?'menos':'bem menos'} e pode agravar.${s.sub?'':` Se sair, você fica com ${camp(s).length-1}.`}`};return}}
   delete p.sc;p.nx=n;p.w='lesionado';p.mt=[m[y].c,n];(s.out??=[]).push(p.id);
   if(s.c===S.me){s.xi[k]=null;s.lq=p.id;G.run=false;G.a=G.b=null;if(s.sub){s.les=(s.les||0)+1;G.a=k}rt(m);G.av={t:'les',tx:ag?`Piorou a lesão de ${p.n}`:`${p.n} lesionado`,sb:`${LESAO[n][0].toUpperCase()+LESAO[n].slice(1)}. Fora por ${jg(n)}. ${s.sub?'Escolha quem entra no lugar dele.':'Você não tem mais trocas: fica com '+camp(s).length+'.'}`}}
   else{const lk=lay(s.f,s.sl)[k].k,b=s.sub&&squad(s.c).filter(z=>!z.x&&!z.nx&&!s.xi.includes(z.id)&&!s.out.includes(z.id)&&!(s.rd||[]).includes(z.id)).sort((a,b)=>eff(b,s.sl[k],lk)-eff(a,s.sl[k],lk))[0];if(b){const z=place(s.xi,s.sl,s.im,k,b,s.f);s.xi=z.xi;s.sl=z.sl;s.im=z.im;s.sub--}else s.xi[k]=null;rt(m)}
   if(mine)G.ev.unshift(`${G.m}' Lesionado: ${p.n} (${nm})`)}
function minuto(){const[qa,qd,qs]=cartoes(),pp=txPen(),rv=varN(),vl=G.m<90&&G.m!==45;G.ms.forEach(m=>[m.h,m.a].forEach(s=>{if(s.xi[0]==null){noGol(s,[m.h.c,m.a.c].includes(S.me));rt(m)}}));G.ms.forEach(m=>[['h','a'],['a','h']].forEach(([x,y])=>{const s=m[x],mine=s.c===S.me||m[y].c===S.me,nm=S.t[s.c].n;if(mine&&G.vr)return;if(desespero(m,x))return;
  if(R()<m['p'+x]*tiraPe(s,m[y])){marcaG(m,x,autorG(s));if(mine&&rv&&vl&&!G.pen&&R()<rv[5])revisa('gol',x,1,{p:m.gs.at(-1)[2]})}
  else if(mine&&vl&&!G.pen&&R()<BANDA()/176){const p=autorG(s),l=m.l;marcaG(m,x,p);revisa('band',x,0,{p:p.id,l})}
  else if(mine&&vl&&rv&&!G.pen&&R()<rv[2]/176){const p=autorG(s),l=m.l;marcaG(m,x,p);revisa('gol',x,0,{p:p.id,l,mo:R()<.8?0:1})}
  if(mine&&G.vr)return;
  if(R()<pp&&G.m!==45&&G.m<90&&!G.pen){if(mine){if(rv&&R()<rv[0])revisa('pen',x,1);else if(ultimoG(m[y])){G.pf=x;expulsa(m,m[y],0,get(m[y].xi[0]),true,S.t[m[y].c].n,'Vermelho direto',s.c,'v',1)}else penalti(s)}else{if(ultimoG(m[y]))expulsa(m,m[y],0,get(m[y].xi[0]),false,S.t[m[y].c].n,'',s.c,'v');kick(m,x,y,s.xi.filter(z=>z!=null).map(get).sort((a,b)=>shot(b)-shot(a))[0])}}
  if(mine&&vl&&rv&&!G.pen&&!G.vr&&R()<rv[1]/176)revisa('pen',x,0);
  if(mine&&vl&&rv&&!G.pen&&!G.vr&&R()<rv[4]/176){const id=s.xi[ri(1,10)];if(id!=null&&!s.am?.[id])revisa('verm',x,0,{p:id})}
  if(mine&&G.vr)return;
  {const k=ri(0,10),id=s.xi[k];if(id!=null&&R()<(qa-s.sty*.0015)*nv(get(id),0,TAM)&&(k||R()<.3)){const p=get(id);s.am??={};if(!s.am[id]||R()<qs){s.am[id]=(s.am[id]||0)+1;if(s.am[id]>1)expulsa(m,s,k,p,mine,nm,'Segundo amarelo, expulso',m[y].c,2);else{p.ca=(p.ca||0)+1;if(p.ca>=3){p.ca=0;p.nx=Math.max(p.nx||0,1);p.w='suspenso';p.mt=[m[y].c,3]}if(mine)somaN(id,-.3),G.ev.unshift(`${G.m}' Amarelo: ${p.n} (${nm})${p.nx?', fora do próximo jogo':''}`)}}}}
  if(mine&&G.vr)return;
  if(s.c===S.me&&vl&&!G.pen&&!G.av){const k=s.xi.findIndex(id=>id!=null&&get(id).sc&&R()<(get(id).sc===2?.004:.0022));if(k>=0){lesiona(m,s,k,get(s.xi[k]),true,nm,y,1);return}}
  {const de=i=>s.xi[i]==null?null:get(s.xi[i]),kv=daLinha(GVER),kl=daLinha(GLES),pv=de(kv),pl=de(kl),ve=pv?qd*nv(pv,0,TVE):0,le=pl?.0007*nv(pl,2,TLE):0;if(R()<ve+le){if(!(mine&&G.pen)){const vm=R()<ve/(ve+le),k=vm?kv:kl,p=vm?pv:pl;if(vm){if(mine&&rv&&vl&&R()<rv[3])revisa('verm',x,1,{p:p.id});else expulsa(m,s,k,p,mine,nm,'Vermelho direto',m[y].c,'v')}else lesiona(m,s,k,p,mine,nm,y)}}}}));
 if(G.m%15===0)G.ms.forEach(m=>{[m.h,m.a].forEach(s=>s.xi.forEach((id,i)=>{if(id!=null){const p=get(id);p.e=Math.max(35,p.e-(i?ri(2,4):1))}}));banco(m);rt(m)})}
function tick(){clearTimeout(timer);if(!G||!G.run)return;if(G.pf){const[m]=my(),s=m[G.pf];delete G.pf;if(s.xi.some(z=>z!=null)){[m.h,m.a].forEach(q=>noGol(q,true));rt(m);penalti(s);save();draw();anda();return}}G.un=[];G.m++;anotaT();minuto();pontua();
 if(G.m===45){G.run=false;G.ev.unshift('Intervalo')}if(G.m>=90){G.run=false;if(G.tc)comecaTc();else{G.fim=true;finish()}}
 if(G.vr?.k==='exp'&&(G.fim||G.pen||G.dp))G.vr=null;
 toca();if(G.m%5===0||!G.run)save();if(!(dedo&&Date.now()-dedo<1500&&G.run))draw();if(G.run)timer=setTimeout(tick,G.sp);else anda()}
