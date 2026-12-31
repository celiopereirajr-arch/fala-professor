# As medalhas do caderno continuam lá depois de salvar e reabrir, e as que se perderam até a 9.7 voltam
from base95 import *
R="()=>{const E=__e;const j=__e('pack()');E('S='+j+';G=null;ctx()');E('tab=\"clube\"');return [__t().S.cn,E('caderno()').match(/<h3>(\\d+ de \\d+ cart)/)[1],Array.isArray(__t().S.cd)]}"
with sync_playwright() as p:
    g=abre(p);g.set_default_timeout(200000);novo(g,'Flamengo');print('sem medalha',g.evaluate(R));g.evaluate("__e(\"abreCartao\")('trocado',3)");print('com uma',g.evaluate(R),g.er);g.br.close()
    g=abre(p,d=VELHO);g.set_default_timeout(200000);novo(g,'Flamengo');g.evaluate(JOGA,[3,'']);j=g.evaluate("(()=>{__e('S.tt={...S.tt,pordentro:{v:1,p:[]}}');__e('abreCartao')('pordentro',3);return __e('pack()')})()");g.br.close()
    g=abre(p);g.set_default_timeout(200000);novo(g,'Lyon');g.evaluate("j=>{__e('S='+j);__e('G=null;ctx();draw()')}",j);print('carreira antiga',g.evaluate(R));r=g.evaluate(JOGA,[22,'']);print(len(r),g.evaluate("[__t().S.y,__t().S.cn.pordentro]"),g.er);g.br.close()
