import io,contextlib,sys
with contextlib.redirect_stdout(io.StringIO()):
    from mapa import *
    import cm2
import numpy as np
RUIM=('corona','ill','flu','quarant','rest','cold','covid','fever','virus','angina','infection','bronch','appendi','food','tooth','dental','kidney','malaria','heart','family')
for i in list(IN):IN[i]=[z for z in IN[i] if not any(w in z[1].lower() for w in RUIM)]
yy=lambda s:(lambda y:y+(1900 if y>40 else 2000))(int(s[:2])) if s[:2].isdigit() else (int(s[:4]) if s[:4].isdigit() else 0)
JA=collections.defaultdict(lambda:collections.Counter());TM=collections.defaultdict(set);GC=collections.Counter()
for x in csv.DictReader(open('/home/claude/dl/th/player_performances.csv')):
    JA[x['player_id']][yy(x['season_name'])]+=f(x['nb_on_pitch']);GC[x['player_id']]+=f(x['goals_conceded'])+f(x['clean_sheets'])
    if x['team_id'] in CL:TM[x['player_id']].add(CL[x['team_id']])
PC={q:json.load(open(q))['pais'] for q in glob.glob(RR+'dados/clubes/*.json')}
# --- casa com o Transfermarkt: nome, nascimento e ter passado pelo clube
def tmk(y,c,p):
    b=y-p['idade'];t=nz(p['nome']).split();o=[]
    if not t:return None
    for w in set(t):
        for i in IX.get(w,[]):
            if i not in A or not P[i][1][:4].isdigit():continue
            d=abs(int(P[i][1][:4])-b)
            if d>1:continue
            if A[i]['j']>=20 and (p['linha']=='G')!=(GC[i]>A[i]['j']*.5):continue
            n=set((nz(P[i][0])+' '+P[i][5]).split())
            if not set(t)<=n:continue
            cl=c in TM[i] or c in hist(i)
            if not cl and len(t)<2:continue
            o.append((cl*10-d+min(A[i]['j'],900)/1000,cl,i))
    if not o:return None
    o.sort(reverse=True);m=o[0]
    if not m[1] and len([z for z in o])>1:return None
    return m[2]
# --- casa com o CM 01/02
CMJ={}
for i,v in cm2.CM.items():
    q=cm2.par(v['n'],v['b'],set(v['h']),v['pos']=='GK')
    if q and q[3] in v['h']:CMJ.setdefault((q[1],q[5],q[2]-q[4]['idade']),i)
GR=lambda p:'G' if p['linha']=='G' else {'ZAG':'Z','LE':'L','LD':'L','ALE':'L','ALD':'L','VOL':'V','MC':'C','MO':'O','ME':'O','MD':'O','PE':'P','PD':'P','SA':'P','CA':'A'}.get(p.get('posicao'),{'D':'Z','M':'C','A':'A'}[p['linha']])
L=[];vis=set()
for y,c,p in L0:
    k=(p['nome'],p['linha'],y-p['idade'])
    if k in vis:continue
    vis.add(k);i=tmk(y,c,p);ci=CMJ.get(k);at=cm2.W['ratings'][str(ci)]['attrs'] if ci is not None else None
    if at is not None and sum(1 for v in at if v)<30:at=None
    L.append(dict(k=k,c=c,y=y,p=p,g=GR(p),i=i,a=A.get(i) if i else None,at=at,f=p['forca'],pt=p.get('potencial',0)))
if __name__=='__main__':
    print(len(L),'TM',sum(1 for z in L if z['a'] and z['a']['j']>=50),'CM',sum(1 for z in L if z['at']),'algum',sum(1 for z in L if z['at'] or z['a'] and z['a']['j']>=50),'1995 algum',sum(1 for z in L if z['y']==1995 and(z['at'] or z['a'] and z['a']['j']>=50)),sum(1 for z in L if z['y']==1995))
    print('1995 sem nada',[(z['k'][0],z['c'],z['f']) for z in sorted(L,key=lambda z:-z['f']) if z['y']==1995 and not z['at'] and not(z['a'] and z['a']['j']>=50)][:150])
    print('depois, sem nada',[(z['k'][0],z['c'],z['y'],z['pt']) for z in sorted(L,key=lambda z:-z['pt']) if z['y']>1995 and not z['at'] and not(z['a'] and z['a']['j']>=50)][:60])
    print('lesoes',sum(1 for z in L if z['i'] and IN.get(z['i'])))
