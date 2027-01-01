import io,contextlib,csv,collections,json,glob
with contextlib.redirect_stdout(io.StringIO()):
    from copa4 import *
A=collections.defaultdict(collections.Counter);F={}
f=lambda v:float(v or 0)
for x in csv.DictReader(open('/home/claude/dl/th/player_performances.csv')):
    i=x['player_id'];a=A[i];a['j']+=f(x['nb_on_pitch']);a['g']+=f(x['goals']);a['a']+=f(x['assists']);a['r']+=f(x['direct_red_cards']);a['r2']+=f(x['second_yellow_cards']);a['p']+=f(x['penalty_goals']);a['ca']+=f(x['yellow_cards'])
    y=x['season_name'][:2]
    if y.isdigit():
        y=int(y);y+=1900 if y>40 else 2000;F[i]=min(F.get(i,9999),y)
RR='/home/claude/fala-professor/'
L0=[(1995,c['nome'],p) for q in glob.glob(RR+'dados/clubes/*.json') for c in json.load(open(q))['clubes'] for p in c.get('jogadores',[])]
for y in range(1996,2027):L0+=[(y,p['clube'],p) for p in json.load(open(RR+f'dados/revelacoes/{y}.json'))['jogadores']]
n=0;t=0;cov=collections.Counter();R={}
for y,c,p in L0:
    b=y-p['idade'];t_=nz(p['nome']).split()
    ids=[i for i in IX.get(t_[-1],[]) if P[i][1][:4].isdigit() and abs(int(P[i][1][:4])-b)<=1 and set(t_)<=set((nz(P[i][0])+' '+P[i][5]).split())]
    if not ids:cov[(y>1995,'sem')]+=1;continue
    i=max(ids,key=lambda i:A[i]['j'] if i in A else 0);a=A.get(i)
    k='0' if not a or a['j']<1 else '<50' if a['j']<50 else 'ok';cov[(y>1995,k)]+=1
    if a:R[p['nome']]=(a,F.get(i))
    if a and a['j']>=150:cov['cedo' if F.get(i,0)>b+22 else 'completo']+=1
print(len(L0),cov)
for n in ['Gamarra','Rogério Ceni','Neymar','Zé Elias','Edmundo','Sergio Ramos','Chilavert','Felipe Melo','Ronaldo','Redondo','Montero','Júnior Baiano','Romário','Alan Shearer','Vinnie Jones','Roy Keane','Batistuta','Evair']:
    if n in R:
        a,y=R[n];print(n,y,{k:int(v) for k,v in a.items()},'verm/100j %.1f'%(100*(a['r']+a['r2'])/max(1,a['j'])))
    else:print(n,'sem')
