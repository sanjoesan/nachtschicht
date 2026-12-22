"""Schneidet Strecken aus dem OSM-Auszug des Shuto-Netzes (© OpenStreetMap-Mitwirkende, ODbL 1.0).
Quelle: github.com/Awakehsh/kaido-routes, data/route-atlas/osm-derived/shuto-whole-network-20260804.json
Aufruf: python3 osm_strecken.py <netz.json> <ziel.js>"""
import json,sys,math,heapq,collections
D=json.load(open(sys.argv[1]))
N={n['node_id']:(n['latitude'],n['longitude']) for n in D['nodes']}
W={w['way_id']:w for w in D['ways']}
LA,LO=35.66,139.76; KX=111320*math.cos(math.radians(LA)); KY=110950
P={k:((o-LO)*KX,(a-LA)*KY) for k,(a,o) in N.items()}
G=collections.defaultdict(list)
for e in D['edges']:
    r={m['route_id'] for m in e['route_memberships']}
    G[e['from_node_id']].append((e['to_node_id'],e['length_meters'],r,e['kind'],e['way_id']))
def weg(a,b,erlaubt,links=True):
    """kürzester gerichteter Weg; Fahrbahnen der gewünschten Routen sind bevorzugt"""
    Q=[(0,a)];d={a:0};v={}
    while Q:
        c,x=heapq.heappop(Q)
        if x==b: break
        if c>d[x]: continue
        for y,l,r,k,w in G[x]:
            f=1 if r&erlaubt and k=='MAINLINE' else (1.3 if links else 50) if k!='MAINLINE' else 6
            if c+l*f<d.get(y,1e18): d[y]=c+l*f;v[y]=(x,w);heapq.heappush(Q,(d[y],y))
    if b not in v: return None
    o=[(b,None)]
    while o[-1][0]!=a: x,w=v[o[-1][0]];o.append((x,w))
    o.reverse()
    return o   # (knoten, weg-id der folgenden Kante)
def nah(lat,lon,route,n=6):
    x,y=(lon-LO)*KX,(lat-LA)*KY; s=set()
    for a in G:
        for b,l,r,k,w in G[a]:
            if route in r and k=='MAINLINE': s.add(a)
    return sorted(s,key=lambda q:math.dist(P[q],(x,y)))[:n]
def laenge(o): return sum(math.dist(P[a[0]],P[b[0]]) for a,b in zip(o,o[1:]))
def bau(st,erl,**kw):
    """st: Liste (lat,lon,route). Verbindet die Stützpunkte in Fahrtrichtung, probiert je mehrere Knoten."""
    best=None
    kand=[nah(*s,n=10) for s in st]
    def rec(i,o,L):
        nonlocal best
        if best and L>=best[0]: return
        if i==len(kand):
            best=(L,o); return
        for b in kand[i]:
            t=weg(o[-1][0],b,erl)
            if t and len(t)>1:
                l=laenge(t)
                if l<30000: rec(i+1,o[:-1]+t,L+l)
    for a in kand[0]: rec(1,[(a,None)],0)
    return best[1] if best else None
def zustand(w):
    t=W[w]['tags']; l=t.get('layer','0')
    try:l=float(l)
    except:l=0
    if t.get('tunnel')=='yes' or l<0: return -4.5
    if l>=1 or t.get('bridge'): return min(15,5.5+2.3*max(1,l))
    return 0
def dp(p,e):
    if len(p)<3: return p
    a,b=p[0],p[-1];L=math.dist(a,b) or 1e-9
    m,k=max((abs((b[0]-a[0])*(a[1]-q[1])-(a[0]-q[0])*(b[1]-a[1]))/L if L>1e-6 else math.dist(q,a),i) for i,q in enumerate(p[1:-1],1))
    return dp(p[:k+1],e)[:-1]+dp(p[k:],e) if m>e else [a,b]
def aus(id,name,typ,thema,o,zu=False,**x):
    p=[P[a[0]] for a in o]
    if zu: p=p[:-1]+[p[0]]
    s=[0]
    for a,b in zip(p,p[1:]): s.append(s[-1]+math.dist(a,b))
    L=s[-1]; prof=[];tun=[]
    for i,(k,w) in enumerate(o[:-1]):
        z=zustand(w)
        if not prof or prof[-1][2]!=z: prof.append([s[i],s[i+1],z])
        else: prof[-1][1]=s[i+1]
    # winzige Stücke dem Nachbarn zuschlagen
    q=[]
    for a in prof:
        if q and (a[1]-a[0]<55): q[-1][1]=a[1]
        elif q and q[-1][2]==a[2]: q[-1][1]=a[1]
        else: q.append(a)
    if q and q[0][1]-q[0][0]<55 and len(q)>1: q[1][0]=q[0][0];q.pop(0)
    x0,y0=p[0]
    pts=dp(p,.5)
    # Selbstannäherung
    R=[];st=8
    d=0
    for a,b in zip(p,p[1:]):
        l=math.dist(a,b)
        while d<l: R.append((a[0]+(b[0]-a[0])*d/l,a[1]+(b[1]-a[1])*d/l)); d+=st
        d-=l
    nahe=min(((math.dist(R[i],R[j]),i*st,j*st) for i in range(0,len(R),3) for j in range(i+40,len(R),3) if not zu or len(R)-j+i>40),default=(9e9,0,0))
    w=[xx for k,xx in o if xx]; n=collections.Counter(W[xx]['tags'].get('name','?') for xx in w)
    print(id,name,'L=%d'%L,'Punkte',len(pts),'Annäherung %.0f m bei %d/%d'%nahe,dict(n.most_common(5)),[(round(a),round(b),z) for a,b,z in q][:14])
    return dict(_0=(x0,y0),id=id,name=name,type=typ,theme=thema,len0=round(L),pts=[[round(-(a-x0),1),round(b-y0,1)] for a,b in (pts[:-1] if zu else pts)],
        hoch=[[round(a),round(b),round(z,1)] for a,b,z in q],**x)
