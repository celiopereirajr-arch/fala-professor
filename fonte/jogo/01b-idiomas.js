// ---------- Línguas: o jogo escreve em português e isto traduz o que aparece na tela (dados/idiomas). As carreiras são guardadas sempre em português
const LINGUAS={pt:'Português do Brasil',en:'English',es:'Español',fr:'Français',it:'Italiano',de:'Deutsch',nl:'Nederlands',tr:'Türkçe'},MOEDA={en:['m','k'],es:[' M',' mil'],fr:[' M',' k'],it:[' mln',' mila'],de:[' Mio.',' Tsd.'],nl:[' mln',' dzd'],tr:[' mn',' bin']};
let LG='pt',LX=null,LM=new Map(),falta=null;
const maiu=s=>s[0].toLocaleUpperCase(LG)+s.slice(1),miu=s=>s[0].toLocaleLowerCase(LG)+s.slice(1),LTAG=()=>({pt:'pt-BR',en:'en-GB'})[LG]||LG;
function poeLingua(l){LG=LINGUAS[l]&&(l==='pt'||IDIOMAS[l])?l:'pt';LM=new Map();LX=null;document.documentElement.lang=LG==='pt'?'pt-BR':LG;if(LG==='pt')return;
 const ex=new Map(),re=[];IDIOMAS.pt.flatMap((k,i)=>{const v=IDIOMAS[LG][i],l=[[k,v]];if(v&&/[^.]\.$/.test(k)&&/\.$/.test(v))l.push([k.slice(0,-1),v.slice(0,-1)]);return v?l:[]}).forEach(([k,v])=>{if(!/\{[ndm]?\d\}/.test(k))return void ex.set(k,v);const o=[],x=k.replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/\{([ndm]?)(\d)\}/g,(m,t,n)=>{o.push([m,t,n]);return t==='d'?'([+-]?\\d[\\d.,]*%?)':t==='m'?'(-?\\$ ?\\d[\\d.,]*(?: mil?)?)':'((?:(?!\\. ).)+?)'});re.push([new RegExp('^'+x+'$'),v,o,k.replace(/\{\w*\}/g,'').length])});
 const pais=new Set();let dn=null;try{dn=new Intl.DisplayNames([LG],{type:'region'})}catch(e){}if(dn)NAC.forEach(q=>{const[c,n]=q.split('|');if(!ex.has(n)&&c.length===2)try{ex.set(n,dn.of(c.toUpperCase()));pais.add(n)}catch(e){}});
 LX={ex,pais,re:re.sort((a,b)=>b[3]-a[3])}}
// Números, dinheiro e ordinais no costume de cada língua
const numL=s=>LG==='en'?s.replace(/[.,]/g,c=>c==='.'?',':'.'):LG==='fr'?s.replace(/\./g,'\u202f'):s,soNum=s=>s.replace(/\d{1,3}(?:\.\d{3})+(?!\d)|\d+,\d+/g,numL),
 dinL=s=>{const[,g,n,u]=/^(-?)\$ ?([\d.,]+)(?: (mil?))?$/.exec(s)||[];return n?g+(LG==='en'?'$':'$\u00a0')+numL(n)+(u?MOEDA[LG][u==='mi'?0:1].replace(' ','\u00a0'):''):s},
 ordL=n=>LG==='fr'?n+(n==='1'?'re':'e'):LG==='en'?n+(/1[123]$/.test(n)?'th':{1:'st',2:'nd',3:'rd'}[n.slice(-1)]||'th'):n;
// Os clubes de artigo feminino passam ao masculino, para haver uma frase só
const FEM=/(?<!\p{L})(da|na|pela|à|a|A) (?=(?:Lazio|Roma|Juventus|Fiorentina|Sampdoria|Inter)(?!\p{L}))/gu,semFem=c=>c.replace(FEM,(m,a)=>({da:'do',na:'no',pela:'pelo','à':'ao',a:'o',A:'O'})[a]+' ').replace(/(?<!\p{L})a campeã(?!\p{L})/gu,'o campeão').replace(/(?<!\p{L})campeã(?!\p{L})/gu,'campeão');
function T(s){if(!LX||!s)return s;const c=s.trim();if(!c)return s;if(!/\p{L}/u.test(c)){const v=/^-?\$/.test(c)?dinL(c.replace(/\u00a0/g,' ')):soNum(c);return v===c?s:s.replace(c,()=>v)}let v=LM.get(c);if(v===undefined){v=T1(semFem(c.replace(/\u00a0/g,' ')))??c;LM.set(c,v)}return v===c?s:s.replace(c,()=>v)}
function T1(c){const{ex,re}=LX;if(ex.has(c))return ex.get(c);if(!/\p{L}/u.test(c))return soNum(c);if(/^-?\$ ?[\d.,]+(?: mil?)?$/.test(c))return dinL(c);
 let x=c[0].toUpperCase()+c.slice(1),m;if(x!==c&&ex.has(x))return LG==='de'?ex.get(x):miu(ex.get(x));x=c[0].toLowerCase()+c.slice(1);if(x!==c&&ex.has(x))return maiu(ex.get(x));
 if(m=c.match(/^(\d+) x (\d+)$/))return m[1]+' – '+m[2];if((m=c.match(/^(ZAG|LE|LD|VOL|M[COED]|P[ED]|SA|CA|G) (.+)$/))&&!/[.,]/.test(c))return ex.get(m[1])+' '+m[2];
 for(const[r,v,o]of re)if(m=c.match(r)){let k=v;o.forEach(([p,t,n],i)=>{const q=m[i+1];k=k.split(p).join(t==='n'?q:t==='d'?numL(q):t==='m'?dinL(q):T1(q)??q);if(t==='d')k=k.split(`{o${n}}`).join(ordL(q))});return k}
 if(m=c.match(/^(.+ (?:|d|n))a$/))if(ex.has(m[1]+'o'))return ex.get(m[1]+'o');
 const parte=(l,s,j=s)=>{let n=0;const o=l.map((q,i)=>{const t=LX.pais.has(q)&&(i||!/divisão|estádio/.test(c))?null:T1(q);if(t!=null&&t!==q)n++;else falta?.(q);return t??q});return n?o.join(j):null};
 const f=c.replace(/([.!?]) +(?=\S)/g,'$1\n').split('\n');if(f.length>1)return parte(f,' ');
 if(/[^.]\.$/.test(c)){const t=T1(c.slice(0,-1));if(t!=null)return t+'.'}
 for(const s of[' · ',' › '])if(c.includes(s))return parte(c.split(s),s);
 if(m=c.match(/^([\s,;:.]*)(.*?)([\s,;:]*)$/s))if(m[1]||m[3]){const t=m[2]?T1(m[2]):null;return t==null?null:m[1]+t+m[3]}
 if(c.includes(', '))return parte(c.split(', '),', ');
 falta?.(c);return null}
// Troca os textos e os rótulos que entram na página. data-t escolhe entre palavras iguais com sentidos diferentes
const ATT=['aria-label','title','placeholder','alt','label'];
function noT(n){const p=n.parentNode,v=n.nodeValue;if(!p||!v||!/\S/.test(v)||p.closest('[translate=no],script,style,textarea'))return;if(p.tagName==='OPTION'&&!p.hasAttribute('value'))p.value=v;if(LX.pais.has(v.trim())&&p.tagName!=='OPTION')return;const k=p.dataset?.t||(p.tagName==='TH'?'th:':p.classList.contains('pfe')?'pe:':'')+v.trim(),t=k===v.trim()?T(v):LX.ex.get(k)??T(v);if(t!==v)n.nodeValue=t}
function traduz(r){if(!LX)return;if(r.nodeType===3)return noT(r);if(r.nodeType!==1)return;const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),l=[];while(w.nextNode())l.push(w.currentNode);l.forEach(noT);
 [r,...r.querySelectorAll('[aria-label],[title],[placeholder],[alt],[label]')].forEach(e=>ATT.forEach(a=>{const v=e.getAttribute(a);if(v&&!e.closest('[translate=no]')){const t=T(v);if(t!==v)e.setAttribute(a,t)}}))}
// Palavra comprida demais para o botão: a letra encolhe até caber
const cabeL=()=>LX&&document.querySelectorAll('.seg button,nav button,.f button,#app h1,#app h2,.tg b,.sh .fn').forEach(b=>{let f=parseFloat(getComputedStyle(b).fontSize);while(b.scrollWidth>b.clientWidth+1&&b.clientWidth&&f>9)b.style.setProperty('font-size',(f-=1)+'px','important')});
const linguaUI=()=>`<label class="lgs" translate="no"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM2 12h20M12 2c3 3 4 6.500 4 10s-1 7-4 10c-3-3-4-6.500-4-10s1-7 4-10Z" fill="none" stroke="currentColor" stroke-width="1.800"/></svg><select id="lg" aria-label="Idioma · Language">${Object.entries(LINGUAS).filter(([k])=>k==='pt'||IDIOMAS[k]).map(([k,n])=>`<option value="${k}" ${k===LG?'selected':''}>${n}</option>`).join('')}</select></label>`;
// Quem já jogava continua em português; quem chega vê a língua do navegador ou, se o jogo não a tiver, inglês
{let l='';try{l=localStorage.getItem(KEY+'lg')||'';if(!l&&![...Array(localStorage.length).keys()].some(i=>/^prancheta95(:|$)/.test(localStorage.key(i)||'')))l=(navigator.languages||[navigator.language||'pt']).map(x=>x.slice(0,2).toLowerCase()).find(x=>LINGUAS[x])||'en'}catch(e){}poeLingua(l||'pt')}
new MutationObserver(ms=>{if(!LX)return;ms.forEach(m=>m.addedNodes.forEach(traduz));cabeL()}).observe(document.body,{childList:true,subtree:true});
