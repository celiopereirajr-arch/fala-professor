from cm1 import *
from difflib import SequenceMatcher as SM
CC=dict(zip(C2,[None]*60));NM={'Atlético-MG':797,'Vasco':9842,'Boca Juniors':1348,'River Plate':7700,'Manchester United':5670,'Atlético de Madrid':795,'PSG':6920}
NA={'Palmeiras':27}
for c in C2:
    if c in NM:CC[c]=NM[c];continue
    al={nz(c)}|{x.replace('fc ','').replace(' fc','').strip() for x in C2[c]}
    l=[k for k,v in CN.items() if nz(v) in al]
    CC[c]=l[0] if l else next(k for k,v in CN.items() if nz(v) in({'Bayern':('bayern munchen','fc bayern','bayern'),'Borussia Dortmund':('dortmund','bor dortmund','borussia dortmund')}[c]))
VC={v:k for k,v in CC.items()}
J=collections.defaultdict(list)
for f in glob.glob(R+'dados/clubes/*.json'):
    for c in json.load(open(f))['clubes']:
        for p in c['jogadores']:J[1995-p['idade']].append((nz(p['nome']),p['nome'],1995,c['nome'],p,p['linha']))
for y in range(1996,2027):
    for p in json.load(open(R+f'dados/revelacoes/{y}.json'))['jogadores']:J[y-p['idade']].append((nz(p['nome']),p['nome'],y,p['clube'],p,p['linha']))
def par(n,b,cl,g):
    t=n.split()
    o=[]
    for d in(0,1,-1,2,-2,3,-3):
        for q in J[b+d]:
            if (q[5]=='G')!=g:continue
            u=q[0].split();s=0
            if not u:continue
            if u==t:s=5
            elif set(u)<=set(t) and (len(u)>1 or u[0] in(t[-1],t[0])):s=4 if len(u)>1 else 3
            elif set(t)<=set(u):s=3
            elif len(u)>1 and len(t)>1 and u[0][0]==t[0][0] and SM(None,u[-1],t[-1]).ratio()>.8:s=2.5
            elif SM(None,q[0].replace(' ',''),n.replace(' ','')).ratio()>.85:s=2.5
            elif max(SM(None,u[-1],w).ratio() for w in t)>.88 and len(u)==1:s=2.2
            if not s:continue
            s+=(q[3] in cl)*1.5-abs(d)*.6
            if abs(d)>1 and not(q[3] in cl) and s<3.5:continue
            o.append((s,q))
    return max(o,key=lambda z:z[0])[1] if o and max(o,key=lambda z:z[0])[0]>=1.9 else None
CM={}
for i,p in PL.items():
    r=CA['players'].get(str(i),[]);h=collections.defaultdict(lambda:collections.Counter())
    for k in range(0,len(r),6):
        y,c,a,go,s,l=r[k:k+6]
        if c in VC:h[VC[c]][y]+=a
    if p[5] in VC:h[VC[p[5]]][2001]+=0
    if not h or not p[3][:4].isdigit():continue
    n=nz(' '.join(x for x in p[1:3] if x))
    if not n:continue
    CM[i]=dict(n=n,nome=' '.join(x for x in p[1:3] if x),b=int(p[3][:4]),nac=NATC[p[4]] if p[4]<len(NATC) else '',pos=p[6],pe=p[7],caps=p[11],ca=W['ratings'][str(i)]['ca'],pa=W['ratings'][str(i)]['pa'],h={c:dict(v) for c,v in h.items()},now=VC.get(p[5]),clube=CN.get(p[5]))
if __name__=='__main__':
    print(CC);print(len(CM))
    for w in('zidane','alex','rivaldo','ballack','gattuso'):print([(v['nome'],v['b'],v['h'],v['pos'],v['pe'],v['caps'],v['ca']) for v in CM.values() if v['n'].split()[-1]==w][:3])
    for i,v in CM.items():
        v['j']=(lambda q:q and q[1:4]+(q[4].get('fora'),q[4]['idade']))(par(v['n'],v['b'],set(v['h']),v['pos']=='GK'))
    pickle.dump(CM,open('cm.pkl','wb'))
    print('casados',sum(v['j'] is not None for v in CM.values()))
    X=[]
    for i,v in CM.items():
        if v['j']:continue
        e=[]
        for c,h in v['h'].items():
            hh={y:a for y,a in h.items()};t=sum(hh.values())
            if t>=8 or c==v['now']:e.append((min([y for y,a in hh.items() if a>=3] or [min(hh)]),c,t))
        if not e:continue
        e.sort();X.append((v['ca'],v['caps'],v['nome'],v['b'],v['pos'],v['pe'],v['nac'],e))
    X.sort(key=lambda z:-z[0]);print(len(X),[(k,sum(x[0]>=k for x in X)) for k in(170,160,150,145,140,135,130,120)]);print([x for x in X if x[0]>=147][:260])
