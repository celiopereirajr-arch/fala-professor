let S=null,tab='time',G=null,timer=0,mk='',edC=0,tDiv=null,vt=0,mt='proc',lim=30,cloudOK=false,look=true,saved='';
const F={q:'',o:'',s:0,d:'',m:'',i:'',t:'s',ok:true},CH=[14e6,11e6,8e6,6e6,4e6,3e6],AR=[35e5,28e5,2e6,15e5,1e6,7e5],MIN={G:1,D:4,M:3,A:2};
const val=p=>Math.round((Math.pow(Math.max(1,p.s+(p.a<=23?Math.max(0,p.pt-p.s)*.45:0)-55)/10,3.2)*320e3+40e3)*(p.a>=34?.3:p.a>=32?.5:p.a>=30?.75:1)*(1-.06*Math.max(0,tend(p)[2]))),wage=p=>Math.round(Math.pow(Math.max(1,p.s-55)/10,3.2)*1920+1740);
const say=t=>{$('msg').textContent=t;clearTimeout(say.t);say.t=setTimeout(()=>$('msg').textContent='',4200)};
let modo=0,saiHd=false;
const vis=()=>!S?.hd,nf=v=>vis()?`<span class="n">${v}</span>`:'',semF=t=>vis()?t:t.replace(/ para força \d+/,'');
const MDT=['Você vê a força de cada jogador e pode pedir a melhor escalação.','Você não vê a força de ninguém e não há escalação automática. Só conta o que você sabe de futebol.'];
const squad=c=>S.p.filter(p=>p.c===c).sort((a,b)=>P.indexOf(a.o)-P.indexOf(b.o)||so(a)-so(b)||(vis()?b.s-a.s:a.n.localeCompare(b.n))),me=()=>S.t[S.me];
const pack=()=>JSON.stringify({...S,G,ts:Date.now()});
const MAXS=12,TAB0='time',COMH=0,ficha=o=>{const t=(o.hist||[]).filter(h=>h.pos===1).length,c=o.t[o.me];return{t:`${c.n}, ${o.y}/${String(o.y+1).slice(2)}`,d:`${o.name}, ${c.d0+1}ª divisão${o.hd?', modo difícil':''}${t?', '+t+(t>1?' títulos':' título'):''}`,cp:o.cp}};
// ---------- várias carreiras: cada uma no seu documento; a primeira continua onde sempre esteve
let CS=[],SID=null,dbx=null,pasta='',apg='';const fila={};
const LK=i=>i==='carreira'?KEY:KEY+':'+i,novoId=()=>'c'+Date.now().toString(36),cheio=()=>CS.length>=MAXS&&(say(`Você já tem ${MAXS} carreiras salvas. Apague uma para abrir lugar.`),true);
const poe=(i,j)=>{const o=JSON.parse(j),k=CS.find(c=>c.id===i),v={id:i,j,ts:o.ts||0,...ficha(o)};k?Object.assign(k,v):CS.push(v);CS.sort((a,b)=>b.ts-a.ts)};
const grava=(i,j)=>{try{localStorage.setItem(LK(i),j);return true}catch(e){}
 // Sem espaço: com conta, as outras carreiras estão na nuvem e podem sair daqui
 if(cloudOK)try{CS.forEach(c=>c.id!==i&&!fila[c.id]&&localStorage.removeItem(LK(c.id)));localStorage.setItem(LK(i),j);return true}catch(e){}return false};
function daqui(){const t={};try{for(let n=0;n<localStorage.length;n++){const k=localStorage.key(n),i=k===KEY?'carreira':k.startsWith(KEY+':')?k.slice(KEY.length+1):null;if(!i)continue;try{const j=localStorage.getItem(k),o=JSON.parse(j);if(!o)continue;if(o.del)t[i]=o.ts;else poe(i,j)}catch(e){}}}catch(e){}return t}
const quando=t=>t?new Date(t).toLocaleString(LTAG(),{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):'';
const LOGO=`@@arte/logo.svg@@`,ICO=`@@arte/logo-icone.svg@@`;
const TMS={claro:'Claro',escuro:'Escuro',classic:'Classic'};let tema='classic';try{const t=localStorage.getItem(KEY+'tema');if(TMS[t])tema=t}catch(e){}
const temaUI=(x='')=>`<div class="tms${x}" role="group" aria-label="Tema">${Object.entries(TMS).map(([k,n])=>`<button data-a="tema" data-v="${k}" aria-pressed="${tema===k}">${n}</button>`).join('')}</div>`;
const vesteTema=()=>{const d=document.documentElement.dataset;d.tema=tema};vesteTema();
let TL='capa',volta=false;
const lista=()=>CS.map(k=>`<div class="cr"><b>${esc(k.t)}</b><span>${esc(k.d)}${k.cp?'. Cópia salva':''}. Última vez: ${quando(k.ts)}</span><div class="f">${TL==='apagar'?`<button data-a="apagar" data-v="${k.id}">${apg===k.id?'Toque de novo para apagar':'Apagar'}</button>`:`<button data-a="abre" data-v="${k.id}">Continuar</button>${COMH?`<button data-a="abreh" data-v="${k.id}">História</button>`:''}`}</div></div>`).join('');
function abre(i,t){PV=J=null;const k=CS.find(c=>c.id===i);if(!k)return;SID=i;apg='';A.used=false;try{sessionStorage.setItem(KEY+'on',i)}catch(e){}tab=t||TAB0;sel=null;load(JSON.parse(k.j));scrollTo(0,0)}
// Um código ou arquivo entra sempre como carreira nova, sem tocar nas outras
function entra(o){if(cheio())return;if(S)save();SID=novoId();tab=TAB0;sel=null;load(o);save();say('Carreira carregada, ao lado das outras.')}
function save(){if(!S)return;SID??=novoId();try{sessionStorage.setItem(KEY+'on',SID)}catch(e){}const j=pack();poe(SID,j);const ok=grava(SID,j);if(!cloudOK)saved=ok?'neste aparelho':'';if(!ok&&!cloudOK&&!look&&!save.a){save.a=1;say('Este navegador ficou sem espaço para salvar. Copie o código desta carreira.')}if(cloudOK){fila[SID]=j;clearTimeout(save.t);save.t=setTimeout(push,1500)}}
async function push(){const i=Object.keys(fila)[0];if(!i||save.b||!cloudOK)return;const j=fila[i];delete fila[i];save.b=true;try{await dbx.doc(pasta+'/'+i).set(j[0]==='x'?{id:i,del:1,ts:+j.slice(1)}:{id:i,j,ts:JSON.parse(j).ts||Date.now()});if(i===SID)saved='na sua conta, às '+new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}catch(e){if(i===SID)saved='só neste aparelho (a conta não respondeu)'}save.b=false;push()}
// Junta o que está na conta com o que está neste aparelho: em cada carreira ganha a mais recente
async function sincro(){const[db,u]=await Promise.all([claude.use('db'),claude.use('user')]);const id=u&&await u.id();if(!db||!id)throw 0;dbx=db;pasta='data/users/'+id;let l;
 try{const x=await db.collection(pasta).get();if(x.metadata?.fromCache===true)throw 0;l=x.docs.map(d=>d.data())}catch(e){const x=await db.doc(pasta+'/carreira').get();if(x.metadata?.fromCache===true)throw 0;l=x.exists?[x.data()]:[]}
 cloudOK=true;const mt=daqui(),v={};let mudou=false;l.forEach(d=>{const i=d.id||'carreira',k=CS.find(c=>c.id===i),n=k?k.ts:0;v[i]=1;
  if(d.del){if(k&&d.ts>n&&!(i===SID&&A.used)){CS=CS.filter(c=>c!==k);try{localStorage.removeItem(LK(i))}catch(e){}if(i===SID){S=G=SID=null;mudou=true}}else if(k)fila[i]=k.j;return}
  if(!d.j)return;if(mt[i]>d.ts){fila[i]='x'+mt[i];return}
  if(d.ts>n+(k?3000:0)){if(i===SID&&A.used)return;poe(i,d.j);grava(i,d.j);if(i===SID)mudou=true}else if(k&&n>d.ts)fila[i]=k.j});
 CS.forEach(k=>{if(!v[k.id])fila[k.id]=k.j});if(S&&!A.used&&mudou&&CS.some(k=>k.id===SID))abre(SID);if(CS.length&&!S)document.querySelector('.bv')?.remove();push()}
function load(o){S=o;G=S.G||null;delete S.G;if(G){G.run=false;if(G.pen===true)G.pen={m:1,f:'meu'};if(G.tc)G.ms.forEach(m=>{m.t=S.tc.ch.flat().find(t=>t.a===m.t.a&&t.b===m.t.b)||m.t})}migrate();spread();ctx();draw();anda()}
// Corrige calendários antigos: afasta o jogo de volta do jogo de ida nas rodadas que faltam
const rk=f=>f.map(([a,b])=>Math.min(a,b)+'-'+Math.max(a,b)).sort().join();
function spread(){if(S.v3)return;S.v3=1;const n=S.r+(G&&!G.fim?1:0);S.fx=S.fx.map((f,d)=>{const old=f.slice(0,n),mine=d===me().d0;
 const cost=l=>{const k=l.map(rk),h=l.map(x=>x.some(g=>g[0]===S.me));let c=0;for(let i=Math.max(1,n);i<l.length;i++){for(let g=1;g<=6&&i>=g;g++)if(k[i]===k[i-g])c+=[0,1000,200,80,30,10,4][g];if(mine){if(h[i]===h[i-1])c+=2;if(i>1&&h[i]===h[i-1]&&h[i]===h[i-2])c+=40}}return c};
 let best=f,bc=cost(f);for(let t=0;t<2500&&bc>0;t++){const a=f.slice(n);for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}const l=[...old,...a],c=cost(l);if(c<bc){bc=c;best=l}}return best})}
function migrate(){if(S.v2)return;S.v2=1;S.hist??=[];const old=S.p.filter(p=>p.n.startsWith('Vaga da base'));S.p=S.p.filter(p=>!old.includes(p));
 BASE.forEach((l,i)=>{if(squad(i).length<14||!squad(i).some(p=>p.o==='G'))load1(l,i,true)});
 if(!G&&S.r<18){const nf=[0,1,2,3,4,5].map(d=>S.fx[d].slice(S.r)),out=nf.map(()=>[]);let last=null;while(nf[0].length){let k=nf[me().d0].findIndex(f=>f.some(g=>g[last==='h'?1:0]===S.me));if(k<0)k=0;last=nf[me().d0][k].some(g=>g[0]===S.me)?'h':'a';nf.forEach((f,d)=>out[d].push(f.splice(k,1)[0]))}S.fx=S.fx.map((f,d)=>[...f.slice(0,S.r),...out[d]])}}
