import io,contextlib
with contextlib.redirect_stdout(io.StringIO()):
    from cart import *
import numpy as np
IN=collections.defaultdict(list)
for x in csv.DictReader(open('/home/claude/dl/salimt/datalake/transfermarkt/player_injuries/player_injuries_updated_20260929.csv')):IN[x['player_id']].append((x['season_name'],x['injury_reason'],float(x['days_missed'] or 0),float(x['games_missed'] or 0)))
if __name__=='__main__':
    d=json.load(open('/home/claude/dl90/t_Skallerup_cm0102-reborn/public/data/world-original.json'))
    K={}
    for p in d['players']:
        if p[3]:K.setdefault((nz((p[1] or'')+' '+(p[2] or'')),p[3][:10]),[]).append(p)
    X=[];Y=collections.defaultdict(list)
    for i,a in A.items():
        if a['j']<150 or i not in P:continue
        q=K.get((nz(P[i][0].split('(')[0]),P[i][1][:10]))
        if not q:continue
        at=d['ratings'][str(q[0][0])]['attrs']
        if sum(1 for v in at if v)<36:continue
        X.append(at);pos=q[0][6]
        Y['cart'].append((a['ca']+4*(a['r']+a['r2']))/a['j']);Y['verm'].append((a['r']+a['r2'])/a['j']);Y['pen'].append(a['p']/a['j']);Y['gol'].append(a['g']/a['j']);Y['les'].append(sum(z[2] for z in IN.get(i,[]))/a['j']if IN.get(i) else np.nan)
    X=np.array(X,float);print(X.shape)
    for k,v in Y.items():
        v=np.array(v);m=~np.isnan(v);r=[(round(np.corrcoef(X[m][:,j],v[m])[0,1],2),j) for j in range(48)];r.sort(key=lambda t:-abs(t[0]));print(k,m.sum(),r[:7])
