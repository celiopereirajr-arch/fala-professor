# Percorre o jogo inteiro em outra língua e lista o que ficou em português. Uso: linguas.py <língua> [temporadas] [clube]
from base95 import *
P="""async([anos,dif])=>{const E=__e,A=E('A'),w=()=>new Promise(r=>setTimeout(r,0)),fal=new Set();
const nomes=new Set();[...E('BASE'),...[]].forEach(l=>{const a=l.split('|');nomes.add(a[0]);a.slice(5).forEach(t=>t.split(',').forEach(z=>nomes.add(z.replace(/ \\d.*$/,''))))});E('NOVOS').forEach(l=>nomes.add(l.split('|')[2]));E('TREI').forEach(n=>nomes.add(n));E('NTREI').forEach(n=>nomes.add(n[1]));
E('(f)=>{falta=f}')(c=>{c=c.replace(/^\\d+' /,'').replace(/^[\\s,;:.(]+|[\\s,;:.]+$/g,'');const b=c.replace(/^\\d+\\. |^(ZAG|LE|LD|VOL|M[COED]|P[ED]|SA|CA|G) | \\(.*\\)$| \\d+$|\\)$/g,'');if(b.split(', ').every(x=>nomes.has(x.split(' (')[0]))||nomes.has(b)||nomes.has(b.split(' (')[0])&&(!b.includes(' (')||nomes.has(b.split(' (')[1])))return;if(c&&/[a-zà-ú]/.test(c)&&!nomes.has(c))fal.add(c)});
const fecha=()=>document.querySelectorAll('.bv').forEach(e=>e.remove());let larg=new Set();
const mede=async t=>{await w();document.querySelectorAll('button:not(.sh),#app h1,#app h2,th').forEach(b=>{if(!b.closest('.capa')&&b.clientWidth&&b.scrollWidth>b.clientWidth+2)larg.add(t+': '+b.textContent.trim().slice(0,40))});if(document.documentElement.scrollWidth>innerWidth+1)larg.add('PÁGINA '+t+' '+document.documentElement.scrollWidth)};
const R=Math.random,S0=()=>__t().S;if(dif)A.hd();
const ver=async()=>{for(const t of['time','jogo','tabela','mercado','clube','mais']){fecha();A.tab(t);await mede(t);
 if(t==='time'){A.sw(S0().xi[3]);await mede(t);A.sw(S0().xi[3])}
 if(t==='tabela'){for(const k of['c','j','a','t']){A.tbv(k);await mede(t+k)}A.artt();await w();A.tbv('c');A.team(3);await mede('team');A.team(S0().me);await w()}
 if(t==='mercado'){for(const k of['leil','vend','proc']){A.mt(k);await mede(k)}for(const k of['D','d','M','v','A','G','']){A.po(k);await w()}const p=S0().p.find(p=>p.c!==S0().me);A.bid(p.id,'0');await w();A.bid(p.id,'0')}
 if(t==='clube'){for(const k of['f','e','v','c','n','h']){A.clv(k);await mede('clube '+k)}for(const k of['r','c','j','f']){A.hsv(k);await w();if(k==='r'){A.rkv('t');await w();A.rkv('p');A.rka();await w();A.rka()}}A.gestor();await mede('gestor');fecha();if((S0().nw||[])[0]){A.verNot(S0().nw[0].y);await mede('jornal');fecha()}}
 if(t==='mais'){A.edx(S0().p.find(p=>p.c===S0().me&&p.o!=='G').id);await mede('editor')}}
 A.aj();await mede('ajuda');fecha();S0().log.forEach(l=>E('T')(l));E('T')(S0().sack?.x||'');E('popRisco')(1);await w();fecha();E('popRisco')(2);await w();fecha();
 S0().p.slice(0,200).forEach(p=>E('T')(E('fora')({...p,x:p.x||2,w:p.w||'lesionado'}).replace(/<.*?>/g,'')))};
let n=0;for(let a=0;a<anos;a++){for(let g=0;g<60;g++){let S=S0();if(S.r>=18&&!E('tcMeu()')){A.end();await mede('fim');E('tab="time"');for(let i=0;i<8&&document.querySelector('.bv');i++){await mede('popup');const b=document.querySelector('.bv');if(b.classList.contains('prem'))A.guardaMed();else if(b.classList.contains('popn'))A.fechaNot();else{b.remove()}}S=S0();if(S.sack)A.job(S.sack.l[0].id,1);else if(S.off.length&&R()<.7){A.job(S.off[0].id,1);await mede('troca');A.jobok(S.off[0].id,1)}else A.stay();await w();fecha();await ver();break}
 if(n++%6===0)await ver();fecha();A.sac&&S.p.some(p=>E('podeSac')(p))&&(A.sac(S.p.find(p=>E('podeSac')(p)).id),await mede('sacrificio'),A.sacsim(S.p.find(p=>E('podeSac')(p)).id));if(S.off.length){A.verProp();await mede('proposta');fecha()}
 A.trn(['col','fis','pen','def','jov','fol'][n%6]);if(n%5===0){const q=E('conselhos()')[0];if(q.a&&q.a!=='vend'){E('gestorFaz')(q.a);await mede('gestorFaz')}fecha()}
 A.play();for(let q=0;q<1500;q++){const G=__t().G;G.sp=1e7;clearTimeout(E('timer'));if(G.fim)break;if(G.vr){await mede('var');E('passoVar()');clearTimeout(E('timer'));continue}if(G.pen){await mede('penalti');if(G.pen.f==='meu'){A.pen()}else E('passo()');clearTimeout(E('timer'));continue}
  if(!G.run){await mede('pausa');const s=E('my()')[1];if(G.av?.esc!=null){R()<.5?A.fica():A.tira()}else{if(s.sub&&G.a==null){A.lx(5);await w();const b=document.querySelector('[data-a=lb]:not([disabled])');if(b){A.lb(b.dataset.v);await mede('troca2');A.sub();await w();if(R()<.3)A.undo()}}G.av=null;G.a=G.b=null;G.run=true;E('tick()')}clearTimeout(E('timer'));continue}
  E('tick()')}
 await mede('fimjogo');__t().G.ev.forEach(l=>E('T')(l.replace(/^\\d+' /,'')));A.done();fecha();S=S0();if(S.sack){await mede('demitido');E('T')(S.sack.x);A.job(S.sack.l[0].id,1);await mede('contrato');fecha()}}}
E('S.ave={c:120000,n:114000}');E('popTeto()');await mede('teto');fecha();E('fimUI()');await mede('fimUI');A.menu();await mede('menu');for(const k of['novo','carregar','apagar','codigo','capa']){A.tl(k);await mede('menu '+k)}
return[[...fal],[...larg]]}"""
T="""()=>{const E=__e,T=E('T'),r=[];const n=new Set();E('BASE').forEach(l=>{const a=l.split('|');n.add(a[0]);a.slice(5).forEach(t=>t.split(',').forEach(z=>n.add(z.replace(/ \\d.*$/,''))))});E('NOVOS').forEach(l=>n.add(l.split('|')[2]));E('TREI').forEach(q=>n.add(q));E('NTREI').forEach(q=>n.add(q[1]));n.forEach(x=>{if(x&&T(x)!==x)r.push(x+' => '+T(x))});return r}"""
if __name__=='__main__':
    l=sys.argv[1];anos=int(sys.argv[2]) if len(sys.argv)>2 else 2;t=sys.argv[3] if len(sys.argv)>3 else 'Roma'
    with sync_playwright() as p:
        g=abre(p,lingua=l,w=int(sys.argv[4]) if len(sys.argv)>4 else 390);print('nomes alterados',g.evaluate(T));novo(g,t);f,L=g.evaluate(P,[anos,len(sys.argv)>5]);print('POR TRADUZIR',len(f));print('\n'.join(sorted(f)));print('APERTADO',len(L));print('\n'.join(sorted(L)));print(g.er);g.br.close()
