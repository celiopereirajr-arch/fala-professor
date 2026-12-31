// ---------- posições de verdade. SUB, APT, ESQ e TAT vêm de dados/esquemas.json e dados/epocas.json
const SO='dzevrcloqpsa',ORD='dzeFvErcloqpsa';
const NTR=()=>S.y>=2020?5:3;
const POSM=new Map();POS.forEach(l=>{const[k,v]=l.split('|');v.split(',').forEach(n=>POSM.set(n+'|'+k[0],k.slice(1)))});
// Quem saiu dos dados e ainda está numa carreira guardada mantém a posição
COR95[1].forEach(([n,o,b,k])=>k&&!POSM.has(n+b+'|'+o)&&POSM.set(n+b+'|'+o,k));
// Função de origem, outras funções reais e se fez a ala. Sem dado, fica só a linha. O ano de nascimento separa homônimos
const cod=p=>p.o==='G'?'':p.k??POSM.get(p.n+((S?.y||0)-p.a)+'|'+p.o)??POSM.get(p.n+'|'+p.o)??'',sr=p=>{const k=cod(p)[0];return SUB[k]?k:''},faz=(p,k)=>cod(p).slice(1).includes(k),ala=p=>cod(p).endsWith('+');
// Pé de cada jogador: D direito, E esquerdo, A os dois, vazio quando não se sabe
const PEM=new Map();PEP.forEach(l=>{const[k,v]=l.split('|');v.split(',').forEach(n=>PEM.set(n,k==='-'?'':k))});
const pe=p=>p.pe??PEM.get(p.n+' '+p.o+((S?.y||0)-p.a))??PEM.get(p.n+' '+p.o)??'',peT=p=>({D:', destro',E:', canhoto',A:', ambidestro'})[pe(p)]||'';
// Improvisado num lado do campo: o pé certo ajuda um pouco, o errado atrapalha quem tem que cruzar. Nunca chega para mudar de categoria para baixo
const comPe=(p,k,v)=>{const q=pe(p);if(!v||v>=1||!q||q==='A'||!'elpEdrqF'.includes(k)||faz(p,k))return v;if('elpE'.includes(k)===(q==='E'))return Math.min(.99,v+.01);if('pq'.includes(k))return v;return Math.max(v-.015,...[.95,.92].filter(t=>v>=t).slice(0,1))};
const ps=p=>sr(p)?SUB[sr(p)][0]:p.o,so=p=>sr(p)?ORD.indexOf(sr(p)):99,papel=k=>k?SUB[k][0]:'';
const outL=p=>{const s=sr(p);if(!s)return[];const l=[...cod(p).slice(1)].filter(k=>SUB[k]);[...SO].forEach(k=>{if(k!==s&&APT[k][s]>=.99&&!l.includes(k))l.push(k)});return l},outras=p=>{const l=outL(p);return l.length?`<i class="alt" aria-label="Também joga de ${l.map(papel).join(', ')}">${l.map(k=>`<s>${papel(k)}</s>`).join('')}</i>`:''},nomeP=(p,b)=>`<b class="bx"><span>${b?flag(p):''}${esc(full(p))}</span>${outras(p)}</b>`;
const esqL=()=>Object.keys(ESQ).filter(k=>ESQ[k][0]<=S.y);
function geraE(d,m,a){const w=d===3&&m>3;return[0,['','z','zz','zzz','ezzd','EzzzF'][d]||'z'.repeat(d),w?(m===4?['EvcF']:[m>5?'vvc':'vv','EoF']):[[],['c'],['vc'],['v','cc'],['lccr'],['v','lccr'],['vv','lccr']][m]||['c'.repeat(m)],['','a','sa','paq','psaq','psasq'][a]||'a'.repeat(a)]}
const fm=f=>{const e=ESQ[f];return e?.[1]?[e[1].length,e[2].join('').length,e[3].length]:f.split('-').map(Number)};
const mesmo=(f,sl)=>!!f&&fname(slots(f))===fname(sl),nomeE=s=>mesmo(s.f,s.sl)?s.f:fname(s.sl);
// Onde fica cada um no campo e com que função
function lay(f,sl){const c=o=>sl.filter(x=>x===o).length,[d,m,a]=['D','M','A'].map(c),e=mesmo(f,sl)&&ESQ[f]?.[1]?ESQ[f]:geraE(d,m,a),o=[];
 if(c('G'))o.push({k:null,x:50,y:91,n:1});const rows=e[2].filter(Boolean),ys=[[43],[43],[54,36],[57,45,31]][rows.length];
 const fila=(l,t,py)=>[...l].forEach((k,i)=>{const n=l.length,s='EelpFdrq'.indexOf(k);let x=(i+1)/(n+1)*112-6,yy=py;if(s>=0&&(n<4||'EF'.includes(k)))x=s<4?13:87;else if(l[0]==='E'&&n===5)x=[0,31,50,69][i];if(s>=0)yy+={E:t==='D'?-9:7,F:t==='D'?-9:7,e:-3,d:-3,p:t==='A'?3:0,q:t==='A'?3:0}[k]||0;o.push({k,x,y:yy,n})});
 fila(e[1],'D',73);rows.forEach((l,i)=>fila(l,'M',ys[i]));fila(e[3],'A',14);return o}
const serve=(p,o)=>p.o===o||(o==='D'||o==='M')&&ala(p);
function apto(p,o,k){const s=sr(p);if(o==='G'||p.o==='G')return p.o===o?1:.45;if(o==='D'&&S?.lb===p.id&&libG(p)===2)return 1;if(!k||!s)return serve(p,o)?1:.9;const v=Math.max(APT[k][s]||0,faz(p,k)?.97:0);if((k==='E'||k==='F'||o==='M'&&'lr'.includes(k))&&ala(p))return Math.max(v,'elp'.includes(s)==='El'.includes(k)?1:.97);return comPe(p,k,v)||(p.o===o?.94:.9)}
const cabe=(p,o,k)=>k&&sr(p)?apto(p,o,k)>=.92:serve(p,o),srv=(p,o,k)=>k&&sr(p)?apto(p,o,k)>=.95:serve(p,o);
const tambem=p=>{const s=sr(p);if(!s)return'';const l=[...SO,'E','F'].filter(k=>k!==s&&(outL(p).includes(k)||'EF'.includes(k)&&apto(p,'M',k)===1)).map(papel);return l.length?` Também rende de ${l.join(', ').replace(/, ([^,]*)$/,LG==='pt'?' e $1':'$&')}.`:''};
// Atribuição ótima: cada lugar a um jogador, com a maior soma possível
function casa(n,m,v){const u=Array(n+1).fill(0),w=Array(m+1).fill(0),p=Array(m+1).fill(0),t=Array(m+1).fill(0);for(let i=1;i<=n;i++){p[0]=i;let a=0;const mn=Array(m+1).fill(1e9),us=Array(m+1).fill(false);do{us[a]=true;const h=p[a];let d=1e9,b=0;for(let j=1;j<=m;j++)if(!us[j]){const c=-v(h-1,j-1)-u[h]-w[j];if(c<mn[j]){mn[j]=c;t[j]=a}if(mn[j]<d){d=mn[j];b=j}}for(let j=0;j<=m;j++)if(us[j]){u[p[j]]+=d;w[j]-=d}else mn[j]-=d;a=b}while(p[a]);do{const b=t[a];p[a]=p[b];a=b}while(a)}const r=Array(n).fill(-1);for(let j=1;j<=m;j++)if(p[j])r[p[j]-1]=j-1;return r}
const valor=(p,o,k)=>{const q=apto(p,o,k);return p.s*q*(q<.95?.8:1)*(.72+.28*p.e/100)+(!k||sr(p)===k?.4:0)};
// Os onze que melhor servem ao esquema, com cada um na sua função
function monta(l,f,sl=slots(f)){const L=lay(f,sl),hd=l[0]&&l[0].c===S.me&&!vis(),on=S.xi;return casa(sl.length,Math.max(sl.length,l.length),(i,j)=>{const p=l[j];if(!p)return-500;if(!hd)return valor(p,sl[i],L[i].k);const q=apto(p,sl[i],L[i].k);return(q<.5?0:q===1&&(!L[i].k||sr(p)===L[i].k)?400:q===1?360:q>=.95?300:p.o===sl[i]?200:100)+(on.includes(p.id)?30:0)+p.a}).map(j=>l[j]?.id??null)}
// Dentro de cada linha, coloca cada um na função em que rende melhor
function alinha(xi,sl,f){const L=lay(f,sl),n=[...xi];for(const o of'DMA'){const J=sl.map((q,i)=>q===o?i:-1).filter(i=>i>=0);if(!J.length)continue;casa(J.length,J.length,(a,b)=>{const p=xi[J[b]]==null?null:get(xi[J[b]]);return p?apto(p,o,L[J[a]].k)*100+(sr(p)===L[J[a]].k?1:0):0}).forEach((b,a)=>n[J[a]]=xi[J[b]])}return n}
