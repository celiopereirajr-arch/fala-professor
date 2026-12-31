# Carrega o 95 (qualquer index) com o estado à vista
from playwright.sync_api import sync_playwright
import glob,sys,json
X="\nwindow.__t=()=>({S,G});window.__e=x=>eval(x);\ndocument.addEventListener('visib"
def le(d):
    h=open(d+'/index.html').read();assert h.count("\ndocument.addEventListener('visib")==1;return h.replace("\ndocument.addEventListener('visib",X),open(d+'/dados.js').read()
import os
NOVO=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../claude');VELHO='/tmp/fp_velha/claude'
def abre(p,d=NOVO,w=390,h=844,scheme='light',cur=None,lingua='pt-BR'):
    b=p.chromium.launch(executable_path=glob.glob('/opt/pw-browsers/chromium-*/chrome-linux*/chrome')[0]);c=b.new_context(viewport={'width':w,'height':h},color_scheme=scheme,locale=lingua);g=c.new_page();cur=cur if cur is not None else [le(d)];g.er=[];g.on('pageerror',lambda e:(g.er.append(e.stack[:500]),print('ERR',e.stack[:500])))
    def rt(r):
        u=r.request.url
        if 'x.test' not in u:return r.abort()
        r.fulfill(body=cur[0][1],content_type='text/javascript; charset=utf-8') if u.endswith('dados.js') else r.fulfill(body=cur[0][0],content_type='text/html; charset=utf-8')
    c.route('**/*',rt);g.set_default_timeout(560000);g.goto('http://x.test/i.html');g.wait_for_timeout(300);g.cur=cur;g.br=b
    return g
def novo(g,time):
    if g.locator('.bv').count():g.locator('.bv .p').last.click()
    if not g.locator('#tm').count():g.locator('[data-a=tl][data-v=novo]').first.click()
    g.select_option('#tm',label=time);g.locator('[data-a=new]').click()
    if g.locator('.ctr').count():g.locator('.ctr button').click() # tira o contrato
# joga n jogos com a melhor escalação, sem mexer durante a partida
JOGA="""async([n,op])=>{const E=__e,A=E('A'),o=[];E('draw=()=>{};save=()=>{}');for(let r=0;r<n;r++){let S=__t().S;if(S.r>=18&&!E('tcMeu()')){A.end();document.querySelectorAll('.bv').forEach(e=>e.remove());S=__t().S;if(S.sack){o.push(['demitido']);A.job(S.sack.l[0].id,1)}else A.stay();S=__t().S}
 S.form=E('variante')('4-4-2');S.xi=E('best')(S.me,S.form);if(op)new Function('E','S',op)(E,S);A.play();for(let q=0;q<900;q++){const G=__t().G;G.sp=1e7;clearTimeout(E('timer'));if(G.fim)break;if(G.vr){G.vr=null;G.run=true;continue}if(G.pen){if(G.dp){if(G.pen.f==='meu'){G.pen.b=E('camp(my()[1])')[0].id;G.pen.f='corre'}E('passo()')}else{G.pen=false;G.run=true}continue}
  if(!G.run){G.av=null;G.run=true}E('tick()')}
 const G=__t().G;if(!G.fim)throw 'preso';const[m,s]=E('my()'),w=m.h===s?m.a:m.h;S=__t().S;o.push([G.tc?1:0,s.g,w.g,Math.round((E('power')(S.me)-E('power')(w.c))*10)/10,m.h===s?1:0,G.ms.map(q=>q.h.g+'-'+q.a.g).join(' ')]);A.done();document.querySelectorAll('.bv').forEach(e=>e.remove());S=__t().S;if(S.sack){o.push(['demitido']);A.job(S.sack.l[0].id,1)}await new Promise(r=>setTimeout(r,0))}return o}"""
