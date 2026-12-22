#!/usr/bin/env python3
"""Verpackt die gerechneten Schleifen als 4-Bit-ADPCM: src/motorton.js"""
import sys,os,json,base64
import numpy as np
SR=22050
ST=[7]
T=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767]
I=[-1,-1,-1,-1,2,4,6,8]
def enc(x,p=0,ix=30):
    o=[];r=[]
    for v in x:
        d=int(v)-p;s=T[ix];n=8 if d<0 else 0;d=abs(d);k=min(7,(d*4)//s);n|=k
        q=(s>>3)+((s*(k&1))>>2)+((s*((k>>1)&1))>>1)+s*((k>>2)&1);p=max(-32768,min(32767,p-q if n&8 else p+q));ix=max(0,min(88,ix+I[k]));o.append(n);r.append(p)
    return o,np.array(r),p,ix
def aw(f): return (12194**2*f**4)/((f*f+20.6**2)*np.sqrt((f*f+107.7**2)*(f*f+737.9**2))*(f*f+12194**2)+1e-9)*1.26
def ganz(x,n):
    """jeder Takt bekommt gleich viele ganze Abtastwerte"""
    N=len(x);c=int(round(N/n));X=np.fft.rfft(x);M=c*n;Y=np.zeros(M//2+1,complex);k=min(len(X),len(Y));Y[:k]=X[:k];return np.fft.irfft(Y,M)*M/N,c
def laut(x):
    X=abs(np.fft.rfft(x))**2;f=np.fft.rfftfreq(len(x),1/SR);return np.sqrt(2*(X*(aw(f)+.12*(f>35))**2).sum())/len(x)
def main(O):
    A=np.load(O+'/roh.npy',allow_pickle=True);K={};by=bytearray();snr=[]
    def leg(x,kreis=True):
        nonlocal by
        y=np.clip(x*32767,-32700,32700);_,_,p,ix=enc(y) if kreis else (0,0,0,30);p0,i0=(int(p),int(ix)) if kreis else (0,30);
        if not kreis: i0=max(range(20,80,4),key=lambda g:-((y-enc(y,0,g)[1])**2).sum())
        o,r,_,_=enc(y,p0,i0);snr.append(10*np.log10((y**2).mean()/((y-r)**2).mean()+1e-9))
        if len(o)&1:o.append(0)
        a=len(by);by+=bytes(o[i]|o[i+1]<<4 for i in range(0,len(o),2));return [a,len(x),p0,i0]
    for j,r in A:
        k,rpm,last,st,_=j[:5]
        if len(j)>5:
            x=r[0][0];x=x/abs(x).max()*.9;x[-900:]*=np.linspace(1,0,900);K.setdefault('knall',[]).append(leg(x,False));continue
        for q,(x,n) in enumerate(r):
            if q and (st==0 or last==0): continue
            x,c=ganz(x,n);x=x*min(.105/laut(x),.92/abs(x).max())
            K.setdefault(k,{}).setdefault('L' if q else ('on','of')[last==0]+str(st),[]).append([round(120*SR/c,2),c,*leg(x)])
    for k,v in K.items():
        if k!='knall':
            for l in v.values(): l.sort()
    out=os.path.join(os.path.dirname(__file__),'..','src','motorton.js')
    open(out,'w').write('  /* Erzeugt von tools/motor_bau.py: Auspuff- und Ansaugklang aller Motoren, Gasdynamik, 22,05 kHz, 4-Bit-ADPCM */\n  var MTON = '+json.dumps(K,separators=(',',':'))+';\n  var MDAT = "'+base64.b64encode(by).decode()+'";\n')
    print('KB',len(by)//1024,'SNR min/mittel',round(min(snr),1),round(float(np.mean(snr)),1))
if __name__=='__main__': main(sys.argv[1])
