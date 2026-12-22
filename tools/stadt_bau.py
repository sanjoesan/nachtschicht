exec(open(__file__.replace('stadt_bau','stadt_strecken')).read())
P={o[1]:(o[2],o[3]) for o in ORT}
st={p['n']:(p['x'],p['z']) for p in WELT['places'] if p['k']=='station'}

import multiprocessing as mp
S=lambda k:st[k]
RUND=[("u1","Shibuya-Runde","neon",S("渋谷"),2),("u2","Shinjuku-Block","neon",S("新宿"),2),("u3","Ginza-Karree","neon",S("銀座"),2),("u4","Akihabara","neon",S("秋葉原"),2),
 ("u5","Roppongi-Hügel","neon",S("六本木"),2),("u6","Ueno-Park","palast",S("上野"),2),("u7","Marunouchi","palast",S("東京"),2),("u8","Büchermeile Jimbocho","gasse",S("神保町"),2),
 ("u9","Nihonbashi","neon",S("日本橋"),2),("u10","Harajuku und Omotesando","neon",S("原宿"),2),("u11","Yotsuya","gasse",S("四ツ谷"),2),("u12","Iidabashi","gasse",S("飯田橋"),2)]
DR=[("e1","Kabukicho","neon",(2150,2650)),("e2","Dogenzaka","neon",(1620,6900)),("e3","Kagurazaka-Gassen","gasse",S("神楽坂")),("e4","Ebisu","neon",S("恵比寿")),("e5","Hiroo-Hang","palast",S("広尾")),
 ("e6","Azabu-Juban","gasse",(4850,7300)),("e7","Tsukishima","gasse",S("月島")),("e8","Shimbashi","neon",S("新橋")),("e9","Yoyogi","gasse",S("代々木")),("e10","Aoyama","palast",(3300,6100)),
 ("e11","Ningyocho","gasse",S("人形町")),("e12","Korakuen","neon",S("後楽園")),("e13","Takadanobaba","gasse",S("高田馬場")),("e14","Akasaka","neon",S("赤坂見附"))]
def rj(a):
    id,name,th,(x,z),k=a
    for f in (1,1.35):
        q=rundkurs(x,z,260*f,760*f,2100,4700,k if f==1 else 1,5,60,(3,7),420,sum(map(ord,id)),5,46)
        if q: return (id,name,"circuit",th,q,True,dict(r=34,W=8.5))
KURZ=[("k1","Kanda-Karree","gasse",(7900,3100)),("k2","Nishi-Shinjuku","neon",(1250,3300)),("k3","Akasaka-Schleife","neon",(4900,5300)),("k4","Tsukiji-Block","neon",(8300,5900)),("k5","Ueno-Süd","gasse",(8900,1300)),("k6","Shirokane","palast",(4000,8000)),("k7","Yoyogi-Park","palast",(1500,5300))]
def kj(a):
    id,name,th,(x,z)=a
    for f,g in ((1,6),(1.3,5),(1.7,4)):
        q=rundkurs(x,z,170*f,480*f,1600,2600,1,g,58,(3,6),700,sum(map(ord,id))*3,5,46)
        if q: return (id,name,"circuit",th,q,True,dict(r=36,W=8.5))
def dj(a):
    id,name,th,(x,z)=a
    for f,g in ((1,7),(1.35,6),(1.7,5)):
        q=rundkurs(x,z,90*f,330*f,900,2100,1,g,42,(4,8),900,sum(map(ord,id))*7,4,38)
        if q: return (id,name,"drift",th,q,True,dict(r=30,W=10))
SP=[("v1","Meiji-dori","neon",["新宿","渋谷","広尾"],{"明治通り"},2),("v2","Yasukuni-dori","neon",["新宿","神保町"],{"靖国通り"},2),("v3","Palastgraben","palast",["飯田橋","新橋"],{"外堀通り"},2),
 ("v4","Aoyama-dori","palast",["渋谷","赤坂見附"],{"青山通り"},2),("v5","Chuo-dori","neon",["上野","新橋"],{"中央通り"},2),("v6","Roppongi-dori","neon",["渋谷","六本木","新橋"],{"六本木通り","外堀通り"},2),
 ("v7","Waseda-dori","gasse",["高田馬場","後楽園"],{"早稲田通り","春日通り"},2),("v8","Durch Hiroo und Azabu","palast",["恵比寿","六本木","赤坂見附"],set(),2),("v9","Zum Fischmarkt","neon",["東京","月島"],{"晴海通り"},2)]
DRAGN={"中央通り":"Chuo-dori Meile","清澄通り":"Kiyosumi-Gerade","晴海通り":"Harumi-dori","昭和通り":"Showa-dori","日比谷通り":"Hibiya-dori","明治通り":"Meiji-dori Drag","祝田通り":"Kaiserpalast","白山通り":"Hakusan-dori","清洲橋通り":"Kiyosubashi","新堀通り":"Kappabashi","環二通り":"Toyosu-Gerade","人形町通り":"Ningyocho-dori","山手通り":"Yamate-dori","靖国通り":"Yasukuni-Drag"}
def sj(a):
    id,name,th,W,n,k=a;K=[nah(*st[w],k) for w in W];o=[K[0]]
    for b in K[1:]:
        t=weg(o[-1],b,k,set(o[:-1]),n)
        if not t: print(id,"kein Weg zu",b);continue
        o+=t[1:]
    q=glatt(o,5,False,60);E=ecken(q,False);print(id,"Abstand %.0f"%abstand(q,False,170),"max %.1f"%max(map(abs,E)))
    return (id,name,"sprint",th,q,False,dict(r=36,W=9))
def drag():
    """längste Geraden auf breiten Straßen"""
    c=[]
    for a in G:
        for b,(l,k,w,n) in G[a].items():
            if k<2 or l<12: continue
            h=math.atan2(b[1]-a[1],b[0]-a[0]);p=[a,b];
            while True:
                x=p[-1];m=None
                for y,(l2,k2,w2,n2) in G[x].items():
                    if y==p[-2] or k2<2: continue
                    e=abs((math.atan2(y[1]-x[1],y[0]-x[0])-h+math.pi)%(2*math.pi)-math.pi)
                    gx=math.atan2(y[1]-a[1],y[0]-a[0]);g=abs((gx-h+math.pi)%(2*math.pi)-math.pi)
                    if e<.16 and g<.075 and (m is None or e<m[0]): m=(e,y)
                if not m: break
                p.append(m[1])
            L=math.dist(p[0],p[-1])
            if L>1180: c.append((L,p,collections.Counter(G[u][v][3] for u,v in zip(p,p[1:])).most_common(2)))
    c.sort(key=lambda t:-t[0]);o=[]
    for L,p,n in c:
        m=p[len(p)//2]
        if all(min(math.dist(q,m) for q in z[1])>330 for z in o): o.append((L,p,n))
    return o
if __name__=="__main__":
    with mp.get_context("fork").Pool(2) as pool:
        R=pool.map(rj,RUND,1);Q=pool.map(dj,DR,1);K=pool.map(kj,KURZ,1)
    for a,l in ((R,RUND),(Q,DR),(K,KURZ)):
        for r,i in zip(a,l):
            if r: *z,x=r;aus(*z,**x);print("   Abstand %.0f"%abstand(r[4],True,150))
            else: print("NICHTS",i[1])
    for s in SP: *z,x=sj(s);aus(*z,**x)
    n=0;da=set()
    for L,p,nm in drag():
        k=nm[0][0]
        if k in da or k not in DRAGN or n>=11: continue
        da.add(k);n+=1;q=dp(p,7)
        aus("z%d"%n,DRAGN[k],"drag","neon" if n%3!=2 else "palast",q,False,W=9.5,len=1609 if L>2050 else 1207 if L>1690 else 1000 if L>1480 else 804)
    json.dump(T,open("/tmp/stadt.json","w"),ensure_ascii=False)
    kopf="""  /* Tokioter Stadtstraßen: Verlauf aus OpenStreetMap, Kurven gerundet und Fahrbahn verbreitert.
     © OpenStreetMap-Mitwirkende, Open Database License (ODbL) 1.0
     y: Geländehöhe alle 60 m, bearbeitet nach 国土地理院 (Geospatial Information Authority of Japan)
     Erzeugt mit tools/stadt_bau.py */
  var STADT = """
    open(sys.argv[2],"w").write(kopf+json.dumps(T,ensure_ascii=False,separators=(",",":")).replace("},{","},\n    {")+";\n")
