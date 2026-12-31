// ---------- Ideias táticas de 1995 em diante: os cartões estão em dados/ideias.json. Aqui fica como o jogo as reconhece e quanto valem
// Em cada época a mesma ideia vale 1 (à moda), 2 (o diferencial de quem ganhava) ou 3 (à frente do seu tempo). t é uma lista [até ao ano, valor]
for(const k in IDEIA){const l=IDEIA[k].t;IDEIA[k].t=y=>l.find(q=>y<=q[0])?.[1]||1}
// Quem ficou ligado a cada ideia. Só aparece no cartão já descoberto
const abriu=k=>ABRIU[k]?`<p class="m">Nomes ligados à ideia: ${ABRIU[k]}</p>`:'';
// Líberos de verdade: jogaram assim em Copas ou nos seus clubes. Zagueiro que também é volante, ou o contrário, leva jeito
const libG=p=>LIBN.has(p.n)?2:sr(p)==='z'&&'vco'.split('').some(k=>faz(p,k))||'vc'.includes(sr(p)||'-')&&faz(p,'z')?1:0,LIBT=['nunca jogou assim','leva jeito para líbero','já jogou de líbero'];
const lbI=(xi,sl,f)=>{const k=S?.lb==null?-1:xi.indexOf(S.lb);return k>0&&sl[k]==='D'&&sl.filter(q=>q==='D').length>2&&lay(f,sl)[k].k==='z'?k:-1};
let LBA=false;
function libUI(){const sl=slots(S.form),L=lay(S.form,sl),k=lbI(S.xi,sl,S.form),l=S.xi.filter((i,n)=>i!=null&&sl[n]==='D'&&L[n].k==='z').map(get);return sl.filter(q=>q==='D').length>2&&l.length?`<details class="lbd" ${LBA?'open':''}><summary>Líbero: ${k<0?'nenhum':esc(get(S.lb).n)}</summary><p class="m">Fica na sobra, atrás da linha. Nem todo zagueiro serve.</p>${l.map(p=>`<button class="lbb ${k>=0&&S.lb===p.id?'on':''}" data-a="libe" data-v="${p.id}" aria-pressed="${k>=0&&S.lb===p.id}"><b>${esc(p.n)}</b><br><span>${LIBT[libG(p)]}</span></button>`).join('')}</details>`:''}
const MEDAL=['','Bronze','Prata','Ouro','Platina'],COLUNA=['','À moda','O diferencial da época','À frente do seu tempo','À frente do seu tempo, e com resultado'],BONUS=[0,.045,.095,.13];
const casaB=v=>[0,3,7,12,19,27,36,47,60,75].filter(q=>v>=q).length,xp=()=>S.xp??=(S.hist||[]).filter(h=>h.pos===1).length*2,nvl=()=>casaB(xp()),forcaT=()=>(nvl()-1)*.12;
const zona=q=>q.o+(q.x<35?'e':q.x>65?'d':'c');
// Lateral por dentro: lateral de pé trocado na LE ou na LD, com o ponta do mesmo lado de pé natural
const invertido=(C,q)=>{const n=sr(q.p),f=pe(q.p);if(q.o!=='D'||q.p.o!=='D'||!(n&&'ed'.includes(n)||ala(q.p))||f!=='D'&&f!=='E')return false;const e=f==='D';return q.k===(e?'e':'d')&&C.some(a=>a.o==='A'&&(e?a.x<40:a.x>60)&&pe(a.p)===(e?'E':'D'))};
// Mezzala: meia aberto (ME ou MD) de pé trocado, com o meia central mais perto dele de pé natural desse lado
const mezzala=C=>{const c=C.filter(q=>q.k==='c'&&q.o==='M');return C.find(q=>{const e=q.k==='l',m=c.length&&c.reduce((a,b)=>Math.abs(b.x-q.x)<Math.abs(a.x-q.x)?b:a);return q.o==='M'&&(e||q.k==='r')&&m&&q.p.o!=='D'&&q.q>=.95&&m.q>=.95&&pe(q.p)===(e?'D':'E')&&pe(m.p)===(e?'E':'D')})};
function ideias(s,C,t){const y=S.y,o={},n=k=>C.filter(q=>q.o===k).length,dD=n('D'),dM=n('M'),dA=n('A'),fora=C.filter(q=>q.o!=='G'),cen=q=>q.x>27&&q.x<73,L=k=>sr(k)||'-';
 if(MODA().filter(f=>f===s.f).length>1&&fora.length===10&&fora.every(q=>q.q>=.95)&&(S.coh??50)>=72)o.moda=null;
 const al=C.filter(q=>q.o==='M'&&!cen(q)&&'ed'.includes(L(q.p)));if(dD===3&&al.length>=2)o.alas=null;
 if(dA===1&&dM>=5)o.so1=null;
 const tr=C.find(q=>{const e=q.x<32,f=pe(q.p);if(!(e||q.x>68)||q.o!=='A'&&q.o!=='M')return false;const ori=(e?'qr':'pl').includes(L(q.p));return f?f===(e?'D':'E')&&(ori||q.o==='A'||'pq'.includes(q.k||'-')):ori});if(tr)o.trocado=tr.i;
 const as=C.filter(q=>q.o==='A').sort((a,b)=>Math.abs(a.x-50)-Math.abs(b.x-50)),cf=as.slice(0,2-dA%2).find(q=>q.p.o==='M');if(cf)o.falso9=cf.i;
 const rg=C.find(q=>q.k==='v'&&'colr'.includes(L(q.p)));if(rg&&dD>=3)o.regista=rg.i;
 const mz=C.find(q=>q.o==='D'&&q.p.o==='M'&&(q.k?q.k==='z':cen(q)));if(mz&&s.sty>=0)o.constroi=mz.i;
 const pd=y>=2010&&C.find(q=>invertido(C,q));if(pd)o.pordentro=pd.i;
 const ml=mezzala(C);if(ml)o.mezzala=ml.i;
 if(s.sty>0&&(media(C.map(q=>q.p.e))||0)>=82)o.pressao=null;
 if(s.sty<0&&S.olh?.dif>1&&C.some(q=>q.o==='A'&&!cen(q)))o.contra=null;
 if(t&&S.olh&&s.sty<=0){const m=sombra(C,S.olh,t);if(m?.ok)o.marca=m.m}
 const u=S.hx?.at(-1);if(u&&(G?.lm||s.xi).filter(i=>i!=null&&!u.x.includes(i)).length>=5)o.rodizio=null;
 if(C.filter(q=>q.p.a<=21).length>=4)o.garotada=null;
 const lb=lbI(s.xi,s.sl,s.f),fol=media(C.map(q=>q.p.e))||0,th=S.th||[],fr=C.filter(q=>q.o==='M'||q.o==='A').map(q=>q.p.a),h=S.hx||[];
 if(lb>0&&s.sty>=0&&libG(get(s.xi[lb])))o.libero=s.xi[lb];
 if(trocaram()>=4)o.troca=null;
 if(dD===4&&dM>=4&&lb<0&&s.sty<=0&&(S.coh??50)>=65&&S.td)o.zona=null;
 if(s.sty>=0&&(S.coh??50)>=75&&fora.filter(q=>q.p.o==='M').length>=5)o.posse=null;
 if(th.length>3&&new Set(th.slice(-4)).size>=3&&h.length>3&&h.slice(-4).every(q=>q.f===s.f))o.ensaio=null;
 if(th.length>2&&th.slice(-3).every(q=>q==='fis'))o.preparo=null;
 if(s.sty>0&&fol>=78&&fr.length>=5&&media(fr)<=25)o.gegen=null;
 if(NTR()>=5&&s.sub===0)o.banco=null;return o}
const trocaram=()=>Object.values(G?.tl?.z||{}).filter(z=>Object.values(z).filter(n=>n>=12).length>1).length;
const domina=k=>S.tt?.[k]?.v||0;
// Quanto pesa tudo isto no jogo: quanto criamos e quanto seguramos
const BASEP=[.92,.89],CERTO=1.14;
function peso(m){const[s,t]=m.h.c===S.me?[m.h,m.a]:[m.a,m.h],o=S.olh?.k&&S.olh.k===G.ok?S.olh:null,C=campo(s),on=G.id=ideias(s,C,t),md=media(C.map(q=>q.p.s))||75;let[p,q]=BASEP,fa=0,fd=0;
 for(const k in on){const i=IDEIA[k],v=domina(k),w=on[k]==null?1:clamp(.75+(get(on[k]).s-md)/22,.35,1.15),f=v<.3?-.025:BONUS[i.t(S.y)]*w*(.25+.75*Math.min(1,(v-.3)/.7))*(k==='pordentro'?1.2:1);fa+=f*i.a;fd+=f*i.d}
 p*=clamp(1+fa,.92,1.22);q*=clamp(1+fd,.92,1.22);
 if(o){const r=G.re=responde(C,o,s,t);if(r[0])p*=CERTO;if(r[1])q*=CERTO;if(o.dif>2){if(s.sty>0)q*=.95;if(s.sty<0)q*=1.03}else if(o.dif<-3&&s.sty<0&&o.a!=='contra')p*=.97}
 {const k=lbI(s.xi,s.sl,s.f);if(k>0){const g=libG(get(s.xi[k])),n=S.y<=1998?.7:0;p*=1+n*[-.02,0,.02][g]-(n?0:.015);q*=1+n*[-.01,.02,.04][g]-(n||s.sl.filter(z=>z==='D').length!==4?0:.02)}if(S.td)q*=1.012}
 const c=1+((S.coh??50)-50)*.0016,l=1-.08*(leitura(G.lm||s.xi,s.f)-.2);return[p*c*l,q*c*l]}
function anotaT(){const t=G.tl??={n:0,a:0,d:0,i:{}};t.n++;for(const k in G.id||{})t.i[k]=(t.i[k]||0)+1;if(G.re){t.a+=G.re[0];t.d+=G.re[1]}const[,s]=my();for(const q of campo(s))if(q.o!=='G'&&q.q>=.88){const z=(t.z??={})[q.i]??={},k=zona(q);z[k]=(z[k]||0)+1}if(G.m%15===0)for(const q in t.z)if(get(+q)?.c!==S.me)delete t.z[q]}
// Com o jogo resolvido, quem ganha tira o pé
const tiraPe=(s,o)=>{const d=s.g-o.g;return d<4?1:d<6?.65:.4};
// S.cn=os cartões do caderno. Até a 9.7 ficavam em S.cd, junto dos treinadores, e sumiam ao reabrir a carreira: volta o que o time ainda sabe de cor
function voltaCn(){if(S.cn)return;S.cn={};for(const k in IDEIA){const c=S.cd?.[k];if(c?.m)S.cn[k]=c;else if(S.tt?.[k]?.v>=1)S.cn[k]={m:IDEIA[k].t(S.y),y:S.y}}}
function abreCartao(k,m){const v=(S.cn??={})[k]?.m||0;if(m<=v)return;xp();S.xp+=[0,1,2,3,5][m]-[0,1,2,3,5][v];S.cn[k]={m,y:S.y};(S.pr??=[]).push({k,m})}
function aprende(gd){const t=G.tl,l=[];if(!t||!t.n)return l;const id=squad(S.me).map(p=>p.id);
 for(const k in IDEIA){if(k==='troca'?trocaram()<4:k==='banco'?!('banco' in(G.id||{})):(t.i[k]||0)<t.n*.6)continue;const q=(S.tt??={})[k]??={v:0,p:[]},v0=q.v;q.v=Math.min(1,q.v+(1+.05*(nvl()-1))/IDEIA[k].n);q.p=id;const m=IDEIA[k].t(S.y),tem=(S.cn?.[k]?.m||0)>=m;if(q.v>=1){if(gd>=0){if(!tem)abreCartao(k,m);(S.us??={})[k]=1}else if(!tem)l.push([2,'Já sai bem, mas falta um jogo sem perder:',IDEIA[k].p])}else if(v0<.3||k!=='moda')l.push([2,v0<.3?'O time ainda estranha:':'O time começa a entender:',IDEIA[k].p])}return l}
// Depois do jogo: o que pesou, para se aprender com ele
function porque(s,gd){const o=S.olh?.k===G.ok?S.olh:null,t=G.tl,l=[];if(!t?.n)return l;if(o){l.push(t.a/t.n>.5?[1,'Atacamos por onde eles sofrem.']:[0,DICA.a[o.a](o),PEDE[o.a]]);l.push(t.d/t.n>.5?[1,'Fechamos o caminho deles.']:[0,DICA.d[o.d](o),PEDE[o.d==='craque'?'craque':'D'+o.d]])}
 l.push(...aprende(gd));const c=camp(s).filter(p=>p.o!=='G'&&p.e<58).sort((a,b)=>a.e-b.e)[0];if(c)l.push([0,`${c.n} acabou o jogo sem pernas.`]);const v=leitura(G.lm||s.xi,s.f);if((S.hx||[]).length>2){if(v>=.6&&gd<=0)l.push([0,'Eles já sabiam como jogamos.']);else if(v<.3&&gd>0)l.push([1,'Mudamos, e eles não contavam com isso.'])}return l.slice(0,6)}
// Fecha o jogo do treinador: notas, moral, entrosamento, o que se aprendeu e o que os outros viram
function fechaMeu(){const[m,s]=my(),o=m.h===s?m.a:m.h,gd=s.g-o.g;G.lm0=S.hx?.at(-1)?.x||[];fechaNotas(m);animo(s,o,gd);G.pq=porque(s,gd);entrosa(G.lm||s.xi,G.lf||s.f);treina();squad(S.me).forEach(p=>delete p.sc);const b=Object.entries(G.nt||{}).sort((a,b)=>b[1]-a[1])[0];G.mb=b&&get(+b[0])?[+b[0],b[1]]:null}
const posJ=()=>{if(!G.fim||!G.nt)return'';const[,s]=my(),l=[...new Set([...s.xi,...(s.out||[]),...(s.rd||[])])].filter(i=>i!=null&&G.nt[i]!=null&&get(i)).sort((a,b)=>G.nt[b]-G.nt[a]);return`${G.mb?`<p><b>Melhor em campo:</b> ${esc(nmi(G.mb[0]))} (${esc(S.t[get(G.mb[0]).c].n)}), nota ${chN(G.mb[1])}.</p>`:''}${(G.pq||[]).length?`<h3>O que pesou</h3>${G.pq.map(([k,a,b])=>`<div class="pq p${k}"><p>${esc(a)}${b?` <span class="m">${esc(b)}</span>`:''}</p></div>`).join('')}`:''}<h3>Notas do time</h3>${l.map(i=>`<div class="row"><span class="pos">${ps(get(i))}</span><span class="g"><b>${esc(full(get(i)))}</b>${verMor(get(i))}</span><b class="nta ${G.nt[i]>=7?'boa':G.nt[i]<5.5?'ma':''}">${chN(G.nt[i])}</b></div>`).join('')}`};
// ---------- Popups: título ou medalha nova, com som próprio. Todos dizem onde rever
const rever=(...l)=>`<p class="rever">Para rever: ${l.join(' › ')}</p>`;
const medalha=m=>`<svg class="md${m}" viewBox="0 0 40 52" aria-hidden="true"><path d="M9 0h9l4 17h-8Z" fill="currentColor" opacity=".55"/><path d="M31 0h-9l-4 17h8Z" fill="currentColor" opacity=".8"/><circle cx="20" cy="33" r="17" fill="var(--md)" stroke="currentColor" stroke-width="2"/><circle cx="20" cy="33" r="12" fill="none" stroke="#0005" stroke-width="1.5"/>${m>3?'<path d="M20 23l3 6.600 7 .8-5.200 4.800 1.400 7L20 38.700 13.800 42.200l1.400-7L10 30.400l7-.8Z" fill="#17181d"/>':`<text x="20" y="38.500" text-anchor="middle" font-size="15" font-weight="700" fill="#17181d">${4-m}</text>`}</svg>`;
const trofeu=m=>`<svg class="md${m}" viewBox="0 0 40 52" aria-hidden="true"><path d="M8 4H32V16Q32 29 20 31Q8 29 8 16Z" fill="var(--md)" stroke="currentColor" stroke-width="2"/><path d="M8 8H2V12Q2 20 10 21M32 8H38V12Q38 20 30 21" fill="none" stroke="currentColor" stroke-width="2.500"/><path d="M18 31H22V39H18Z" fill="currentColor"/><path d="M11 39H29V47H11Z" fill="var(--md)" stroke="currentColor" stroke-width="2"/></svg>`;
function premia(){if(!S?.pr?.length||document.querySelector('.bv')||G)return;const q=S.pr[0],i=IDEIA[q.k];if(!i&&!q.t){S.pr.shift();return premia()}const d=document.createElement('div');d.className='bv prem';d.innerHTML=`<div role="dialog" aria-modal="true" aria-labelledby="prt" class="cta"><div class="raios md${q.m}" aria-hidden="true">${Array.from({length:12},(_,j)=>`<i style="--a:${j*30}deg"></i>`).join('')}${q.t?trofeu(q.m):medalha(q.m)}</div><h2 id="prt">${q.t?esc(q.t):`Medalha de ${MEDAL[q.m]}`}</h2>${q.t?`<p>${esc(q.x)}</p>`:`<b>${i.nm}</b><span class="m">${COLUNA[q.m]}</span><p>${i.oq}</p>${abriu(q.k)}`}<button class="p" data-a="guardaMed">${q.t?'Continuar':'Guardar no caderno'}</button>${q.t?rever('Clube','História'):rever('Clube','Caderno')}</div>`;document.body.append(d);d.querySelector('button').focus({preventScroll:true});fanfarra(q.m)}
function fanfarra(m){if(mudo||!AC||AC.state!=='running')return;const t=AC.currentTime+.05,n=(f,a,d,v)=>{const o=AC.createOscillator(),q=AC.createOscillator(),g=AC.createGain();o.type='triangle';q.type='sawtooth';o.frequency.value=f;q.frequency.value=f*1.003;const w=AC.createGain();w.gain.value=.22;g.gain.setValueAtTime(.0001,t+a);g.gain.exponentialRampToValueAtTime(v,t+a+.02);g.gain.setValueAtTime(v,t+a+d*.55);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);o.connect(g);q.connect(w).connect(g);g.connect(AC.destination);[o,q].forEach(x=>{x.start(t+a);x.stop(t+a+d+.03)})};[[392,0],[392,.15],[392,.3]].forEach(([f,a])=>n(f,a,.13,.16));[523,659,784,1047].slice(0,m+1).forEach(f=>n(f,.46,1.1+m*.15,.13));if(m>2)[1319,1568].forEach((f,i)=>n(f,.75+i*.14,.6,.07))}
// O caderno do treinador
const cartao=(k,q)=>`<div class="cta">${medalha(q.m)}<div><b>${IDEIA[k].nm}</b><span class="m"><b>${MEDAL[q.m]}</b> ${q.y}/${String(q.y+1).slice(2)} · ${COLUNA[q.m]}</span><p>${IDEIA[k].oq}</p>${abriu(k)}</div></div>`;
function caderno(){const c=S.cn||{},n=Object.keys(c).length,a=Object.entries(S.tt||{}).filter(([k,q])=>IDEIA[k]&&q.v>.05).sort((a,b)=>b[1].v-a[1].v);return`<div class="row"><span class="g"><b>${esc(S.name)}</b><span class="m">O time cresce com o treinador, por trás, a cada cartão, título e meta batida.</span></span><b>Nível ${nvl()} de 10</b></div>${a.length?`<h3>O que o time está aprendendo</h3>${a.map(([k,q])=>`<div class="row"><span class="g">${c[k]?IDEIA[k].nm:IDEIA[k].p}</span><b>${q.v>=1?'sabe de cor':q.v>=.6?'quase lá':q.v>=.3?'entendendo':'estranhando'}</b></div>`).join('')}`:''}<h3>${n} de ${Object.keys(IDEIA).length} cartões</h3><p class="m">Ninguém diz como se faz: experimente em campo, repita e veja o que o time aprende.</p>${Object.entries(SEGM).map(([g,l])=>`<h3 class="sgm"><span>${g}</span> <span class="m">${l.filter(k=>c[k]).length}/${l.length}</span></h3>${l.map(k=>c[k]?cartao(k,c[k]):`<div class="cta nao"><i aria-hidden="true">?</i><div><b>???</b><p>${IDEIA[k].p}</p></div></div>`).join('')}`).join('')}`}
// Troca de elenco ou de clube: a ideia vive em quem fica
function heranca(novo){const id=new Set(squad(S.me).map(p=>p.id));for(const k in S.tt||{}){const q=S.tt[k],f=(q.p||[]).filter(i=>id.has(i)).length/Math.max(1,(q.p||[]).length);q.v=Math.round(q.v*(novo?.45:Math.max(.5,f**.7))*100)/100;q.p=[...id]}}
