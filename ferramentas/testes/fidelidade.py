# Revelações no ano certo: elencos ao longo dos anos e carreiras começadas antes da mudança (compara com /tmp/fp_velha)
from base95 import *
ANDA="""ate=>{const E=__e;E('draw=()=>{};save=()=>{}');const S=__t().S,r=[];while(S.y<ate){S.y++;E('years()');const q=S.t.map(t=>E('squad')(t.id)),f=q.map(l=>l.map(p=>p.s).sort((a,b)=>b-a).slice(0,14).reduce((a,b)=>a+b,0)/14);r.push([S.y,S.p.length,'menor',Math.min(...q.map(l=>l.length)),'meu',q[S.me].length,'força',Math.round(f.reduce((a,b)=>a+b)/6)/10,'sem goleiro',q.filter(l=>!l.some(p=>p.o==='G')).length])}return r}"""
VE="""()=>{const S=__t().S,f=n=>S.p.filter(p=>p.n===n).map(p=>S.t[p.c]?.n+' '+p.a+' '+p.s),k={};S.p.forEach(p=>{const q=p.n+p.o+(S.y-p.a);k[q]=(k[q]||0)+1});return [S.y,S.p.length,'repetidos',Object.keys(k).filter(q=>k[q]>1),...['Čech','Xabi Alonso','Pauleta','Fernandão','Lúcio','Németh','Diego'].map(n=>[n,...f(n)])]}"""
with sync_playwright() as p:
    for d in((VELHO,NOVO) if os.path.exists(VELHO) else (NOVO,)):
        g=abre(p,d=d);novo(g,'São Paulo');print('antes' if d==VELHO else 'agora');[print(*x) for x in g.evaluate(ANDA,2030)];print(g.er);g.br.close()
    if os.path.exists(VELHO):
        for ano in(1998,2001,2003):
            g=abre(p,d=VELHO);novo(g,'São Paulo');g.evaluate(ANDA,ano);print(g.evaluate(VE));j=g.evaluate("JSON.stringify(__t().S)");g.br.close()
            g=abre(p);novo(g,'Lyon');g.evaluate("j=>{__e('S='+j);__e('G=null;ctx();draw()')}",j);print('  atualizada',g.evaluate(VE));g.evaluate(ANDA,2005);print('  em 2005',g.evaluate(VE),g.er);g.br.close()
