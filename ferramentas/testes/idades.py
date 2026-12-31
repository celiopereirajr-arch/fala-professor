# Idades corrigidas numa carreira em andamento, sem ninguém repetido quando o ano de entrada certo chega
from base95 import *
T="""()=>{const E=__e;E('draw=()=>{};save=()=>{}');const S=__t().S,mk=E('mk1');const r=[];S.y=2002;const c=S.t.find(t=>t.n==='Lyon').id;S.p.push(mk('Clément','M',74,22,78,c),mk('Varga','D',76,26,77,S.t.find(t=>t.n==='Celtic').id));delete S.nasc;E('ctx()');const f=n=>S.p.filter(p=>p.n===n).map(p=>[p.a,S.y-p.a]);r.push(S.y,f('Clément'),f('Varga'));S.y=2003;E('years()');r.push(S.y,f('Clément'),f('Varga'),f('Lembi'),f('Méndez'));E('ctx()');r.push(f('Clément'));return r}"""
with sync_playwright() as p:
    g=abre(p);novo(g,'Flamengo');print(g.evaluate(T),g.er);g.br.close()
