# Equilíbrio das tendências: o mesmo time contra a sua cópia, mudando só a tendência. O saldo de gols por jogo tem que ficar perto de zero
from base95 import *
T="""async([tipo,nivel,rod])=>{const E=__e,S=__t().S,c=S.t.find(t=>t.n==='Arsenal').id,o=S.t.find(t=>t.n==='Santos').id;E('save=()=>{};draw=()=>{}');
const l=S.p.filter(p=>p.c===c);S.p=S.p.filter(p=>p.c!==o);l.forEach((p,i)=>{p.k=E('cod')(p);p.pe=E('pe')(p);p.n='Zz'+i;S.p.push({...p,id:900000+i,c:o,n:'Yy'+i})});
const z=[0,0,0,0];z[tipo]=nivel;l.forEach((p,i)=>E('TDM').set('Zz'+i+' '+p.o,z));
const ps=S.p.filter(p=>p.c===c||p.c===o);let sg=0,n=0,q=[0,0],su=[0,0],go=0;
for(let r=0;r<rod;r++){ps.forEach(p=>{p.e=100;delete p.nx;p.ca=0;p.x=0});const ms=[];for(let i=0;i<1;i++){const a=E('side0')(c),b=E('side0')(o);b.f=a.f;b.sl=[...a.sl];b.xi=a.xi.map(id=>id==null?null:900000+l.findIndex(p=>p.id===id));a.sty=b.sty=0;ms.push({d:0,n:1,h:r%2?a:b,a:r%2?b:a,l:''})}
 E('(x)=>{G=x}')({m:0,run:true,ms,ev:[]});ms.forEach(E('rt'));const G=__t().G;while(G.m<90){G.m++;E('minuto')()}
 ms.forEach(m=>{const[a,b]=r%2?[m.h,m.a]:[m.a,m.h];sg+=a.g-b.g;go+=a.g+b.g;n++;q[0]+=(a.rd||[]).length;q[1]+=(b.rd||[]).length;su[0]+=Object.values(a.am||{}).reduce((x,y)=>x+y,0);su[1]+=Object.values(b.am||{}).reduce((x,y)=>x+y,0)});if(r%200===0)await new Promise(r=>setTimeout(r,0))}
return{saldo:+(sg/n).toFixed(3),erro:+(1.7/Math.sqrt(n)).toFixed(3),gols:+(go/n).toFixed(2),vermelhos:q.map(x=>+(x/n).toFixed(3)),amarelos:su.map(x=>+(x/n).toFixed(2))}}"""
if __name__=='__main__':
    n=int(sys.argv[1]) if len(sys.argv)>1 else 6000
    with sync_playwright() as p:
        for t,v,nm in[(0,0,'sem tendência'),(0,2,'dez sarrafeiros'),(0,-2,'dez cordeirinhos'),(1,2,'dez artilheiros'),(1,-2,'dez que quase não marcam'),(3,2,'dez batedores')]:
            g=abre(p);novo(g,'Flamengo');print(nm,g.evaluate(T,[t,v,n]),g.er);g.br.close()
