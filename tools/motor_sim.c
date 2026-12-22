/* Motorklang aus Gasdynamik.
   Zylinder nulldimensional (Wiebe-Verbrennung), Ansaug- und Auspuffrohre eindimensional
   (Euler-Gleichungen mit Querschnitt, MUSCL-Hancock/HLLC), Sammler als Volumen, offenes Ende mit
   Strahlungsimpedanz. Ausgabe: abgestrahlter Schalldruck, 88,2 kHz -> 22,05 kHz, 16 Bit roh.
   cc -O3 -march=native -ffast-math -fno-finite-math-only motor_sim.c -o motor_sim -lm */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#define FS 88200.0
#define NC 6
#define NR 3.6  /* Strömungsrauschen Rennanlage */
#define NS .38 /* und Serie */
#define MAXN 900
static const double G=1.35,R=287,PA=101325,TA=300,PI=3.14159265358979;
static unsigned long long rs=88172645463325252ULL;
static double rnd(void){rs^=rs<<13;rs^=rs>>7;rs^=rs<<17;return (rs>>11)/9007199254740992.0;}
static double sq(double x){return x*x;}
typedef struct{int n;double dx;double r[MAXN],m[MAXN],e[MAXN];/* je Volumen */
  double A[MAXN+1],Ac[MAXN],fr[MAXN],ab[MAXN];double Tw;
  double fl[3],frt[3];/* Randfluesse links, rechts (Masse, Impuls, Energie, gesamt ueber Flaeche) */
  double pl,pr;}Rohr;
typedef struct{double V,m,E;}Vol;
static double vp(Vol*v){return (G-1)*v->E/v->V;}
static double vT(Vol*v){return vp(v)*v->V/(v->m*R);}
static void vinit(Vol*v,double V,double p,double T){v->V=V;v->m=p*V/(R*T);v->E=p*V/(G-1);}
static void rinit(Rohr*q,double L,double T,double p,double dx){q->n=(int)(L/dx+.5);if(q->n<4)q->n=4;q->dx=L/q->n;q->Tw=T;
  for(int i=0;i<q->n;i++){q->r[i]=p/(R*T);q->m[i]=0;q->e[i]=p/(G-1);q->fr[i]=.028;q->ab[i]=0;}}
static void area(Rohr*q,double d0,double d1){for(int i=0;i<=q->n;i++){double d=d0+(d1-d0)*i/q->n;q->A[i]=PI/4*d*d;}}
static void topf(Rohr*q,double x0,double L,double d,double ab){ /* Aufweitung und Dämmwolle */
  int a=x0/q->dx,b=(x0+L)/q->dx;for(int i=a;i<=b&&i<=q->n;i++)q->A[i]=PI/4*d*d;for(int i=a;i<b&&i<q->n;i++)q->ab[i]=ab;}
static void wolle(Rohr*q,double x0,double L,double ab){int a=x0/q->dx,b=(x0+L)/q->dx;for(int i=a;i<b&&i<q->n;i++)q->ab[i]=ab;}
static void fertig(Rohr*q){for(int g=0;g<3;g++){double v=q->A[0];for(int i=1;i<q->n;i++){double h=q->A[i];q->A[i]=.25*v+.5*h+.25*q->A[i+1];v=h;}}
  for(int i=0;i<q->n;i++)q->Ac[i]=.5*(q->A[i]+q->A[i+1]);}
static void hllc(double rl,double ul,double pl,double rr,double ur,double pr,double*F){
  double al=sqrt(G*pl/rl),ar=sqrt(G*pr/rr),sl=fmin(ul-al,ur-ar),sr=fmax(ul+al,ur+ar);
  double el=pl/(G-1)+.5*rl*ul*ul,er=pr/(G-1)+.5*rr*ur*ur;
  if(sl>=0){F[0]=rl*ul;F[1]=rl*ul*ul+pl;F[2]=ul*(el+pl);return;}
  if(sr<=0){F[0]=rr*ur;F[1]=rr*ur*ur+pr;F[2]=ur*(er+pr);return;}
  double sm=(pr-pl+rl*ul*(sl-ul)-rr*ur*(sr-ur))/(rl*(sl-ul)-rr*(sr-ur));
  if(sm>=0){double c=rl*(sl-ul)/(sl-sm);F[0]=rl*ul+sl*(c-rl);F[1]=rl*ul*ul+pl+sl*(c*sm-rl*ul);
    F[2]=ul*(el+pl)+sl*(c*(el/rl+(sm-ul)*(sm+pl/(rl*(sl-ul))))-el);}
  else{double c=rr*(sr-ur)/(sr-sm);F[0]=rr*ur+sr*(c-rr);F[1]=rr*ur*ur+pr+sr*(c*sm-rr*ur);
    F[2]=ur*(er+pr)+sr*(c*(er/rr+(sm-ur)*(sm+pr/(rr*(sr-ur))))-er);}}
static double mm(double a,double b){return a*b<=0?0:(fabs(a)<fabs(b)?a:b);}
/* halbe Steigung nach van Leer (MC) */
static double mc(double a,double b){return a*b<=0?0:copysign(fmin(fmin(fabs(a),fabs(b)),.25*fabs(a+b)),a);}
/* Ein Schritt; Randfluesse q->fl / q->frt (je Fläche) muessen gesetzt sein */
static void schritt(Rohr*q,double dt){
  static double r[MAXN],u[MAXN],p[MAXN],rl[MAXN],ul[MAXN],pl[MAXN],rr[MAXN],ur[MAXN],pr[MAXN],F[MAXN+1][3];int n=q->n;
  for(int i=0;i<n;i++){r[i]=q->r[i];u[i]=q->m[i]/r[i];p[i]=(G-1)*(q->e[i]-.5*q->m[i]*u[i]);if(p[i]<2000)p[i]=2000;}
  double k=.5*dt/q->dx;
  for(int i=0;i<n;i++){double a=0,b=0,c=0;if(i>0&&i<n-1&&fabs(q->A[i+1]-q->A[i])<.02*q->Ac[i]){a=mc(r[i]-r[i-1],r[i+1]-r[i]);b=mc(u[i]-u[i-1],u[i+1]-u[i]);c=mc(p[i]-p[i-1],p[i+1]-p[i]);}
    double dr=-2*k*(u[i]*a+r[i]*b),du=-2*k*(u[i]*b+c/r[i]),dp=-2*k*(u[i]*c+G*p[i]*b);
    rl[i]=fmax(.02,r[i]-a+dr);ul[i]=u[i]-b+du;pl[i]=fmax(2000,p[i]-c+dp);rr[i]=fmax(.02,r[i]+a+dr);ur[i]=u[i]+b+du;pr[i]=fmax(2000,p[i]+c+dp);}
  for(int i=1;i<n;i++)hllc(rr[i-1],ur[i-1],pr[i-1],rl[i],ul[i],pl[i],F[i]);
  for(int j=0;j<3;j++){F[0][j]=q->fl[j];F[n][j]=q->frt[j];}
  double c=dt/q->dx;
  for(int i=0;i<n;i++){double A0=q->A[i],A1=q->A[i+1],Ai=1/q->Ac[i],D=sqrt(4*q->Ac[i]/PI);
    q->r[i]-=c*Ai*(A1*F[i+1][0]-A0*F[i][0]);
    q->m[i]-=c*Ai*(A1*F[i+1][1]-A0*F[i][1]-p[i]*(A1-A0));
    q->e[i]-=c*Ai*(A1*F[i+1][2]-A0*F[i][2]);
    if(q->r[i]<.02)q->r[i]=.02;
    double v=q->m[i]/q->r[i],f=dt*(.5*q->fr[i]*fabs(v)/D+q->ab[i]);double nv=v/(1+f);
    q->e[i]-=.5*q->r[i]*(v*v-nv*nv)*(q->ab[i]>0?.6:0);q->m[i]=q->r[i]*nv;
    double T=(G-1)*(q->e[i]-.5*q->r[i]*nv*nv)/(q->r[i]*R),h=dt*(.01*fabs(nv)/D+(q->ab[i]>0?6:1.2));
    q->e[i]+=q->r[i]*R/(G-1)*(q->Tw-T)*h;
    double pmin=6000/(G-1)+.5*q->r[i]*nv*nv;if(q->e[i]<pmin)q->e[i]=pmin;}
}
static void zell(Rohr*q,int i,double*r,double*u,double*p){*r=q->r[i];*u=q->m[i]/q->r[i];*p=fmax(2000,(G-1)*(q->e[i]-.5*q->m[i]**u));}
/* Volumen an Rohrende, Öffnungsanteil phi, rechts=0: Volumen links vom Rohr. dt wird im Volumen verbucht */
static void koppel(Vol*v,Rohr*q,int rechts,double phi,double dt){
  double r,u,p,A=rechts?q->A[q->n]:q->A[0],*F=rechts?q->frt:q->fl;zell(q,rechts?q->n-1:0,&r,&u,&p);double s=rechts?-1:1;u*=s; /* u>0: vom Volumen weg */
  double pv=vp(v),Tv=vT(v),rv=pv/(R*Tv);
  if(phi>.92){double H[3];hllc(rv,0,pv,r,u,p,H);F[0]=s*H[0];F[1]=H[1];F[2]=s*H[2];v->m-=H[0]*A*dt;v->E-=H[2]*A*dt;return;}
  /* Wand mit Drosselstelle */
  double a=sqrt(G*p/r),pw=p*pow(fmax(.2,1-(G-1)/2*u/a),2*G/(G-1)); /* Druck bei ruhender Wand */
  double md,h;double p0,p1,T0,sg;if(pv>pw){p0=pv;p1=pw;T0=Tv;sg=1;}else{p0=pw;p1=pv;T0=p/(r*R);sg=-1;}
  double x=p1/p0,xc=.537;if(x<xc)x=xc;md=p0/sqrt(R*T0)*sqrt(2*G/(G-1)*(pow(x,2/G)-pow(x,(G+1)/G)))*phi*A*.82;
  /* Rückwirkung des Rohrs: Welle, die der Zufluss selbst erzeugt, begrenzt den Strom */
  double lim=fabs(pv-pw)/(a)*A*1.0;md=md*lim/(md+lim+1e-12);
  double mx=.25*fmin(v->m,q->r[0]*A*q->dx*4)/dt;if(md>mx)md=mx;
  h=G/(G-1)*R*T0;double fm=sg*md/A;
  F[0]=s*fm;F[1]=pw+a*fm*.9;F[2]=s*fm*h;v->m-=sg*md*dt;v->E-=sg*md*h*dt;}
typedef struct{double pz,ml,ul;}Ende;
static double offen(Rohr*q,Ende*z,double dt,double wide){ /* rechts offen; gibt Volumenstrom*rho aus */
  double r,u,p;int n=q->n;zell(q,n-1,&r,&u,&p);double A=q->A[n],a=sqrt(G*p/r),rad=sqrt(A/PI),w=343/(.6*rad)/wide,k=dt*w;
  double Z=r*a,pn=(z->pz+Z*(u-z->ul)+(p-PA))/(2+k);if(pn>40000)pn=40000;if(pn<-40000)pn=-40000;double pg=PA+pn;double rg=u>0?r*pow(pg/p,1/G):pg/(R*TA);double F[3];
  double ug=u+(p-pg)/(r*a);hllc(r,u,p,rg,ug,pg,F);for(int j=0;j<3;j++)q->frt[j]=F[j];
  double us=F[0]/rg;z->pz=pn;z->ul=us;return F[0]*A;}
static double hub(double th,double off,double dur,double sch){ /* Ventilhub 0..1 */
  double x=fmod(th-off,720);if(x<0)x+=720;if(x>=dur)return 0;double s=sin(PI*x/dur);return pow(s,sch);}
typedef struct{char id[16];int zyl;double bo,st,cr,red,idle,ang[NC];int prim[NC],grp[NC],nP,nG;
  double lP0,lP1,uneb,dP,dM,turbo,tA,exd,ind,cam,rot,cut;}Motor;
static double sig(double x){return 1/(1+exp(-x));}
int main(int c,char**v){
  /* motor_sim <parameterdatei-zeile...> ; siehe motor_bau.py */
  if(c<40){fprintf(stderr,"Parameter fehlen\n");return 1;}
  int a=1;Motor M;memset(&M,0,sizeof M);strcpy(M.id,v[a++]);M.zyl=atoi(v[a++]);
#define D() atof(v[a++])
  M.bo=D();M.st=D();M.cr=D();M.red=D();M.idle=D();for(int i=0;i<NC;i++)M.ang[i]=D();for(int i=0;i<NC;i++)M.prim[i]=D();for(int i=0;i<NC;i++)M.grp[i]=D();
  M.nP=D();M.nG=D();M.lP0=D();M.lP1=D();M.uneb=D();M.dP=D();M.dM=D();M.turbo=D();M.tA=D();M.exd=D();M.ind=D();M.cam=D();M.rot=D();
  double rpm=D();int last=D(),st=D();double sek=D();int knall=D();const char*fa=v[a++],*fi=v[a++];rs+=(unsigned long long)(rpm*131+last*7+st*977+M.zyl*31+knall*7919+M.bo*1e6);
  double dt=1/FS,Vh=PI/4*M.bo*M.bo*M.st,Vc=Vh/(M.cr-1),l=1.65*M.st,ap=PI/4*M.bo*M.bo;int hoch=M.cam>0&&rpm>M.cam;
  double exd=M.exd+(st?14:0)+(hoch?34:0),ind=M.ind+(st?12:0)+(hoch?34:0),lift=(hoch?1.28:1)*(st?1.08:1);
  static Rohr P[NC],GR[3],H,AN[NC],LU;Vol Z[NC],J[3],JM,JT[3],PL,LB;double dx=.021;
  for(int i=0;i<M.zyl;i++)vinit(&Z[i],Vc+Vh*.5,PA,400);
  double TP=last?1000:650,TM=last?760:520;
  for(int i=0;i<M.nP;i++){double L=st?M.lP1:M.lP0;L*=1+(st?.35:1)*M.uneb*(i%2?1:-1)*.5+(st?.03:.10)*(i-1.5)/2;rinit(&P[i],L,TP,PA*1.05,dx);area(&P[i],M.dP,M.dP*1.05);fertig(&P[i]);}
  for(int g=0;g<M.nG;g++){vinit(&J[g],M.turbo>0?.0007:.00035,PA*1.05,TP);vinit(&JT[g],.0009,PA,TM);rinit(&GR[g],M.nG>1?.75:.35,TM,PA*1.02,dx);area(&GR[g],M.dM*.92,M.dM*.96);fertig(&GR[g]);}
  vinit(&JM,.0006,PA,TM);double LM=st?2.6:3.3;rinit(&H,LM,TM,PA,dx);double dM=M.dM*(st?1.12:1);area(&H,dM,dM);
  if(!st){wolle(&H,.35,.3,420);topf(&H,1.15,.34,dM*2.1,260);topf(&H,2.45,.46,dM*2.9,230);wolle(&H,2.95,.2,150);}
  else{wolle(&H,1.0,.35,120);wolle(&H,2.1,.38,170);}
  fertig(&H);
  for(int i=0;i<M.zyl;i++){rinit(&AN[i],.30,315,PA,dx);area(&AN[i],.046*sqrt(M.bo/.085),.040*sqrt(M.bo/.085));fertig(&AN[i]);}
  vinit(&LB,.0009,PA*.97,300);vinit(&PL,.0028,last?PA*(1+M.turbo):PA*.35,315);rinit(&LU,st?.42:.75,305,PA,dx);area(&LU,.066,.070);if(!st){topf(&LU,.22,.2,.17,120);for(int i=(int)(.46/LU.dx);i<=LU.n;i++)LU.A[i]=PI/4*.055*.055;}fertig(&LU);
  Ende zA={0,0,0},zI={0,0,0};
  double sp=rpm*6*dt,cyc=720/sp,warm=(last?9:9)*cyc;if(warm<.22*FS)warm=ceil(.22*FS/cyc)*cyc;if(knall)warm=.3*FS;
  int nz=knall?0:(int)fmax(4,ceil(sek*FS/cyc));long N=knall?(long)(warm+.42*FS):(long)(warm+nz*cyc);
  double*oa=calloc(N+8,8),*oi=calloc(N+8,8);double th=0,ma=0,mi=0,burn[NC],jit[NC],dQ=0;for(int i=0;i<NC;i++)burn[i]=1,jit[i]=0;
  double idl=last==2,lope=idl&&st?1:0,n1=0,n2=0,kE=0;double Qr=2.85e6*.93; /* J je kg Gemisch bei Lambda 1 */
  double thr=last==1?1:(idl?.055:.012),mb[NC]={0};int brennt[NC]={0};
  for(long t=0;t<N;t++){
    for(int i=0;i<M.zyl;i++){
      double x=fmod(th+720-M.ang[i],720),xa=fmod(th-sp+720-M.ang[i],720); /* 0 = Zünd-OT */
      double ph=x*PI/180,y=M.st/2*(1-cos(ph))+l-sqrt(l*l-sq(M.st/2*sin(ph))),V=Vc+ap*y;
      double p=vp(&Z[i]);Z[i].E-=p*(V-Z[i].V);Z[i].V=V;
      if(x<xa||(xa<700&&x>=700)){}
      if(xa<680&&x>=680){double q0=(rnd()+rnd()-1);double sch=last==1?.07:(idl?(st?.34:.12):.1);burn[i]=1+q0*sch*2;if(lope&&rnd()<.16)burn[i]*=.35;jit[i]=(rnd()-.5)*(idl?9:4);mb[i]=Z[i].m*.93;brennt[i]=last>0;}
      double b0=(M.rot?-6:-14)+jit[i]+(rpm<1500?6:0),bd=(M.rot?74:52)*(.85+.3*rpm/8000),w=x>360?x-720:x,wa=w-sp;
      if(brennt[i]&&w>b0&&wa<b0+bd){double A=fmin(1,fmax(0,(w-b0)/bd)),B=fmin(1,fmax(0,(wa-b0)/bd));
        Z[i].E+=mb[i]*Qr*.70*burn[i]*(exp(-5*B*B*B)-exp(-5*A*A*A));}
      double T=vT(&Z[i]);Z[i].E+=(450-T)*dt*Z[i].V*(p/PA)*(last?95:60)*0.75; /* Wandwärme */
      double ex,in;if(M.rot){ex=hub(x,196,268,.42);in=hub(x,330,262,.5);}else{ex=hub(x,360-exd+14,exd,.85)*lift;in=hub(x,360-14,ind,.85)*lift;}
      int q=M.prim[i];double Av=(M.rot?.95:.80)*fmin(1.12,ex); /* Anteil am Rohrquerschnitt */
      /* zwei Zylinder am selben Rohr (Wankel): nur der offene koppelt */
      if(M.rot){int j=(i+2)%4;double xj=fmod(th+720-M.ang[j],720);if(hub(xj,196,268,.42)>ex||(hub(xj,196,268,.42)==ex&&j<i))goto an;}
      koppel(&Z[i],&P[q],0,fmin(.91,Av),dt);
      an:koppel(&Z[i],&AN[i],1,fmin(.91,.85*fmin(1.07,in)),dt);
    }
    for(int q=0;q<M.nP;q++)koppel(&J[M.grp[q]],&P[q],1,1,dt);
    for(int g=0;g<M.nG;g++){
      if(M.turbo>0){ /* Turbine als Drossel */
        double p0=vp(&J[g]),p1=vp(&JT[g]),T0=vT(&J[g]),s=1;Vol*A=&J[g],*B=&JT[g];if(p1>p0){double h=p0;p0=p1;p1=h;T0=vT(&JT[g]);A=&JT[g];B=&J[g];}
        double xx=fmax(.537,p1/p0),AT=M.tA*1e-4*(st?1.35:1),md=p0/sqrt(R*T0)*sqrt(2*G/(G-1)*(pow(xx,2/G)-pow(xx,(G+1)/G)))*AT;if(md*dt>.2*A->m)md=.2*A->m/dt;double h=md*G/(G-1)*R*T0*dt;
        A->m-=md*dt;B->m+=md*dt;A->E-=h;B->E+=h*.96;koppel(&JT[g],&GR[g],0,1,dt);}
      else koppel(&J[g],&GR[g],0,1,dt);
      koppel(&JM,&GR[g],1,1,dt);}
    if(knall&&t>warm){double k=(t-warm)/FS;static double la[5]={0,.0,0,0,0};static int nk=0;if(!nk){nk=1+(knall%3);la[0]=.004;la[1]=.004+.018+.02*rnd();la[2]=la[1]+.02+.03*rnd();}
      for(int i=0;i<nk;i++){double s=k-la[i];if(s>0&&s<.0007)JM.E+=(120+90*rnd())*(i?.6:1)*sq(sin(PI*s/.0007))*2/.0007*dt*(.6+.12*(knall%4));}}
    koppel(&JM,&H,0,1,dt);
    for(int i=0;i<M.zyl;i++)koppel(&PL,&AN[i],0,1,dt);
    if(last==1&&M.turbo>0){double p0=PA*(1+M.turbo),md=(p0-vp(&PL))*2.2e-5;PL.m+=md*dt;PL.E+=md*dt*G/(G-1)*R*315; /* Verdichter */
double Tl=vT(&LB);md*=.75+.25*fmin(1,vp(&LB)/PA);LB.m-=md*dt;LB.E-=md*dt*G/(G-1)*R*Tl;koppel(&LB,&LU,0,1,dt);}
    else koppel(&PL,&LU,0,thr,dt);
    double qa=offen(&H,&zA,dt,1),qi=offen(&LU,&zI,dt,1);
    for(int q=0;q<M.nP;q++)schritt(&P[q],dt);for(int g=0;g<M.nG;g++)schritt(&GR[g],dt);schritt(&H,dt);for(int i=0;i<M.zyl;i++)schritt(&AN[i],dt);schritt(&LU,dt);
    double w=rnd()*2-1;n1+=.19*(w-n1);n2+=.03*(n1-n2);double ua=qa/(.55*H.A[H.n]),ui=qi/(1.17*LU.A[LU.n]);
    oa[t]=(qa-ma)*FS/12.57+(n1-n2)*pow(fmin(fabs(ua),320)/100,1.7)*(st?NR:NS);oi[t]=(qi-mi)*FS/12.57+(n1-n2)*pow(fabs(ui)/60,2)*(st?6:1.5);ma=qa;mi=qi;
    if(!(fabs(oa[t])<1e7)){fprintf(stderr,"instabil %s %g %d %d t=%ld\n",M.id,rpm,last,st,t);return 2;}
    th=fmod(th+sp,720);
  }
  for(int k=0;k<2;k++){FILE*f=fopen(k?fi:fa,"wb");double*o=k?oi:oa;long s0=(long)warm;double nn[2]={N-s0,nz};fwrite(nn,8,2,f);fwrite(o+s0,8,N-s0,f);fclose(f);}
  double rp=0;for(int i=0;i<M.zyl;i++)rp=fmax(rp,vp(&Z[i]));
  printf("%s %5.0f l%d s%d  pPl %.2f bar  pJ %.2f  T %.0f\n",M.id,rpm,last,st,vp(&PL)/1e5,vp(&J[0])/1e5,vT(&J[0]));return 0;}
