from base95 import *
INV="""const c=S.ct,l=c.filter(x=>x!=null);if(S.sack)throw'sack?';if(c[S.me]!==null)throw'me sentado';if(l.length!==59)throw'cadeiras '+l.length;if(S.cf==null)throw'sem ninguem de fora';if(new Set([...l,S.cf]).size!==60)throw'repetido';if(S.cd.some(o=>!(o.v>=3&&o.v<=99)))throw'valor';
window.W??={cx:0,ac:0,re:0,ex:0};const cc=c.join();if(window.cc0&&cc0!==cc)W.cx++;window.cc0=cc;
if(S.off.length){const o=S.off[0];if(Math.random()<.35){const x=S.ct[o.id],m=S.me,f=S.cf;E('A').jobok(o.id,o.b);if(S.cf!==x||S.ct[m]!==f)throw'troca';W.ac++;E('S.xi=best(S.me,S.form)')}else if(Math.random()<.5){const x=S.ct[o.id],f=S.cf;E('A').no(o.id);if(S.cf!==x||S.ct[o.id]!==f)throw'recusa';W.re++}}"""
with sync_playwright() as p:
    import time
    for t in ('Palmeiras','Vasco'):
        g=abre(p);novo(g,t);t0=time.time()
        r=g.evaluate(JOGA,[110,INV]);print(t,time.time()-t0,len(r),sum(x[0]=='demitido' for x in r),g.evaluate("JSON.stringify(W)"))
        print(g.evaluate("()=>{const S=__t().S,E=__e;const l=[...S.cd,E('meuTr()')].sort((a,b)=>E('ptsT')(b)-E('ptsT')(a)).slice(0,6);return [S.y,S.eu,S.rep,l.map(o=>o.n+' '+E('ptsT')(o)+' '+E('titT')(o)+' '+E('valT')(o.v)),S.log.slice(0,9),S.cd.reduce((a,o)=>a+E('titT')(o),0)+E('titT(meuTr())'),(S.y-1995)*7]}"))
        g.evaluate("localStorage.setItem('zz',JSON.stringify(__t().S))");open(f'/tmp/roda_{t}.json','w').write(g.evaluate("localStorage.getItem('zz')"));print(g.er);g.br.close()
