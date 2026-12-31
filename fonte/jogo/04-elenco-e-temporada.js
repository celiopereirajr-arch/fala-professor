const pot=(s,a)=>Math.min(95,s+(a<=18?ri(4,13):a<=21?ri(2,8):a<=23?ri(1,5):a<=26?ri(0,3):0));
const mk1=(n,o,s,a,pt,c)=>({id:S.nid++,n,o,s,a,pt:pt||pot(s,a),c,e:100,x:0,g:0});
function load1(l,i){const a=l.split('|');[5,6,7,8].forEach((x,j)=>a[x]&&a[x].split(',').forEach(z=>{const m=z.match(/^(.*?) (\d+) (\d+)(?: (\d+))?$/);S.p.push(mk1(m[1],P[j],+m[2],+m[3],+m[4]||0,i))}))}
// Carreiras ainda em 1995/96 recebem quem faltava nos elencos (8.2). Quem já está lá não muda
// Acerta em 1995 quem estava com idade ou posição errada e tira dos outros clubes quem não jogava lá
function corrige95(){const da=(n,o,b)=>S.p.find(p=>p.n===n&&p.o===o&&S.y-p.a===b);COR95[0].forEach(([n,o,b,l,a,pt])=>{const p=da(n,o,b);if(p){p.o=l;if(S.y===1995){p.a=a;p.pt=Math.max(p.s,pt||p.s)}}});COR95[1].forEach(([n,o,b])=>{const p=da(n,o,b);if(p&&p.c!==S.me&&canSell(p))S.p.splice(S.p.indexOf(p),1)});S.mk=(S.mk||[]).filter(get)}
function completa(so){const tem=new Set(S.p.map(p=>p.n+'|'+p.o+'|'+(S.y-p.a))),v=S.p;S.p=[];BASE.forEach(load1);const l=S.p.filter(p=>(!so||so.includes(p.n))&&!tem.has(p.n+'|'+p.o+'|'+(1995-p.a)));S.p=v;l.forEach(p=>{p.b=p.s;S.p.push(p)})}
const hope=p=>p.a<=21&&p.pt-p.s>=7;
// Virada do ano: jovens se aproximam do potencial, veteranos caem, alguns param e chegam revelações
function years(){const bye=[],hi=[];S.p.forEach(p=>{p.a++;const gap=p.pt-p.s,d=p.a<=23?Math.round(Math.max(0,gap)*(.12+R()*.2))+ri(-1,1):p.a<=27?Math.round(Math.max(0,gap)*(.1+R()*.2))+ri(-1,1):p.a<=31?ri(-1,1):p.a<=33?ri(-1,0):p.a<=35?ri(-2,0):ri(-4,-1),k=p.o==='G'?Math.max(d,p.a<37?ri(-1,1):-3):d;p.s=clamp(p.s+k,55,98);p.pt=Math.max(p.pt,p.s);if(p.a>30)p.pt=p.s});
 S.p.filter(p=>p.a-(p.o==='G'?3:0)>=35).sort((a,b)=>b.a-a.a).forEach(p=>{if(R()<(p.a-(p.o==='G'?3:0)-34)*.2&&(canSell(p)||p.c!==S.me&&(S.y>UANO||p.a>=38))){bye.push(p);saiu(p,'a');S.p.splice(S.p.indexOf(p),1)}});
 NOVOS.forEach(l=>{const[y,c,n,o,f,a,pt,an]=l.split('|');if(+y!==S.y||an==='x'||an&&an<=(S.jv||0))return;const t=S.t.find(t=>t.n===c);if(t&&!S.p.some(p=>p.n===n&&Math.abs(p.a-a)<3&&(p.o==='G')===(o==='G'))){const p=mk1(n,o,+f,+a,+pt,t.id);S.p.push(p);hi.push(p)}});
 // Clube cheio dispensa os mais fracos dos mais velhos; o elenco do treinador nunca é mexido
 S.t.forEach(t=>{if(t.id===S.me)return;let l=squad(t.id);while(l.length>(S.y>UANO-4?27:23)){const c=l.filter(p=>p.a>=24&&canSell(p)).sort((a,b)=>(a.s-(a.a-28)*.6)-(b.s-(b.a-28)*.6))[0];if(!c)break;saiu(c,'f');S.p.splice(S.p.indexOf(c),1);l=squad(t.id)}});
 reparte(S.y>UANO?14:17);if(S.y>UANO&&S.p.length<MINJ)S.ult=1
 return{bye:bye.sort((a,b)=>b.pt-a.pt),hi:hi.sort((a,b)=>b.pt-a.pt)}}
// Clube com pouca gente recebe quem sobra nos maiores elencos. Depois do último ano com revelações, os clubes dividem quem resta. Abaixo de 15 por clube, mais ou menos, a temporada é a última
const UANO=Math.max(...NOVOS.map(l=>+l.slice(0,4))),MINJ=880;
function reparte(x){const n=c=>S.p.filter(p=>p.c===c),q=(l,o)=>l.filter(p=>p.o===o).length,sem=new Set();
 for(let k=0;k<900;k++){let m=null;for(const t of S.t){if(t.id===S.me)continue;const l=n(t.id),f=[...'GDMA'].find(o=>q(l,o)<MIN[o]&&!sem.has(t.id+o));if(f||l.length<x&&!sem.has(t.id+'x')){if(!m||l.length<m.l)m={c:t.id,f,l:l.length}}}if(!m)return;
  const d=S.t.filter(t=>t.id!==S.me&&t.id!==m.c).map(t=>[t.id,n(t.id)]).sort((a,b)=>b[1].length-a[1].length);let p=null;for(const[,l]of d){if(!m.f&&l.length<=x)break;p=l.filter(z=>(!m.f||z.o===m.f)&&q(l,z.o)>MIN[z.o]).sort((a,b)=>a.s-b.s)[0];if(p)break}
  if(p)p.c=m.c;else sem.add(m.c+(m.f||'x'))}}
const canSell=p=>{const l=squad(p.c);return l.length>14&&l.filter(z=>z.o===p.o).length>MIN[p.o]},FM={},minhaF=()=>{const k=S.y+'.'+S.r+'.'+S.me+'.'+squad(S.me).length;if(FM.k!==k){FM.k=k;FM.v=power(S.me)}return FM.v},ask=p=>Math.round(val(p)*(1+Math.max(0,p.s-minhaF()-5)*.05)*(1.15+(p.id*7+S.r)%5*.07)/1e4)*1e4;
function eff(p,o,k){return p.s*(.72+.28*p.e/100)*apto(p,o,k)}
function best(c,form){return monta(squad(c).filter(p=>!p.x),form).filter(v=>v!=null)}
const fname=sl=>['D','M','A'].map(o=>sl.filter(x=>x===o).length).join('-');
function adapt(xi,sl,i,p,f){const n=[...sl];n[i]=(f?cabe(p,sl[i],lay(f,sl)[i].k):serve(p,sl[i]))?sl[i]:p.o;const c=o=>n.filter(x=>x===o).length,ok=c('G')===1&&n[0]==='G'&&c('D')>=1&&c('D')<=5&&c('M')>=1&&c('M')<=6&&c('A')<=4,z=ok?n:[...sl],l=xi.map((id,j)=>[j===i?p.id:id,z[j]]).sort((a,b)=>P.indexOf(a[1])-P.indexOf(b[1]));return{xi:l.map(x=>x[0]),sl:l.map(x=>x[1]),ok}}
// Coloca p no lugar i. Quem ficou improvisado por falta de vaga volta à sua posição assim que houver uma
function place(xi,sl,im,i,p,f){let z=adapt(xi,sl,i,p,f),l=(im||[]).filter(id=>id!==p.id&&z.xi.includes(id));if(!z.ok)l.push(p.id);
 for(const id of [...l]){const j=z.xi.indexOf(id),q=get(id),n=(f?cabe(q,z.sl[j],lay(f,z.sl)[j].k):q.o===z.sl[j])?{ok:true,xi:z.xi,sl:z.sl}:adapt(z.xi,z.sl,j,q,f);if(n.ok){z=n;l=l.filter(k=>k!==id)}}
 return{xi:f&&fname(z.sl)!==fname(sl)?alinha(z.xi,z.sl,f):z.xi,sl:z.sl,im:l,ok:!l.includes(p.id)}}
const slots=f=>{const[d,m,a]=fm(f);return['G',...Array(d).fill('D'),...Array(m).fill('M'),...Array(a).fill('A')]};
const get=id=>S.p.find(p=>p.id===id);
// Nome na camisa: inteiro se couber, se for apelido composto ou se houver outro igual no elenco
const last=n=>{const w=n.split(' ');let i=w.length-1;while(i>0&&/^(d[aeio]s?|van|der|le|el)$/i.test(w[i-1]))i--;return w.slice(i).join(' ')};
// Nome e apelido iguais no mesmo elenco (depois de uma compra): junta a posição ou, se for a mesma, um número
const full=p=>{const t=S.p.filter(q=>q.c===p.c&&q.n===p.n);if(t.length<2)return p.n;return t.filter(q=>q.o===p.o).length<2?`${p.n} (${p.o})`:`${p.n} ${t.sort((a,b)=>a.id-b.id).indexOf(p)+1}`};
const short=p=>full(p)!==p.n?full(p):p.n.length<=14||/ (Júnior|Neto|Filho|Baiano|Carioca|Gaúcho|Paulista|Paraíba|Pernambucano|Goiano|Mineiro|Bigode)$/.test(p.n)||S.p.some(q=>q.c===p.c&&q.id!==p.id&&last(q.n)===last(p.n))?p.n:last(p.n);
function power(c){const l=squad(c).map(p=>p.s).sort((a,b)=>b-a).slice(0,14);return l.reduce((a,b)=>a+b,0)/l.length}
function fixtures(ids){const a=[...ids].sort(()=>R()-.5),n=a.length,r=[];for(let i=0;i<n-1;i++){const g=[];for(let k=0;k<n/2;k++){const x=a[k],y=a[n-1-k];g.push((k?k:i)%2?[y,x]:[x,y])}r.push(g);a.splice(1,0,a.pop())}return[...r,...r.map(g=>g.map(([x,y])=>[y,x]))]}
// Em cada divisão só dois clubes alternam sempre casa e fora. O seu troca de lugar com um deles, antes da primeira rodada
function alterna(){const f=S.fx[me().d0],l=S.t.filter(t=>t.d0===me().d0).map(t=>t.id).filter(c=>{const v=f.map(g=>g.some(m=>m[0]===c));return v.every((x,i)=>!i||x!==v[i-1])});if(!l.length||l.includes(S.me))return;const o=pick(l),q=c=>c===o?S.me:c===S.me?o:c;S.fx[me().d0]=f.map(g=>g.map(([h,a])=>[q(h),q(a)]))}
function season(){S.r=0;S.t.forEach(t=>Object.assign(t,{pt:0,v:0,e:0,d:0,gp:0,gc:0}));S.p.forEach(p=>{p.g=0;p.e=100;p.x=0;p.ca=0;p.ev=0;p.tr=0;p.b=p.s;p.ns=0;p.sb=0;delete p.sc});S.fx=[0,1,2,3,4,5].map(d=>fixtures(S.t.filter(t=>t.d0===d).map(t=>t.id)));if(me())alterna();S.conf=Math.round(52+((S.conf??60)-50)*.4+ri(-4,6));S.warn=0;S.res=[];[...(S.vac||[])].forEach(trocaTr);S.vac=[];S.jg=[];S.p.forEach(p=>{p.gt=0});delete S.avr;delete S.avp;novaTaca();market()}
function newGame(name,team){G=null;S={v:1,v82:1,v94:1,nasc:2,jv:0,fd:2,cn:{},hd:modo,v2:1,v3:1,v5:1,v6:1,v7:1,v8:1,v9:1,v10:1,v11:1,hist:[],name,y:1995,nid:1,t:[],p:[],log:[],loan:0,form:'4-4-2',sty:0,xi:[],conf:60,mk:[]};
 BASE.forEach((l,i)=>{const a=l.split('|');S.t.push({id:i,n:a[0],k:a[1],c1:a[2],c2:a[3],cap:+a[4]});load1(l,i)});
 RANK.forEach((c,i)=>S.t[c].d0=Math.floor(i/10));
 S.me=team==='x'?pick(S.t.filter(t=>t.d0===5)).id:+team;take(S.me);S.rep=Math.max(16,fameFor(S.me));season();tab='time';save();draw()}
function take(c,b=1){if(S.ob)fechaObra();sentaTr(c);S.me=c;S.coh=42;S.hx=[];S.fh=[];S.pa=S.olh=S.pf=null;heranca(1);S.board=mkBoard();S.warn=0;delete S.avr;delete S.avp;S.res=[];S.off=[];S.sack=null;S.of=null;S.vac=(S.vac||[]).filter(x=>x!==c);if(S.r===0&&S.fx?.length)alterna();const t=me();S.cash=Math.round(((6-t.d0)*4e6+3e6)*b);S.tk=20+(5-t.d0)*5;S.loan=0;S.conf=ri(52,68);S.form=variante(S.form);S.xi=best(c,S.form)}
// Entre as variantes do mesmo esquema, a que melhor serve a quem está no elenco
function variante(f,l=squad(S.me).filter(p=>!p.x)){const n=fname(slots(f));let b=null;for(const q of esqL()){const sl=slots(q);if(fname(sl)!==n)continue;const L=lay(q,sl),v=monta(l,q).reduce((a,id,i)=>a+(id==null?0:vis()?valor(get(id),sl[i],L[i].k):apto(get(id),sl[i],L[i].k)),0);if(!b||v>b.v+.01)b={v,q}}return b?b.q:f}
