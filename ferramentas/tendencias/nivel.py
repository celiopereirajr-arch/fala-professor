import io,contextlib,sys
with contextlib.redirect_stdout(io.StringIO()):
    from perfil import *
ANO=2026
ids={z['i'] for z in L if z['i']}
# ---- CM 97/98: nome completo e clube de 1997
def n98(x):return nz((x['firstName']+' '+x['secondName']).strip())
C98=collections.defaultdict(list)
for x in json.load(open('/home/claude/dl90/baskeyx_cm9798/src/players.json')):
    if x['ability'] and x['attributes']['aggression']:
        for w in set(n98(x).split()):C98[w].append(x)
AL={c:{nz(c)}|{x.replace('fc ','').replace(' fc','').strip() for x in cm2.C2[c]} for c in cm2.C2}
CARR=collections.defaultdict(set)
for z in L:CARR[z['k'][0]].add(z['c'])
def c98(z):
    t=nz(z['k'][0]).split();o=[]
    for x in C98.get(t[-1],[]):
        n=n98(x).split()
        if not set(t)<=set(n) or (x['positions']['goalkeeper']>0)!=(z['g']=='G'):continue
        cl=nz(x['currentClub']);m=cl in AL.get(z['c'],())
        o.append((m,len(t)>1,x))
    cm=[q for q in o if q[0]]
    if len(cm)==1:return cm[0][2]
    if len(o)==1 and o[0][1] and z['y']<=1999:return o[0][2]
# ---- FIFA
FF=collections.defaultdict(list)
for fn in [f'f{y:02d}' for y in range(7,15)]+['f21','fc26']:
    yr=int(fn[1:]) if fn[0]=='f' and fn[1:].isdigit() else 26
    for x in csv.DictReader(open(f'/home/claude/dl/{fn}.csv')):
        try:
            if fn=='f21':q=(x['Name'],int(x['Age']),x['Club'],x['Aggression'],x['Penalties'],x['Finishing'],int(x['OVA']),x['BP']);ba=2020
            else:q=(x['short_name'],int(x['age']),x['club_name'],x['mentality_aggression'],x['mentality_penalties'],x['attacking_finishing'],0,x['player_positions']);ba=1999+yr
            q=(nz(q[0]),ba-q[1],nz(q[2] or ''),float(q[3] or 0),float(q[4] or 0),float(q[5] or 0),'GK' in q[7],nz(x.get('long_name') or ''))
        except Exception as e:continue
        for w in set((q[0]+' '+q[7]).split()):FF[w].append(q)
def fifa(z):
    t=nz(z['k'][0]).split();r=[]
    for q in FF.get(t[-1],[]):
        if abs(q[1]-z['k'][2])>1 or q[6]!=(z['g']=='G'):continue
        u=q[0].split();lo=set(q[7].split())|set(u)
        if set(t)<=lo and len(t)>1 or len(t)>1 and len(u)>1 and u[0]==t[0][0] and u[-1]==t[-1] or len(t)==1 and t[0] in u and (q[2] in AL.get(z['c'],()) or q[0]==t[0] or any(q[2] in AL.get(c,()) for c in TMC(z))):r.append(q)
    if not r or len({(q[0],q[1]//2) for q in r})>4:return None
    return r
TMC=lambda z:(TM[z['i']]|set(hist(z['i']))) if z['i'] else ()
for z in L:z['f98']=c98(z);z['ff']=fifa(z)
print('CM98',sum(1 for z in L if z['f98']),'FIFA',sum(1 for z in L if z['ff']))
M=lambda z:z['a'] and z['a']['j']>=60
def med(v):return float(np.mean(v)) if len(v) else 0
def pct(vals):
    s=np.sort(np.array(vals));return lambda v:(np.searchsorted(s,v,'left')+np.searchsorted(s,v,'right'))/2/len(s)
def lv(p,a=(.05,.22,.80,.95)):return -2 if p<a[0] else -1 if p<a[1] else 0 if p<a[2] else 1 if p<a[3] else 2
GRS='GZLVCOPA'
# ---- 1. cartões: vermelhos por jogo, com os amarelos ajudando a estimar quem tem poucos jogos
Rg={};
for g in GRS:
    q=[z for z in L if z['g']==g and M(z)];X=np.array([z['a']['ca']/z['a']['j'] for z in q]);Y=np.array([(z['a']['r']+z['a']['r2'])/z['a']['j'] for z in q]);w=np.array([z['a']['j'] for z in q])
    b=np.polyfit(X,Y,1,w=np.sqrt(w));Rg[g]=b
K=160
for z in L:
    if M(z):
        a=z['a'];pr=max(.001,np.polyval(Rg[z['g']],a['ca']/a['j']));z['vr']=(a['r']+a['r2']+K*pr)/(a['j']+K)
pv=pct([z['vr'] for z in L if 'vr' in z and z['g']!='G'])
def notas(z):
    o=[]
    if z['at']:
        at=z['at']
        if at[39] and at[14]:o.append(('c',at[39]*.65+at[14]*.35))
    if z['f98']:o.append(('9',z['f98']['attributes']['aggression']))
    return o
pc=pct([x[1] for z in L if z['g']!='G' for x in notas(z) if x[0]=='c']);p9=pct([x[1] for z in L if z['g']!='G' for x in notas(z) if x[0]=='9'])
for z in L:
    z['c_']=0
    if z['g']=='G':continue
    if 'vr' in z:z['c_']=lv(pv(z['vr']));z['cs']='T'
    else:
        o=notas(z)
        if o:z['c_']=lv(np.mean([(pc if k=='c' else p9)(v) for k,v in o]),(.04,.15,.86,.965));z['cs']='N'
        elif z['ff']:z['ag']=np.mean([q[3] for q in z['ff'] if q[3]] or [0])
pf=pct([z['ag'] for z in L if z.get('ag')])
for z in L:
    if z.get('ag'):z['c_']=lv(pf(z['ag']),(.02,.10,.90,.98));z['cs']='F'
# ---- 2. gols e assistências, comparados com a própria posição
for g in GRS:
    q=[z for z in L if z['g']==g];T=[z for z in q if M(z)];mu=med([(z['a']['g']+z['a']['a'])/z['a']['j'] for z in T]);
    for z in T:z['gr']=(z['a']['g']+z['a']['a']+60*mu)/(z['a']['j']+60)
    pg=pct([z['gr'] for z in T])
    fi=lambda z:[x for x in([z['at'][2]*.7+z['at'][6]*.3] if z['at'] and z['at'][2] else [])];f9=lambda z:z['f98'] and z['f98']['attributes']['shooting'] or 0
    pi=pct([fi(z)[0] for z in q if fi(z)] or [0]);pn=pct([f9(z) for z in q if f9(z)] or [0])
    for z in q:
        z['g_']=0
        if 'gr' in z:z['g_']=lv(pg(z['gr']));z['gs']='T'
        else:
            o=([pi(fi(z)[0])] if fi(z) else [])+([pn(f9(z))] if f9(z) else [])
            if o and g!='G':z['g_']=lv(np.mean(o),(.04,.15,.86,.965));z['gs']='N'
            elif g!='G' and z['ff']:z['fi']=np.mean([x[5] for x in z['ff']])
        if g=='G':z['g_']=(2 if z['a']['g']>=20 else 1 if z['a']['g']>=6 else 0) if z['a'] else 0
    FI=[z['fi'] for z in q if 'fi' in z]
    if len(FI)>30:
        pz=pct(FI)
        for z in q:
            if 'fi' in z:z['g_']=lv(pz(z['fi']),(.02,.10,.90,.98));z['gs']='F'
# ---- 3. lesões por jogo. Só quem tem carreira no período em que as lesões são registradas
for z in L:
    i=z['i'];z['l_']=0
    if i and IN.get(i) and M(z):
        ys=min(yy(q[0]) for q in IN[i]);ini=max(ys,2005);j=sum(v for y,v in JA[i].items() if y>=ini);n=[q for q in IN[i] if yy(q[0])>=ini]
        if j>=80:z['lr']=(len(n),sum(q[2] for q in n),j)
ml=sum(z['lr'][0] for z in L if 'lr' in z)/sum(z['lr'][2] for z in L if 'lr' in z);md_=sum(z['lr'][1] for z in L if 'lr' in z)/sum(z['lr'][2] for z in L if 'lr' in z)
for z in L:
    if 'lr' in z:n,d,j=z['lr'];z['li']=.65*(n+40*ml)/(j+40)/ml+.35*(d+40*md_)/(j+40)/md_
pl=pct([z['li'] for z in L if 'li' in z]);ci=pct([z['at'][38] for z in L if z['at'] and z['at'][38]])
for z in L:
    if 'li' in z:
        v=pl(z['li'])
        if z['lr'][2]<300 and z['at'] and z['at'][38]:v=(v+ci(z['at'][38]))/2
        z['l_']=lv(v);z['ls']='T'
    elif z['at'] and z['at'][38]:z['l_']=lv(ci(z['at'][38]),(.05,.18,.84,.955));z['ls']='N'
# Nem todo torneio registra pênaltis (no México de 1995 a 2004, quase nenhum). Só valem como prova os jogos em torneios que registram:
# por torneio e período de 5 anos, 50 gols ou mais e pelo menos 3% deles de pênalti
GP=collections.defaultdict(lambda:[0,0]);JG=collections.defaultdict(list);JP={}
for x in csv.DictReader(open('/home/claude/dl/th/player_performances.csv')):
    k=(x['competition_id'],yy(x['season_name'])//5*5);GP[k][0]+=f(x['goals']);GP[k][1]+=f(x['penalty_goals'])
    if x['player_id'] in ids:JG[x['player_id']].append((k,f(x['nb_on_pitch'])))
for i,l in JG.items():JP[i]=sum(j for k,j in l if GP[k][0]>=50 and GP[k][1]>=.03*GP[k][0])
# ---- 4. pênaltis: a nota do FIFA ou do CM e quantos converteu
pp=pct([np.mean(sorted([q[4] for q in z['ff']])[-3:]) for z in L if z['ff'] and z['g']!='G']);pq=pct([z['at'][8] for z in L if z['at'] and z['at'][8] and z['g']!='G'])
for z in L:
    z['p_']=0;o=[]
    if z['ff']:o.append(pp(np.mean(sorted([q[4] for q in z['ff']])[-3:])))
    if z['at'] and z['at'][8]:o.append(pq(z['at'][8]))
    cv=z['a']['p'] if z['a'] else 0
    if z['g']=='G':z['p_']=2 if cv>=15 else 1 if cv>=3 else 0;continue
    if o:z['p_']=lv(np.mean(o),(.05,.22,.80,.95))
    if cv>=30:z['p_']=max(z['p_']+1,1)
    elif cv>=12:z['p_']=max(z['p_'],1) if not o else max(z['p_'],0)
    z['p_']=min(2,z['p_'])
    # A nota sozinha não faz um batedor: com 150 jogos ou mais em torneios que registram pênaltis, quem nunca converteu não passa de 0, e quem converteu de 1 a 4 não passa de 1
    if z['a'] and JP.get(z['i'],0)>=150 and z['p_']>0:z['p_']=min(z['p_'],0 if cv<1 else 1 if cv<5 else 2)
# ---- 5. famosos com números em outras fontes: Sports Illustrated (pênaltis), Wikipédia (gols), imprensa (cartões)
MAO={('Rogério Ceni','G'):dict(g=2,p=2),('Schmeichel','G'):dict(g=1),('Tiago Volpi','G'):dict(g=0,p=2),('Hans-Jörg Butt','G'):dict(g=0,p=1),('Everson','G'):dict(g=1,p=0),('Koeman','D'):dict(g=2,p=2),('Matthäus','D'):dict(g=2,p=2),('Litmanen','M'):dict(p=2),('Mendieta','M'):dict(p=2),('Ballack','M'):dict(p=2),('Yaya Touré','M'):dict(p=2),('Cole Palmer','M'):dict(p=2),('Šuker','A'):dict(p=2),('Balotelli','A'):dict(p=2),('Romário','A'):dict(p=2),('Maradona','M'):dict(p=1),('Erling Haaland','A'):dict(p=2),('Cantona','A'):dict(c=2,g=2,p=2),('Evair','A'):dict(g=1,p=2),('Messi','A'):dict(p=0),('David Villa','A'):dict(p=1),('Ibrahimović','A'):dict(p=1),('Jorginho Frello','M'):dict(p=1),('Shearer','A'):dict(p=1),('Del Piero','A'):dict(p=1),('Totti','A'):dict(p=1),('Roberto Baggio','A'):dict(p=2),
('Júnior Baiano','D'):dict(c=2),('Dinho','M'):dict(c=1),('Laudrup','M'):dict(c=-2,g=1),('Klinsmann','A'):dict(g=1),('Papin','A'):dict(g=2,l=1),('Bebeto','A'):dict(g=2),('Rush','A'):dict(g=1),('Vialli','A'):dict(g=1),('Sammer','D'):dict(g=2,l=2),('Duncan Ferguson','A'):dict(c=2)}
for z in L:
    for k,v in MAO.pop((z['k'][0],z['k'][1]),{}).items():z[k+'_']=v
if MAO:print('NAO ACHEI',MAO)
# Ronaldo: os dois rompimentos no joelho são de antes do período com registro
for z in L:
    if z['k']==('Ronaldo','A',1977):z['l_']=2
if __name__=='__main__':
    for k in('c_','g_','l_','p_'):print(k,sorted(collections.Counter(z[k] for z in L).items()))
    print('fontes',collections.Counter(z.get('cs') for z in L),collections.Counter(z.get('gs') for z in L),collections.Counter(z.get('ls') for z in L),'1995 com algo',sum(1 for z in L if z['y']==1995 and(z.get('cs')or z.get('gs'))))
    for k,nm in(('c_','cartoes'),('g_','gols'),('l_','lesoes'),('p_','penaltis')):
        for v in(2,-2):print(nm,v,[z['k'][0]+'/'+z['g'] for z in sorted(L,key=lambda z:-max(z['f'],z['pt'])) if z[k]==v][:45])
    for n in ['Gamarra','Rogério Ceni','Neymar','Zé Elias','Edmundo','Sergio Ramos','Chilavert','Felipe Melo','Ronaldo','Montero','Júnior Baiano','Romário','Shearer','Roy Keane','Batistuta','Evair','Cantona','Dicks','Anderton','Roberto Baggio','Robben','Pato','Ganso','Kaká','Redondo','Djalminha','Marcelinho Carioca','Hierro','Roberto Carlos','Gerrard','Zidane','Messi','Cristiano Ronaldo','Maldini','Cafu','Reus','Dembélé','Sterling','Jorge Campos','Butt','Higuita']:
        for z in L:
            if z['k'][0]==n:print(n,z['k'][2],z['c'],z['g'],'c',z['c_'],z.get('cs'),'g',z['g_'],z.get('gs'),'l',z['l_'],z.get('ls'),z.get('lr'),'p',z['p_'],'|',{k:int(v) for k,v in(z['a'] or {}).items()})

    for n in('Ronaldo','Marcos','Rafael','Ceni'):print([(z['k'],z['l_'],z.get('lr'),z['g_']) for z in L if z['k'][0]==n])
    if '-g' in sys.argv:
        NM=dict(c_='cartoes',g_='gols',l_='lesoes',p_='penaltis');O=[]
        for z in sorted(L,key=lambda z:(z['k'][0],z['k'][1],z['k'][2])):
            d={NM[k]:int(z[k]) for k in NM if z[k]}
            if d:O.append({'nome':z['k'][0],'linha':z['k'][1],'nasc':z['k'][2],**d})
        open(RR+'dados/tendencias.json','w').write('{\n "jogadores": [\n'+',\n'.join('  '+json.dumps(p,ensure_ascii=False) for p in O)+'\n ]\n}\n');print('GRAVADO',len(O))
