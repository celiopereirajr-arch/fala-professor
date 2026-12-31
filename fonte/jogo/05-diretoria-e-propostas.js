// Direção, reputação e propostas: tudo por contexto e sorte, sem gatilho fixo
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mkBoard=()=>({p:.65+R()*.8,a:ri(-1,1)});
// Idades corrigidas depois de conferir em fonte: nome, linha, nascimento antigo e o certo. Vale também para carreira em andamento
const IDCERTA=[['Clément','M',1980,1984],['Ameli','D',1970,1974],['Varga','D',1976,1973],['Méndez','D',1979,1971],['Turrini','M',1969,1966],['Saveljić','D',1972,1970],['Firicano','D',1969,1967],['Lembi','D',1979,1975],['Németh','A',1973,1977],['Fletcher','M',1972,1980]];
const acertaIdade=()=>IDCERTA.forEach(([n,o,b,c])=>S.p.forEach(p=>{if(p.n===n&&p.o===o&&S.y-p.a===b){p.a=S.y-c;if(p.a>30)p.pt=p.s}}));
// Na 10.6, 275 revelações foram para o ano certo. S.jv é o ano em que a carreira estava nessa hora: quem já tinha entrado antes não entra de novo, e quem passou a chegar mais cedo entra agora
const chegaAntes=m=>NOVOS.forEach(l=>{const[y,c,n,o,f,a,pt,an]=l.split('|');if(!an||an==='x'||+y>S.y||+an<=S.y)return;const t=S.t.find(t=>t.n===c),i=+a+S.y-y;if(t&&i<m&&t.id!==S.me&&!S.p.some(p=>p.n===n&&Math.abs(p.a-i)<3))S.p.push(mk1(n,o,+f,i,+pt,t.id))});
function ctx(){voltaCn();if(!(S.nasc>=2)){S.nasc=2;acertaIdade()}if(S.jv==null){S.jv=S.y;S.p.forEach(p=>{if(p.n==='Lúcio'&&p.o==='D'&&S.y-p.a===1980){p.n='Lúcio Carlos';p.a=S.y-1979}})}if(!(S.fd>=5)){const m=S.fd>=2?33:99;S.fd=5;S.p.forEach(p=>{if(p.n==='Rugani Daniele')p.n='Daniele Rugani'});chegaAntes(m)}if(!(S.fd>=6)){S.fd=6;if(S.y===1995)completa(['Chris Morris','Bryan Robson','Trevor Steven','Giancarlo Marocchi','Miguel Pardeza','José Oscar Herrera','Francisco Villarroya','Lars Eriksson','Lars Bohinen','Eddie McGoldrick','John Harkes','Alvin Martin','Cobi Jones','Manuel Amoros','Marc Hottiger'])}if(!S.v94){S.v94=1;corrige95();if(S.y===1995&&S.v82)completa(['Patxi Ferreira','Javi Navarro','Palop','Aragoneses','Desio','Mariano Hoyas']);S.p.forEach(p=>{if(p.n==='Allan Marques')p.n='Allan Rodrigues'})}if(!S.v82){S.v82=1;if(S.y===1995)completa()}if(!S.v74){S.v74=1;S.p.forEach(p=>{if(p.n==='Celades'&&p.o==='D'&&!p.k&&S.y-p.a===1976)p.o='M'})}if(!S.v72){S.v72=1;if(S.r<4&&S.wl&&S.warn===1){S.warn=0;delete S.avr;S.conf=Math.max(S.conf,62)}}if(!S.v66){S.v66=1;if(S.off?.length&&!S.sack)S.avp=S.off.map(o=>o.id)}if(!S.v63){S.v63=1;S.p.forEach(p=>{if(p.n==='Paulão'&&p.o==='D'&&!p.k&&S.y-p.a===1970)p.o='M'})}velhaTr();provaRk();lembraRk();baixaTeto();if(typeof S.hx==='number'){S.hdx=S.hx;S.hx=[]}if(!S.v7){S.v7=1;if(S.rep!=null)S.rep=Math.min(S.rep,45+(S.hist||[]).filter(h=>h.pos===1).length*6);S.off=(S.off||[]).filter(o=>S.rep==null||inReach(S.t[o.id],4))}S.mv??=(S.hist||[]).slice(0,-1).map((h,i)=>({y:h.y,k:'t',a:S.hist[i+1].t,b:h.t})).filter(m=>m.a!==m.b);if(!S.v34){S.v34=1;const h=S.hist?.[0];if(h&&h.t!==me().n&&!S.mv.some(m=>m.r!=null))S.mv.unshift({y:S.y,k:'t',a:h.t,b:me().n})}S.board??=mkBoard();S.rep??=clamp(20+(5-me().d0)*11+(S.hist||[]).filter(h=>h.pos===1).length*8,5,95);S.off??=[];S.res??=[];S.vac??=[];S.warn??=0;S.sack??=null;if(!S.v9){S.v9=1;S.off=S.off.filter(o=>S.t[o.id].d0<=me().d0)}if(!S.v8){S.v8=1;S.off=S.off.filter(o=>motive(S.t[o.id])&&sense(S.t[o.id]))}
 if(!S.v10){S.v10=1;if(!ESQ[S.form]&&!/^\d-\d-\d$/.test(S.form))S.form='4-4-2';if(S.xi.length===11&&S.xi.every(id=>id!=null&&get(id))){if(!(S.im||[]).length)S.form=variante(S.form,S.xi.map(get));S.xi=alinha(S.xi,slots(S.form),S.form)}if(G&&!G.fim)G.ms.forEach(m=>[m.h,m.a].forEach(s=>{if(s.xi.length===s.sl.length)s.xi=alinha(s.xi,s.sl,s.f)}));if(G)G.un=[]}
 if(!S.v11){S.v11=1;novaTaca(S.r+(G&&!G.fim?1:0))}
 if(G&&!G.fim)G.ms.forEach(m=>[m.h,m.a].forEach(s=>{if(s.im||s.c!==S.me)return;s.im=[];s.xi.filter(id=>id!=null&&!S.xi.includes(id)).forEach(id=>{const j=s.xi.indexOf(id),p=get(id);if(p.o!==s.sl[j]){const z=place(s.xi,s.sl,s.im,j,p,s.f);s.xi=z.xi;s.sl=z.sl;s.im=z.im}});rt(m)}))}
const rank=c=>S.t.filter(t=>t.d0===S.t[c].d0).sort((a,b)=>power(b.id)-power(a.id)).findIndex(t=>t.id===c)+1;
// Na primeira temporada depois de subir com o clube, a meta fica duas posições mais folgada, sem chegar à zona de queda
const subiu=()=>{const h=S.hist?.[0];return!!h&&h.y===S.y-1&&h.t===me().n&&h.d-1>me().d0};
const goal=()=>{const g=clamp(rank(S.me)-S.board.a,1,9);return subiu()?Math.max(g,Math.min(8,g+2)):g},posOf=c=>table(S.t[c].d0).indexOf(S.t[c])+1;
const mood=v=>v>=72?'encantada':v>=54?'tranquila':v>=40?'atenta':v>=27?'impaciente':'por um fio';
// O clube precisa de um motivo: ficou sem treinador ou está rendendo bem menos do que devia
const under=t=>posOf(t.id)>=5&&posOf(t.id)-rank(t.id)>=2,motive=t=>S.vac.includes(t.id)||S.r>4&&under(t);
// Valor que o treinador precisa ter para um clube deste tamanho pensar nele
const fameFor=c=>clamp(14+(power(c)-75)*4.2,5,92);
const inReach=(t,x=0)=>S.rep+x>=fameFor(t.id)&&t.d0>=me().d0-(S.rep>=75||S.rep-fameFor(S.me)>=18?2:1);
// A proposta tem que fazer sentido para os dois: você merece a chamada e a mudança muda mesmo alguma coisa
const well=()=>S.r>2?posOf(S.me)<=3||(posOf(S.me)<=goal()&&posOf(S.me)<=7):S.wl??S.conf>=50;
function sense(t){const up=me().d0-t.d0,w=well();
 if(up>0)return w;
 if(up===0)return w&&(S.r<3||posOf(S.me)<=5)&&power(t.id)>=power(S.me)+2.5&&rank(t.id)<=rank(S.me)-4&&(S.r<3||posOf(t.id)<=posOf(S.me)+4);
 return false} // empregado, ninguém de divisão abaixo chama você: isso só acontece depois de uma demissão
function suitors(n,low,bonus=0){const want=power(S.me)+(S.rep-42)/11+(low?-2.5:.8),l=S.t.filter(t=>t.id!==S.me&&!S.off.some(o=>o.id===t.id)&&(low?(motive(t)||S.r<5||posOf(t.id)>=6)&&t.d0>=me().d0&&power(t.id)<=power(S.me)+1&&inReach(t,3):motive(t)&&sense(t)&&inReach(t,bonus+4+R()*10+(S.r>4&&posOf(t.id)>=8?6:0)))).map(t=>{const w=want+(R()-.5)*5,bad=S.r>4?Math.max(0,posOf(t.id)-rank(t.id)):0;return[t,Math.exp(-(((power(t.id)-w)/2.4)**2))*(S.vac.includes(t.id)?5:1)*(1+bad*.25)*(Math.abs(t.d0-me().d0)>2?.15:1)*(low&&t.d0<me().d0?.2:1)+1e-9]}).filter(x=>low||x[1]>.002),o=[];
 if(low&&!l.length)S.t.filter(t=>t.id!==S.me).sort((a,b)=>power(a.id)-power(b.id)).slice(0,6).forEach(t=>l.push([t,1]));
 while(o.length<n&&l.length){let z=R()*l.reduce((a,b)=>a+b[1],0),i=l.findIndex(b=>(z-=b[1])<=0);if(i<0)i=l.length-1;o.push(l.splice(i,1)[0][0])}return o}
// Treinador de nome: anos de estrada, um título de peso, valor de mercado alto e lugar entre os dez do ranking
const renome=()=>{const o=meuTr();return S.rep>=62&&S.hist?.length>=5&&o.d[0]+o.d[1]+o.t>0&&S.cd.filter(c=>!c.f&&ptsT(c)>ptsT(o)).length<10};
// Em má fase, só ele ainda interessa a um clube maior, no máximo uma vez por temporada
function resgate(){if(S.rn===S.y||!renome())return[];const l=S.t.filter(t=>t.id!==S.me&&!S.off.some(o=>o.id===t.id)&&motive(t)&&t.d0<=me().d0&&t.d0>=me().d0-1&&power(t.id)>power(S.me)&&S.rep>=fameFor(t.id));if(!l.length)return[];S.rn=S.y;return[pick(l)]}
function offerOf(t,left){const p=posOf(t.id),x=S.r>4?rank(t.id):p,b=Math.round((.75+R()*.8)*100)/100;return{id:t.id,left,b,why:S.vac.includes(t.id)?((S.vr||{})[t.id]||'demitiu o treinador')+' e procura substituto':S.r>4&&p>=9?`luta para não cair e procura alguém para o lugar de ${nomeTr(t.id)}`:S.r>4&&under(t)?`está abaixo do esperado e procura alguém para o lugar de ${nomeTr(t.id)}`:'quer começar um novo ciclo'}}
const offTxt=o=>{const t=S.t[o.id];return`${t.d0+1}ª divisão, ${posOf(o.id)}º lugar${vis()?`, elenco de força ${power(o.id).toFixed(0)}${S.sack?'':` (o seu: ${power(S.me).toFixed(0)})`}`:''}. O clube ${o.why}. Verba: ${money(((6-t.d0)*4e6+3e6)*o.b)}.`};
// Time vivo na tabela: na meta, ou a até 4 pontos dela ou do 2º lugar. Assim a diretoria cobra, mas não demite por resultado
const vivo=()=>{const l=table(me().d0),p=l.indexOf(me())+1,g=goal();return p<=g||Math.min(l[1].pt,l[g-1].pt)-me().pt<=4};
function boardroom(res,home,opp,pos){const e=1/(1+Math.pow(10,-(power(S.me)-power(opp)+(home?1.5:-1.5))/9)),sc=(res+1)/2,d=(sc-e)*15,g=goal();S.conf=clamp(S.conf+(d<0?Math.max(-14,d/S.board.p):d)+(S.r>4?clamp(g-pos,-5,5)*.35:0)+(R()-.5)*3,0,100);
 S.rep=clamp(S.rep+(sc-e)*.9,3,99);S.res.unshift(res);S.res=S.res.slice(0,6);
 // outros clubes também trocam de treinador
 if(S.r>4&&R()<.22){const l=S.t.filter(t=>t.id!==S.me&&!S.vac.includes(t.id)&&under(t));if(l.length){const t=pick(l);S.vac.push(t.id);caiTr(t.id);S.vr={...S.vr,[t.id]:'demitiu '+nomeTr(t.id)};S.log.unshift(`${t.n} demitiu ${nomeTr(t.id)}`)}}
 if(S.r>1&&R()<.05){const t=pick(S.t.filter(t=>t.id!==S.me&&!S.vac.includes(t.id))),n=nomeTr(t.id);S.vac.push(t.id);caiTr(t.id,1);S.vr={...S.vr,[t.id]:`perdeu ${n}, que pediu para sair,`};S.log.unshift(`${n} pediu para sair ${da(t.n)} ${t.n}`)}
 S.vac.filter(id=>!S.off.some(o=>o.id===id)&&R()<.2).forEach(trocaTr);
 // propostas em aberto podem cair antes do prazo
 const foi=[];S.off=S.off.filter(o=>{o.left--;if(o.left>0&&R()>(res<0?.22:.05)){if(o.left<2)(S.avp??=[]).push(o.id);return true}S.log.unshift(`${S.t[o.id].n} desistiu de esperar por você`);foi.push(o.id);return false});foi.forEach(trocaTr);
 const form=S.res.reduce((a,b)=>a+b,0)/6,p=well()?clamp(.12+Math.max(0,form)*.25+Math.max(0,g-pos)*.03+(S.rep-30)*.0014,.05,.5):.06;
 const crise=emRisco()||S.r>4&&!well();
 if(S.r>2&&S.r<18&&S.off.length<3&&R()<(crise?.05:p)){const n=R()<.13?2:1;(crise?resgate():suitors(n,false)).forEach(t=>{S.off.push(offerOf(t,ri(1,4)));S.log.unshift(`${t.n} quer contratar você`);(S.avp??=[]).push(t.id)})}
 // demissão: cobrança (1), cargo em risco (2) e só na rodada seguinte ao aviso de risco ela pode acontecer
 const {deb,ten}=tensao();
 if(S.warn>=2&&ten>0){if(R()<ten||S.cash<-12e6)sack(S.cash<-2e6&&deb>.3?'As contas saíram do controle e a diretoria não quis esperar mais.':pick(['A diretoria se reuniu depois do jogo e decidiu mudar.','A pressão da arquibancada falou mais alto.','O presidente ligou de manhã. Foi uma conversa curta.']));else if(R()<.1&&S.cash>-2e6){S.conf+=9;S.log.unshift('O presidente veio a público: você fica no cargo')}}
 else if(ten>0){S.warn=2;S.avr=2;if(!renome()){const l=S.off.filter(o=>S.t[o.id].d0<me().d0);S.off=S.off.filter(o=>!l.includes(o));l.forEach(o=>{S.log.unshift(`${S.t[o.id].n} retirou a proposta`);trocaTr(o.id)})}S.log.unshift(deb?'A diretoria avisa: a dívida precisa cair já':'Seu cargo está em risco')}
 else if(!S.warn&&S.conf<34&&S.r>=4){S.warn=1;S.avr=1;S.log.unshift('A diretoria pediu uma reação imediata')}
 else if(S.warn>=2)S.warn=1;
 if(S.conf>48&&S.cash>-1e6){S.warn=0;delete S.avr}
 if(S.r>=18)delete S.avr}
// Por resultado, só depois de 8 rodadas na temporada e 8 jogos no clube, e com o time longe na tabela. Dívida pesa sempre
// Propostas: abrem na tela quando chegam e outra vez quando o prazo está no fim. S.avp guarda as que ainda não foram respondidas nem adiadas
const oa=n=>art0(n)==='a'?'a':'o';
// Botão nas cores de um clube, para ficar nele ou assumi-lo
const corB=t=>`background:${t.c1};color:${ink(t.c1)};border:3px solid ${t.c2}`;
const popOn=()=>S.off.filter(o=>S.avp?.includes(o.id));
function popProp(){const l=popOn();if(!l.length){delete S.avp;return}const d=document.createElement('div');d.className='bv';d.innerHTML=`<div role="dialog" aria-modal="true" aria-labelledby="ppt" class="ppr"><h2 id="ppt">${l.length>1?l.length+' clubes querem você':'Proposta de trabalho'}</h2><p>${l.length>1?'':'O telefone tocou. '}Você treina ${oa(me().n)} ${esc(me().n)}, ${posOf(S.me)}º na ${me().d0+1}ª divisão.</p>${l.map(o=>offCard(o,true)).join('')}<button data-a="depois">Responder depois</button>${rever('Jogo')}</div>`;document.body.append(d);d.querySelector('h2').tabIndex=-1;d.querySelector('h2').focus({preventScroll:true});d.scrollTop=0}
function popTroca(v,k){fechaAj();const t=S.t[+v],d=document.createElement('div');d.className='bv';d.innerHTML=`<div role="alertdialog" aria-modal="true" aria-labelledby="tct" class="ppr"><h2 id="tct">Trocar de clube?</h2><p>Você deixa ${oa(me().n)} <b>${esc(me().n)}</b> e assume ${oa(t.n)} <b>${esc(t.n)}</b>, na ${t.d0+1}ª divisão. Não dá para voltar atrás.</p><button class="p" style="${corB(t)}" data-a="jobok" data-v="${v}" data-k="${k}">Assumir ${oa(t.n)} ${esc(t.n)}</button><button data-a="nojob" style="width:100%;margin-top:8px">Ainda não</button></div>`;document.body.append(d);d.querySelector('[data-a=nojob]').focus({preventScroll:true})}
const novato=()=>S.r<8||(S.fh?.length??0)<8;
function tensao(){const deb=S.cash<-2e6?(-S.cash-2e6)/8e6:0;return{deb,ten:(!novato()&&!vivo()?Math.pow(Math.max(0,34-S.conf)/34,1.5)*.5/S.board.p:0)+deb*deb*.6}}
const emRisco=()=>S.warn>=2&&!S.sack&&S.r<18&&tensao().ten>0;
const placaR='<svg viewBox="0 0 48 44" aria-hidden="true"><path d="M24 3 46 41H2z" fill="currentColor" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M24 15v13" stroke="var(--rf)" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="35" r="2.8" fill="var(--rf)"/></svg>';
function popRisco(n){delete S.avr;save();const l=table(me().d0),p=l.indexOf(me())+1,k=Math.max(2,goal()),f=l[k-1].pt-me().pt,{deb}=tensao(),pts=q=>q+(q===1?' ponto':' pontos'),grave=n>1,t=[];
 if(grave){if(deb)t.push(`O caixa está em <b>${money(S.cash)}</b>. Abaixo de $ 2 mi negativos, a diretoria pode demitir em qualquer rodada, mesmo com vitórias. Venda alguém ou corte a folha.`);
  if(!novato()&&!vivo())t.push(`O time é o <b>${p}º</b>, a <b>${pts(f)}</b> do ${k}º lugar, e a diretoria perdeu a paciência.`,`Para sair do risco, chegue a 4 pontos do ${k}º lugar.`);
  t.push('<b>A demissão pode vir já na próxima rodada.</b>')}
 else{t.push('Os resultados não agradaram e a diretoria quer ver o time reagir.');t.push(novato()?'Por enquanto ela vai esperar. Depois de 8 rodadas e 8 jogos seus no clube, a paciência acaba.':`O cargo está seguro enquanto o time ficar a até 4 pontos do ${k}º lugar.`)}
 const d=document.createElement('div');d.className='bv';d.innerHTML=`<div role="alertdialog" aria-modal="true" aria-labelledby="rkt" aria-describedby="rkx" class="rsc${grave?' grv':''}"><div class="rsh">${placaR}<h2 id="rkt">${grave?'Seu cargo está em risco':'A diretoria quer reação'}</h2></div><div id="rkx">${t.map(x=>`<p>${x}</p>`).join('')}</div><button class="p" data-a="fechaaj">Entendi</button>${rever('Clube','Finanças')}</div>`;document.body.append(d);d.querySelector('button').focus({preventScroll:true})}
function sack(x){delete S.avr;delete S.avp;S.rep=clamp(S.rep-ri(4,9),3,99);S.off=[];{const y=vemTr(S.me);if(y!=null){S.ct[S.me]=y;x+=` ${S.cd[y].n} assume o seu lugar.`}}const n=clamp(Math.round(.6+S.rep/30+R()*1.8),1,4);const rs=R()<.3?resgate():[];S.sack={h:`Você foi demitido ${da(me().n)} ${me().n}`,x,l:[...rs,...suitors(n,true).filter(t=>!rs.includes(t))].map(t=>offerOf(t,1))}}
