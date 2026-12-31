# Cartão "Mezzala": quando é reconhecido e quantas vezes aparece na escalação automática
from base95 import *
T="""()=>{const E=__e;E('draw=()=>{};save=()=>{}');const S=__t().S;const l=E('squad')(S.me).filter(p=>p.o!=='G').slice(0,3),sl=E('slots')('4-4-2'),L=E('lay')('4-4-2',sl),at=k=>L.map((q,i)=>[q.k,i]).filter(q=>q[0]===k).map(q=>q[1]);
const[me]=at('l'),[md]=at('r'),[c1,c2]=at('c');const ve=(lug,pe1,pe2,pe3,k1)=>{const[a,b,c]=l;Object.assign(a,{o:k1==='e'?'D':'M',k:k1||'l',pe:pe1});Object.assign(b,{o:'M',k:'c',pe:pe2});Object.assign(c,{o:'M',k:'c',pe:pe3});const xi=Array(11).fill(null);xi[lug==='e'?me:md]=a.id;xi[c1]=b.id;xi[c2]=c.id;const s={f:'4-4-2',sl,xi,sty:0,c:S.me};return'mezzala'in E('ideias')(s,E('campo')(s),null)};
return[['destro ME + MC canhoto ao lado',ve('e','D','E','D'),true],['canhoto MD + MC destro ao lado',ve('d','E','E','D','r'),true],['destro ME + MC destro ao lado',ve('e','D','D','E'),false],['canhoto ME',ve('e','E','E','D'),false],['canhoto MD + MC canhoto ao lado',ve('d','E','D','E','r'),false],['ambidestro ME',ve('e','A','E','D'),false],['MC ambidestro',ve('e','D','A','D'),false],['sem pé',ve('e','','E','D'),false],['lateral de ME',ve('e','D','E','D','e'),false]].map(([n,a,b])=>[a===b?'ok':'ERRADO',n])}"""
Q="""()=>{const E=__e;const S=__t().S;let n=0,t=0;for(const f of['4-4-2','4-5-1','3-5-2 com meias'])for(const c of S.t){const xi=E('best')(c.id,f),s={f,sl:E('slots')(f),xi,sty:0,c:c.id};if(xi.length<11)continue;t++;if('mezzala'in E('ideias')(s,E('campo')(s),null))n++}return[n,t]}"""
with sync_playwright() as p:
    g=abre(p);novo(g,'Flamengo');print('automático',g.evaluate(Q))
    for c in g.evaluate(T):print(*c)
    print(g.er);g.br.close()
