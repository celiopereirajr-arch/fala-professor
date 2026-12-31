# Cartão "Lateral por dentro": quando é reconhecido, quanto rende e quantas vezes aparece na escalação automática
from base95 import *
T="""()=>{const E=__e;E('draw=()=>{};save=()=>{}');const S=__t().S,out={};S.p.forEach(p=>p.a+=17);S.y=2012;S.form='4-3-3';
const l=E('squad')(S.me).filter(p=>p.o!=='G').slice(0,2),sl=E('slots')('4-3-3'),L=E('lay')('4-3-3',sl);
const ve=(lat,ponta,lug,y=2012)=>{S.y=y;const[a,b]=l;Object.assign(a,lat);Object.assign(b,ponta);const pos={e:L.findIndex((q,i)=>sl[i]==='D'&&q.k==='e'),d:L.findIndex((q,i)=>sl[i]==='D'&&q.k==='d'),pe:L.findIndex((q,i)=>sl[i]==='A'&&q.x<40),pd:L.findIndex((q,i)=>sl[i]==='A'&&q.x>60),m:sl.indexOf('M')},xi=Array(11).fill(null);xi[pos[lug[0]]]=a.id;xi[pos[lug[1]]]=b.id;const s={f:'4-3-3',sl,xi,sty:0,c:S.me},r='pordentro'in E('ideias')(s,E('campo')(s),null);S.y=2012;return r};
const LD={o:'D',k:'d',pe:'D'},LE={o:'D',k:'e',pe:'E'},Z={o:'D',k:'z',pe:'D'},PE={o:'A',k:'p',pe:'E'},PD={o:'A',k:'q',pe:'D'};
out.casos=[['destro LE + canhoto PE',ve(LD,PE,['e','pe']),true],['canhoto LD + destro PD',ve(LE,PD,['d','pd']),true],['canhoto LE + canhoto PE',ve(LE,PE,['e','pe']),false],['destro LE + destro PE',ve(LD,PD,['e','pe']),false],['destro LE + destro PD',ve(LD,PD,['e','pd']),false],['destro no meio + canhoto PE',ve(LD,PE,['m','pe']),false],['canhoto no meio + destro PD',ve(LE,PD,['m','pd']),false],['zagueiro destro LE',ve(Z,PE,['e','pe']),false],['2009',ve(LD,PE,['e','pe'],2009),false],['2010',ve(LD,PE,['e','pe'],2010),true],['lateral sem pé',ve({...LD,pe:''},PE,['e','pe']),false],['ponta sem pé',ve(LD,{...PE,pe:''},['e','pe']),false],['lateral ambidestro',ve({...LD,pe:'A'},PE,['e','pe']),false],['ponta ambidestro',ve(LD,{...PE,pe:'A'},['e','pe']),false]].map(([n,a,b])=>[a===b?'ok':'ERRADO',n]);
return out}"""
# Escalação automática dos 60 clubes em três esquemas: quantas vezes a ideia aparece
Q="""()=>{const E=__e;E('draw=()=>{};save=()=>{}');const S=__t().S;S.p.forEach(p=>p.a+=17);S.y=2012;let n=0,t=0;for(const f of['4-4-2','4-3-3','4-2-3-1'])for(const c of S.t){const xi=E('best')(c.id,f),s={f,sl:E('slots')(f),xi,sty:0,c:c.id};if(xi.length<11)continue;t++;if('pordentro'in E('ideias')(s,E('campo')(s),null))n++}return[n,t]}"""
# Bônus: mede a força do ataque e da defesa com a ideia já aprendida e ainda estranha
B="""()=>{const E=__e;const S=__t().S;const f=(v)=>{S.tt={pordentro:{v,p:[]}};return v};return ['BONUS','IDEIA.pordentro.a','IDEIA.pordentro.d','IDEIA.pordentro.n','[2010,2013,2014,2020,2021].map(y=>IDEIA.pordentro.t(y))','IDEIA.pordentro.oq'].map(x=>E(x))}"""
with sync_playwright() as p:
    g=abre(p);novo(g,'Flamengo')
    for c in g.evaluate(T)['casos']:print(*c)
    print(g.evaluate(B),g.er);g.br.close()
    for n,d in(('publicada',VELHO),('nova',NOVO)):
        g=abre(p,d=d);novo(g,'Flamengo');print('automático',n,g.evaluate(Q),g.er);g.br.close()
