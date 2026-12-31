from base95 import *
with sync_playwright() as p:
    for d,N in((VELHO,3),):
        g=abre(p,d=d);g.set_default_timeout(90000);novo(g,'Internacional');g.evaluate(JOGA,[N,'']);j=g.evaluate("JSON.stringify(__t().S)");g.br.close()
        g=abre(p);g.set_default_timeout(90000);novo(g,'Lyon')
        print(g.evaluate("""j=>{const a=JSON.parse(j);__e('S='+j);__e('G=null;ctx();draw()');const S=__t().S,E=__e,me=E('squad')(S.me),pa=E('(p)=>ps(p)'),fl=E('(p)=>pais(p)');const k={};S.p.forEach(p=>{const q=p.n+p.c;k[q]=(k[q]||0)+1});const z=S.t.map(t=>E('squad')(t.id).length);return [S.y,a.p.length,S.p.length,'dup',Object.entries(k).filter(x=>x[1]>1),'min',Math.min(...z),a.p.filter(p=>p.c===a.me).length,me.length,'sem bandeira',S.p.filter(p=>!fl(p)).length,'sem pos',me.filter(p=>p.o!=='G'&&pa(p)===p.o).map(p=>p.n),S.xi.every(i=>S.p.some(p=>p.id===i)),S.cash===a.cash]}""",j))
        r=g.evaluate(JOGA,[30,'']);print(len(r),g.evaluate("__t().S.y"),g.er);g.br.close()
    for tm in('Werder Bremen',):
        g=abre(p);novo(g,tm);print(tm,g.evaluate("[__t().S.p.length,__e('squad')(__t().S.me).length]"));r=g.evaluate(JOGA,[25,'']);print(len(r),g.evaluate("[__t().S.y,(__t().S.hist||[]).map(h=>h.pos+'/'+h.d),__e('squad')(__t().S.me).length]"),g.er);g.br.close()
