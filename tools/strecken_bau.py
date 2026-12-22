import sys
exec(open(__file__.replace('strecken_bau','osm_strecken')).read())
T=[]
C={'C1'}
# Innerer Ring, komplette Runde ab Kasumigaseki
a=[n for n in nah(35.6735,139.7465,'C1',14)]
b=None
for k in a:
    for y,l,r,kk,w in G[k]:
        if kk=='MAINLINE' and 'C1' in r:
            o=weg(y,k,C)
            if o:
                o=[(k,w)]+o
                if b is None or laenge(o)>laenge(b): b=o
# Start auf eine lange Gerade der Hochstrecke legen
p=[P[k] for k,_ in b[:-1]];L=[0]
for q,r in zip(p,p[1:]):L.append(L[-1]+math.dist(q,r))
def krumm(i):
    j=i;k=i
    while j>0 and L[i]-L[j]<60:j-=1
    while k<len(p)-1 and L[k]-L[i]<240:k+=1
    return max((abs(((math.atan2(p[m+1][1]-p[m][1],p[m+1][0]-p[m][0])-math.atan2(p[i+1][1]-p[i][1],p[i+1][0]-p[i][0])+math.pi)%(2*math.pi))-math.pi) for m in range(j,k)),default=9)
i=min((i for i in range(len(p)-2) if 3000<L[i]<5400),key=krumm);print('Start C1 bei',round(L[i]),'Knick',round(krumm(i),3))
b=b[i:-1]+b[:i]+[(b[i][0],None)]
T.append(aus('t1','Innerer Ring C1','circuit','shuto',b,True))
S=lambda *a,**k:T.append(aus(*a,**k))
def V(id,name,typ,th,st,erl,zu=False,**x):
    o=bau(st,erl)
    print('--',id,'gefunden' if o else 'FEHLT')
    if o: S(id,name,typ,th,o,zu,**x)
V('t2','Ginza-Graben','sprint','shuto',[(35.6900,139.7640,'C1'),(35.6772,139.7745,'C1'),(35.6525,139.7580,'C1')],C)
ziel=nah(35.6625,139.7622,'C1',12)
best=None
for z in ziel:
    o=weg(31288751,z,{'11','1_HANEDA','C1'})
    if o and (best is None or laenge(o)<laenge(best)): best=o
S('t3','Regenbogenbrücke','sprint','bucht',best)
V('t4','Wangan bei Nacht','sprint','bucht',[(35.5980,139.7560,'B'),(35.6330,139.7860,'B'),(35.6460,139.8200,'B')],{'B'})
V('t5','Shibuya nach Roppongi','sprint','shuto',[(35.6525,139.6900,'3'),(35.6600,139.7200,'3'),(35.6660,139.7385,'3')],{'3','C1'})
V('t6','Hakozaki-Knoten','sprint','shuto',[(35.6905,139.7900,'6_MUKOJIMA'),(35.6825,139.7850,'6_MUKOJIMA'),(35.6900,139.7640,'C1'),(35.6800,139.7445,'C1')],{'6_MUKOJIMA','C1'})
# Kleine Ginza-Runde: C1 und Yaesu-Linie
for st in ([(35.6640,139.7625,'C1'),(35.6772,139.7745,'C1'),(35.6890,139.7680,'C1'),(35.6790,139.7690,'Y')],[(35.6890,139.7680,'C1'),(35.6772,139.7745,'C1'),(35.6640,139.7625,'C1'),(35.6790,139.7690,'Y')]):
    o=bau(st,{'C1','Y'})
    if o:
        r=weg(o[-1][0],o[0][0],{'C1','Y'})
        if r: S('t7','Ginza-Runde','circuit','shuto',o[:-1]+r,True);break
# Gerade der Wangan-Linie für Drag
best=None
for a in list(G):
    for y,l,r,k,w in G[a]:
        if 'B' in r and k=='MAINLINE' and 139.75<N[a][1]<139.9:
            o=[(a,w)];L=0;x=a;h0=None;mx=0
            while L<2050:
                n=[e for e in G[x] if 'B' in e[2] and e[3]=='MAINLINE']
                if not n: break
                e=n[0];h=math.atan2(P[e[0]][0]-P[x][0],P[e[0]][1]-P[x][1]);h0=h if h0 is None else h0
                mx=max(mx,abs((h-h0+math.pi)%(2*math.pi)-math.pi));o[-1]=(x,e[4]);x=e[0];o.append((x,None));L+=e[1]
            if L>=2050 and (best is None or mx<best[0]): best=(mx,o,N[a])
print('Drag Abweichung',best[0],best[2]);S('t8','Wangan-Meile','drag','bucht',best[1],W=9.5,len=1609)

xy=lambda la,lo:((lo-LO)*KX,(la-LA)*KY)
def an(t,la,lo):
    # nächste Stelle entlang der Strecke (m) und Abstand
    X,Y=xy(la,lo);x0,y0=t['_0'];q=t['pts'];s=0;b=(9e9,0)
    for a,c in zip(q,q[1:]):
        ax,ay=x0-a[0],y0+a[1];cx,cy=x0-c[0],y0+c[1];l=math.dist(a,c)
        k=max(0,min(1,((X-ax)*(cx-ax)+(Y-ay)*(cy-ay))/(l*l or 1)));b=min(b,(math.hypot(ax+(cx-ax)*k-X,ay+(cy-ay)*k-Y),s+k*l));s+=l
    return b
D8={t['id']:t for t in T}
t=D8['t3'];d,s0=an(t,35.6366,139.7634);print('Brückenmitte',d,s0)
t['bruecke']=[round(s0-399),round(s0+399)]
a=an(t,35.6338,139.7702)[1];b=an(t,35.6400,139.7590)[1];t['wasser']=[[round(min(a,b)),round(max(a,b))]]
D8['t4']['wasser']=[[4400,5110]];D8['t8']['wasser']=[[690,1120]]
for i,(la,lo,n) in enumerate([(35.6586,139.7454,'funkturm')]):
    for t in T:
        d,q=an(t,la,lo)
        if d<900: X,Y=xy(la,lo);t.setdefault('marken',[]).append([n,round(-(X-t['_0'][0])),round(Y-t['_0'][1])]);print(t['id'],n,'Abstand',round(d),'bei',round(q))
for t in T: t.pop('_0')
T.sort(key=lambda t:t['id'])
js='''  /* Tokio-Strecken: Geometrie, Tunnel und Hochlagen aus OpenStreetMap.
     © OpenStreetMap-Mitwirkende, Open Database License (ODbL) 1.0
     Erzeugt mit tools/strecken_bau.py. hoch: [von, bis, Höhe] in Metern. */
  var TOKIO = '''+json.dumps(T,ensure_ascii=False,separators=(',',':')).replace('},{','},\n    {')+''';
'''
open(sys.argv[2],'w').write(js);print(len(js))
