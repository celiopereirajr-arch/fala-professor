from base95 import *
with sync_playwright() as p:
    g=abre(p);g.set_default_timeout(90000);novo(g,'Fiorentina');r=g.evaluate(JOGA,[30,'']);print(len(r),g.evaluate("[__t().S.y,__t().S.p.length]"),g.er);g.br.close()
