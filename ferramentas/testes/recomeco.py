# Recomeçar carreira: caderno, medalhas e nível vão junto; a carreira antiga continua salva e aparece em História
from base95 import *
R="(()=>{const S=__t().S;return[S.y,S.name,Object.keys(S.cn),__e('nvl')(),(S.arq||[]).map(a=>[a.f,a.h.length]),S.hist.length,Object.keys(S.tt||{}).length]})()"
with sync_playwright() as p:
    for W in(390,320):
        g=abre(p,w=W);g.set_default_timeout(280000);novo(g,'Flamengo');g.evaluate("()=>{window._s=__e('save');window._d=__e('draw')}");g.evaluate(JOGA,[45,'']);g.evaluate("()=>{__e('save=window._s;draw=window._d')}")
        g.evaluate("()=>{for(const k of['mezzala','posse','zona'])__e('abreCartao')(k,3);__t().S.pr=[]}")
        a=g.evaluate(R);print('antes',a)
        g.evaluate("()=>{document.querySelectorAll('.bv').forEach(e=>e.remove());__e('CS.length');__e('A').rc()}");g.wait_for_timeout(200)
        print(g.locator('.cph').inner_text(),'|',g.locator('#nm').input_value(),'|',g.evaluate("document.documentElement.scrollWidth"));g.screenshot(path=f'/tmp/rc_{W}.png')
        g.select_option('#tm',label='Ajax');g.locator('[data-a=new]').click();g.wait_for_timeout(200);b=g.evaluate(R);print('depois',b,'ok' if b[2]==a[2] and b[3]==a[3] and b[0]==1995 else 'ERRADO')
        print('carreiras',g.evaluate("__e('CS').map(c=>c.t)"))
        g.evaluate("()=>{document.querySelectorAll('.bv').forEach(e=>e.remove());__e(\"tab='clube';clV='h';hsV='f';draw0()\")}");g.locator('.arq summary').first.click();g.locator('.arq').first.scroll_into_view_if_needed();g.screenshot(path=f'/tmp/arq_{W}.png');print(g.locator('.arq').first.inner_text()[:300].replace('\n',' / '),g.evaluate("document.documentElement.scrollWidth"))
        g.evaluate("()=>{__e('A').rc();__e('A').tl('capa');__e('A').tl('novo')}");print('desistiu:',g.locator('.cph').inner_text(),g.er);g.br.close()
