# Goleiro machucado ou expulso: quantas vezes acontece e se o jogo segue em cada situação
from base95 import *
CONTA="""(rod)=>{const E=__e,S=__t().S;E('save=()=>{};draw=()=>{}');S.me=-1;const r={jogos:0,lesG:0,lesL:0,vG:0,vL:0,penG:0,vazio:0,gols:0};S.y=rod[1];
for(let q=0;q<rod[0];q++){S.p.forEach(p=>{p.e=100;delete p.nx;delete p.w;delete p.sc;p.ca=0;p.x=0});const ms=[];for(let i=0;i<60;i+=2)ms.push({d:0,n:1,h:E('side0')(i),a:E('side0')(i+1),l:''});E('(x)=>{G=x}')({m:0,run:true,ms,ev:[]});ms.forEach(E('rt'));const G=__t().G;while(G.m<90){G.m++;E('minuto')()}
 ms.forEach(m=>{r.jogos++;r.gols+=m.h.g+m.a.g;(m.lx||[]).forEach(id=>E('get')(id).o==='G'?r.lesG++:r.lesL++);(m.rx||[]).forEach(x=>{const g=E('get')(x[2]).o==='G';if(E('get')(x[2]).mt[1]==='v')g?r.vG++:r.vL++;if(g&&(m.pk||[]).length)r.penG++});[m.h,m.a].forEach(s=>{if(s.xi[0]==null)r.vazio++})})}
return Object.fromEntries(Object.entries(r).map(([k,v])=>[k,k==='jogos'?v:+(v/r.jogos).toFixed(4)]))}"""
# tipo: lesão, vermelho, pênalti com vermelho; lado: o seu ou o outro; com ou sem trocas
CASO="""([tipo,meu,sub])=>{const E=__e,S=__t().S;document.querySelectorAll('.bv').forEach(e=>e.remove());E('play')();clearTimeout(E('timer'));const G=__t().G,[m,s0]=E('my()'),o0=m.h===s0?m.a:m.h,s=meu?s0:o0,o=meu?o0:s0;G.m=30;G.run=true;G.sp=50;s.sub=sub;const p=E('get')(s.xi[0]),n0=E('camp')(s).length;
if(tipo==='lesao')E('lesiona')(m,s,0,p,true,S.t[s.c].n,m.h===s?'a':'h');else{if(tipo==='penalti')G.pf=m.h===o?'h':'a';E('expulsa')(m,s,0,p,true,S.t[s.c].n,'Vermelho direto',o.c,'v',tipo==='penalti'?1:0)}
E('draw0')();const av=G.av&&G.av.tx+' | '+G.av.sb;let pen=0,t=0;
while(G.m<60&&t++<3000){if(G.vr)E('passoVar')();else if(G.pen){pen=1;if(G.pen.f==='meu'){G.pen.b=E('camp')(s0)[1].id;G.pen.f='corre'}E('passo')()}else if(G.av?.esc!=null)E('A').tira();else if(!G.run)E('A').pause();else E('tick')();clearTimeout(E('timer'))}
return[tipo,meu?'meu':'outro',sub+' trocas',av,'pênalti '+pen,'min '+G.m,n0+'>'+E('camp')(s).length,'no gol: '+(s.xi[0]==null?'NINGUÉM':E('get')(s.xi[0]).n+' '+E('get')(s.xi[0]).o),G.ev.filter(x=>x.startsWith("30'")||x.startsWith("31'")).join(' / ')]}"""
if __name__=='__main__':
    with sync_playwright() as p:
        for y in(2000,2020):
            g=abre(p);novo(g,'Flamengo');print(y,g.evaluate(CONTA,[int(sys.argv[1]) if len(sys.argv)>1 else 150,y]),g.er);g.br.close()
        for t in('lesao','vermelho','penalti'):
            for meu in(1,0):
                for sub in(2,0):
                    g=abre(p);novo(g,'Flamengo');print(g.evaluate(CASO,[t,meu,sub]),g.er);g.br.close()
