"""Stadtkurse, Drift-Kurse, Drag-Geraden und Sprints aus OSM-Straßen der Tokioter Innenstadt.
Quelle: github.com/CaDs/tokyo, data/build (© OpenStreetMap-Mitwirkende, ODbL 1.0; Höhen: GSI, verarbeitet)
Aufruf: python3 stadt_strecken.py <data/build> <ziel.js>"""
import json,sys,math,heapq,collections,glob,random,struct
B=sys.argv[1]
WELT=json.load(open(B+'/world.json'));D=WELT['dem'];RAW=open(B+'/terrain.bin','rb').read()
import array
_a=array.array('h');_a.frombytes(RAW);HO=[]
for _j in range(D['h']):                 # zeilenweise Differenzen aufaddieren
    _v=0
    for _i in range(D['w']): _v+=_a[_j*D['w']+_i];HO.append(_v)
def hoehe(x,z):
    u=max(0,min(D['w']-1.01,x/WELT['size_m'][0]*(D['w']-1)));v=max(0,min(D['h']-1.01,z/WELT['size_m'][1]*(D['h']-1)))
    i,j=int(u),int(v);f,g=u-i,v-j
    k=lambda a,b:HO[b*D['w']+a]*D['step']+D['base']
    return (k(i,j)*(1-f)+k(i+1,j)*f)*(1-g)+(k(i,j+1)*(1-f)+k(i+1,j+1)*f)*g
G=collections.defaultdict(dict)
for f in glob.glob(B+'/t/*.json'):
    for r in json.load(open(f))['r']:
        if r['k'] in(0,5) or r.get('tn') or r.get('ly',0) and r['ly']>1: continue
        p=[(round(r['p'][i],1),round(r['p'][i+1],1)) for i in range(0,len(r['p']),2)]
        for a,b in zip(p,p[1:]):
            if a!=b:
                d=math.dist(a,b);e=(d,r['k'],r['w'],r.get('n',''))
                G[a][b]=e;G[b][a]=e
ORT=[(d['n'],d['en'],d['x'],d['z']) for d in WELT['districts'] if d.get('en')]
RAST=collections.defaultdict(list)
for a in G: RAST[int(a[0]//100),int(a[1]//100)].append(a)
def nah(x,z,kmin):
    b=(9e9,None)
    for i in range(-3,4):
        for j in range(-3,4):
            for a in RAST.get((int(x//100)+i,int(z//100)+j),()):
                d=math.hypot(a[0]-x,a[1]-z)
                if d<b[0] and max(e[1] for e in G[a].values())>=kmin: b=(d,a)
    return b[1]
def weg(a,b,kmin,sperr=(),strasse=None):
    Q=[(0,0,a,None)];d={a:0};v={}
    while Q:
        _,c,x,vor=heapq.heappop(Q)
        if x==b: break
        if c>d.get(x,9e9): continue
        for y,(l,k,w,n) in G[x].items():
            if k<kmin or (y in sperr and y!=b): continue
            f=1 if not strasse else (1 if n in strasse else 2.6)
            f*=1.0 if k>kmin else 1.12
            if vor:
                h=abs((math.atan2(y[1]-x[1],y[0]-x[0])-math.atan2(x[1]-vor[1],x[0]-vor[0])+math.pi)%(2*math.pi)-math.pi)
                if h>2.5: continue
            nc=c+l*f
            if nc<d.get(y,9e9): d[y]=nc;v[y]=x;heapq.heappush(Q,(nc+math.dist(y,b),nc,y,x))
        if len(d)>60000: return None
    if b not in v: return None
    o=[b]
    while o[-1]!=a: o.append(v[o[-1]])
    return o[::-1]
def dp(p,e):
    if len(p)<3: return p
    a,b=p[0],p[-1];L=math.dist(a,b)
    m,k=max(((abs((b[0]-a[0])*(a[1]-q[1])-(a[0]-q[0])*(b[1]-a[1]))/L if L>1 else math.dist(q,a)),i) for i,q in enumerate(p[1:-1],1))
    return dp(p[:k+1],e)[:-1]+dp(p[k:],e) if m>e else [a,b]
lang=lambda p:sum(math.dist(a,b) for a,b in zip(p,p[1:]))
def glatt(p,e,zu,kurz):
    """vereinfachen und Ecken, die zu dicht aufeinander folgen, zusammenlegen"""
    if zu:
        i=max(range(len(p)-1),key=lambda i:math.dist(p[0],p[i]))
        q=dp(p[:i+1],e)[:-1]+dp(p[i:],e)[:-1]
    else: q=dp(p,e)
    t=True
    while t and len(q)>4:
        t=False;n=len(q)
        for i in range(n if zu else n-1):
            j=(i+1)%n
            if math.dist(q[i],q[j])<kurz:
                m=((q[i][0]+q[j][0])/2,(q[i][1]+q[j][1])/2)
                if not zu and i==0: q.pop(1)
                elif not zu and j==n-1: q.pop(i)
                else: q[i]=m;q.pop(j)
                t=True;break
    return q
def ecken(q,zu):
    n=len(q);o=[]
    for i in range(0 if zu else 1,n if zu else n-1):
        a,b,c=q[i-1],q[i],q[(i+1)%n]
        o.append((math.atan2(c[1]-b[1],c[0]-b[0])-math.atan2(b[1]-a[1],b[0]-a[0])+math.pi)%(2*math.pi)-math.pi)
    return o
def abstand(q,zu,ab):
    """kleinster Abstand zwischen Streckenteilen, die entlang der Strecke weiter als ab auseinander liegen"""
    r=q+[q[0]] if zu else q;P=[];s=0;d=0
    for a,b in zip(r,r[1:]):
        l=math.dist(a,b)
        while d<l: P.append((a[0]+(b[0]-a[0])*d/l,a[1]+(b[1]-a[1])*d/l,s+d));d+=9
        d-=l;s+=l
    m=9e9
    for i in range(len(P)):
        for j in range(i+1,len(P)):
            w=P[j][2]-P[i][2]
            if zu: w=min(w,s-w)
            if w>ab: m=min(m,math.hypot(P[i][0]-P[j][0],P[i][1]-P[j][1]))
    return m
def ort(q):
    x=sum(a[0] for a in q)/len(q);z=sum(a[1] for a in q)/len(q)
    return sorted((math.hypot(a[2]-x,a[3]-z),a[1]) for a in ORT)[:4]
T=[]
def aus(id,name,typ,thema,q,zu,**x):
    r=q+[q[0]] if zu else q;L=lang(r);y=[];s=0;d=0
    for a,b in zip(r,r[1:]):
        l=math.dist(a,b)
        while d<l: y.append(hoehe(a[0]+(b[0]-a[0])*d/l,a[1]+(b[1]-a[1])*d/l));d+=60
        d-=l
    m=sum(y)/len(y)
    x0,z0=q[0]
    T.append(dict(id=id,name=name,type=typ,theme=thema,len0=round(L),pts=[[round(-(a-x0),1),round(-(b-z0),1)] for a,b in q],y=[round(v-m,1) for v in y],**x))
    e=ecken(q,zu);print(id,name,typ,thema,'L=%d'%L,'Ecken',sum(abs(v)>.5 for v in e),'Höhe %.0f'%(max(y)-min(y)))
def rundkurs(cx,cz,rmin,rmax,Lmin,Lmax,kmin,emin,kurz,nw,versuche,seed,e=4,frei=44):
    """sucht den kurvenreichsten sauberen Rundkurs um einen Mittelpunkt"""
    R=random.Random(seed);best=None
    for _ in range(versuche):
        n=R.randint(*nw);w0=R.random()*6.28;W=[]
        for i in range(n):
            w=w0+(i+R.uniform(-.25,.25))*6.283/n;r=R.uniform(rmin,rmax);a=nah(cx+math.cos(w)*r,cz+math.sin(w)*r,kmin)
            if a and a not in W: W.append(a)
        if len(W)<3: continue
        o=[W[0]];ok=True
        for b in W[1:]+[W[0]]:
            t=weg(o[-1],b,kmin,set(o))
            if not t: ok=False;break
            o+=t[1:]
            if lang(o)>Lmax*1.25: ok=False;break
        if not ok or not Lmin<lang(o)<Lmax*1.15: continue
        q=glatt(o,e,True,kurz);
        if len(q)<4: continue
        E=ecken(q,True);n=sum(abs(v)>.5 for v in E)
        if n<emin or max(map(abs,E))>2.25: continue
        L=lang(q+[q[0]])
        if not Lmin<L<Lmax: continue
        if abstand(q,True,150)<frei: continue
        li=sum(v>.5 for v in E);re=n-li
        g=n/L*1000+1.4*min(li,re)-abs(L-(Lmin+Lmax)/2)/(Lmax-Lmin)
        if best is None or g>best[0]: best=(g,q)
    if best:
        q=best[1]
        # Start auf die längste Gerade legen
        i=max(range(len(q)),key=lambda i:math.dist(q[i],q[(i+1)%len(q)]));a,b=q[i],q[(i+1)%len(q)]
        m=(a[0]+(b[0]-a[0])*.35,a[1]+(b[1]-a[1])*.35)
        return [m]+q[i+1:]+q[:i+1]
