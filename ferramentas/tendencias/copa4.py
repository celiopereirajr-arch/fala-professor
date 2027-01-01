import io,contextlib
with contextlib.redirect_stdout(io.StringIO()):
    from copa2 import *
    import cm3
CM=pickle.load(open('cm.pkl','rb'))
def entra(i,m=8):
    b=int(P[i][1][:4]);e=[]
    for c,v in hist(i).items():
        if G(i,c)<m:continue
        s=0;a=None
        for w in sorted(F[i]):
            if CL.get(w[1])==c:
                s+=w[3]
                if s>=3:a=w[0];break
        if a is None:continue
        if v[0]<9000 and 0<=a-v[0]<=1 and v[0]-b>=17:a=v[0]
        e.append((a,c,G(i,c)))
    return sorted(e)
IX=collections.defaultdict(list)
for i in F:
    if i in P and P[i][1][:4].isdigit():
        for w in set((nz(P[i][0])+' '+P[i][5]).split()):IX[w].append(i)
AU=[]
for b,l in J.items():
    for q in l:
        if q[2]<2003 or q[4].get('fora'):continue
        t=q[0].split();c=[i for i in IX.get(t[-1],[]) if abs(int(P[i][1][:4])-b)<=1 and set(t)<=set((nz(P[i][0])+' '+P[i][5]).split()) and q[3] in hist(i) and (FT[i][1]=='Goalkeeper')==(q[5]=='G')]
        if len(c)>1:c=[i for i in c if G(i,q[3])==max(G(j,q[3]) for j in c)][:1]
        if not c:continue
        e=entra(c[0])
        if e and e[0][1]!=q[3] and e[0][0]<=q[2]-(0 if e[0][0]<q[2] else 1) and e[0][0]>=1996:AU.append((q[1],q[2],q[3],b,e[:3],G(c[0],q[3])))
if __name__=='__main__':
    print('AUTO',len(AU),AU)
A=pickle.load(open('copaA.pkl','rb'))
for n,b,p,po,k,y in [('Gerardo Torrado',1979,'Mexico','MF','Sevilla',2002),('Jonathan Spector',1986,'United States','DF','West Ham',2010),('Nelson Valdez',1983,'Paraguay','FW','Borussia Dortmund',2006),('Jean-Jacques Gosso',1983,'Ivory Coast','MF','Monaco',2010),('Jorge Sánchez',1997,'Mexico','DF','Ajax',2022)]:A[(nz(n),b)]=[(y,p,n,po,k)]
S=[]
for (n,b),l in A.items():
    t=n.split();y,pa,nome,po,k=l[0]
    v=[v for v in CM.values() if abs(v['b']-b)<=1 and v['n'].split()[-1]==t[-1] and v['n'][0]==t[0][0]]
    i=[i for i in IX.get(t[-1],[]) if abs(int(P[i][1][:4])-b)<=1 and (nz(P[i][0])==n or t[0] in (nz(P[i][0])+' '+P[i][5]).split())]
    i=max(i,key=G) if i else None
    ff=[r for r in fifa(nome,b)][:1]
    S.append(dict(n=nome,b=b,pais=pa,po=po,copa=[(z[0],z[4]) for z in l],cm=v and (v[0]['pos'],v[0]['pe'],cm3.ent(v[0]),v[0]['caps']),tm=i and (FT[i][1].split(' - ')[-1],FT[i][0],entra(i,1),NAC[i]),ff=ff and str(ff[0])[:90]))
if __name__=='__main__':
    for s in S:print(s['n'],s['b'],s['pais'],s['po'],s['copa'],'CM',s['cm'],'TM',s['tm'],'F',s['ff'] if not s['cm'] and not s['tm'] else '',sep='|')
