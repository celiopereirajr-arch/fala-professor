# Convites em má fase: treinador comum não recebe; treinador de nome recebe às vezes. Confere também a meta depois de subir
from base95 import *
T="""(N)=>{const E=__e;E('draw=()=>{};save=()=>{}');const base=JSON.stringify(__t().S),out={};
const roda=(nome,mau)=>{let conv=0,temp=0,cima=0,dem=0;for(let k=0;k<N;k++){E('S='+base+';G=null;ctx()');const S=__t().S,me=S.t[S.me];S.y=2003;S.rep=nome?82:40;S.hist=[2002,2001,2000,1999,1998,1997].map(y=>({y,t:me.n,d:nome?1:3,pos:nome?1+(y%3):5,tc:''}));S.off=[];S.fh=Array(10).fill(0);S.cash=5e6;temp++;let teve=0;
 for(let r=5;r<18;r++){S.r=r;S.t.filter(t=>t.d0===me.d0).forEach((t,i)=>{t.pt=t.id===S.me?(mau?2:40):10+(t.id*7)%20});S.t.filter(t=>t.d0!==me.d0).forEach(t=>{t.pt=(t.id*13)%30});S.conf=mau?20:70;const n=S.off.length;E('boardroom')(mau?-1:1,true,E('S.t.find(t=>t.d0===me().d0&&t.id!==S.me).id'),mau?10:1);if(S.sack){dem++;S.sack.l.forEach(o=>{if(E('power')(o.id)>E('power')(S.me))cima++});break}if(S.off.length>n)teve=1;S.off=[]}
 conv+=teve}return{temporadas:temp,comConvite:conv,demissoes:dem,maiorDepoisDaDemissao:cima}};
out.comumMal=roda(0,1);out.nomeMal=roda(1,1);out.comumBem=roda(0,0);out.nomeBem=roda(1,0);
E('S='+base+';G=null;ctx()');const S=__t().S,me=S.t[S.me];S.board.a=0;const g0=E('goal()');S.hist=[{y:S.y-1,t:me.n,d:me.d0+2,pos:1}];out.meta=[g0,E('goal()')];S.y++;out.metaAnoSeguinte=E('goal()');
out.valor1a=S.t.filter(t=>t.d0===0).map(t=>Math.round(E('fameFor')(t.id)));return out}"""
with sync_playwright() as p:
    for tm in('Lyon','Flamengo'):
        g=abre(p);novo(g,tm);print(tm,json.dumps(g.evaluate(T,int(sys.argv[1]) if len(sys.argv)>1 else 20)),g.er);g.br.close()
