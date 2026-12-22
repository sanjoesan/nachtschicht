#!/usr/bin/env python3
"""Rechnet mit motor_sim alle Motoren und schreibt src/motorton.js.
   python3 tools/motor_bau.py <Arbeitsordner mit motor_sim> [auto ...] """
import sys,os,subprocess,struct,base64,json
import numpy as np
from concurrent.futures import ThreadPoolExecutor
O=sys.argv[1]; FS=88200; SR=22050
I4=([0,540,180,360],[0,1,2,3],[0]*4,4,1); GEM=([0,540,180,360],[0,1,2,3],[0,1,1,0],4,2)
BOX=([0,360,180,540],[0,1,2,3],[0]*4,4,1); I6=([0,480,240,600,120,360],list(range(6)),[0,0,0,1,1,1],6,2)
V6=([0,120,240,360,480,600],list(range(6)),[0,1,0,1,0,1],6,2); ROT=([0,180,360,540],[0,1,0,1],[0,0],2,1)
# Bauart, Bohrung, Hub (mm), Verdichtung, Rot, Leerlauf, Krümmer Serie/Renn (m), Ungleichheit, dKr, dRohr (mm), Ladedruck, Turbine cm2, Aus-/Einlassdauer, Nockenwechsel, Wankel
A=dict(
 spurt=(I4,81,86.4,9.5,6700,860,.22,.30,.25,36,54,.55,5.4,218,216,0,0), cibo=(I4,75,90,10.4,7400,780,.42,.72,.12,34,46,0,0,228,232,5600,0),
 lionet=(I4,85,88,10.8,7000,850,.50,.70,.2,38,52,0,0,238,240,0,0), nion=(I4,86,86,9.5,6750,850,.30,.55,.45,36,50,0,0,226,226,0,0),
 motte=(I4,83,85,10,7200,850,.48,.72,.15,36,50,0,0,236,238,0,0), selene=(I4,81,87.2,10.2,7900,780,.50,.76,.1,36,50,0,0,230,232,6200,0),
 levant=(I4,86,86,9.2,6500,750,.28,.55,.4,36,48,0,0,222,222,0,0), zett=(I4,81,86.4,9.0,6600,820,.20,.28,.2,34,54,.6,5.0,216,214,0,0),
 tyrann=(V6,86.7,75,10,6600,720,.26,.50,.4,34,52,0,0,226,226,0,0), vektor=(I4,89.5,99,9.6,6300,700,.30,.55,.35,38,52,0,0,224,224,0,0),
 raska=(I4,86,86,11,8100,780,.52,.80,.06,40,56,0,0,234,236,5900,0), kite=(I4,87.5,100,9.5,6600,750,.32,.6,.5,38,54,0,0,226,226,0,0),
 tegra=(I4,81,87.2,11.1,8500,850,.56,.82,.05,38,54,0,0,236,238,5750,0), boxer=(BOX,99.5,79,8.2,6800,760,.62,.62,1.0,40,60,.8,6.4,232,228,0,0),
 umbra=(I4,85,88,8.8,7100,780,.24,.34,.25,38,62,1.0,6.6,236,232,0,0), sol=(I4,87,84,11,9000,850,.55,.84,.04,40,58,0,0,240,242,6000,0),
 kreisel=(ROT,99,85,9,8200,820,.34,.50,.1,50,66,.65,8.0,0,0,0,1), zephyr=(V6,95.5,81.4,10.3,6800,680,.34,.62,.55,40,60,0,0,238,238,0,0),
 aeon=(I6,86,86,8.5,7000,700,.26,.36,.08,38,66,.85,5.2,234,232,0,0), kuro=(I6,86,73.7,8.5,8200,950,.24,.34,.05,38,68,.9,5.0,240,238,0,0))
def par(k):
    b,bo,hu,cr,red,idl,l0,l1,un,dp,dm,tu,ta,ed,idu,cam,rot=A[k]; ang,pr,gr,nP,nG=b; f=lambda x:list(x)+[0]*(6-len(x))
    return [k,len(ang),bo/1e3,hu/1e3,cr,red,idl,*f(ang),*f(pr),*f(gr),nP,nG,l0,l1,un,dp/1e3,dm/1e3,tu,ta,ed,idu,cam,rot]
def lauf(k,rpm,last,st,sek,kn=0):
    n=f'{O}/{k}_{int(rpm)}_{last}_{st}_{kn}'; r=subprocess.run([f'{O}/motor_sim',*map(str,par(k)),*map(str,[rpm,last,st,sek,kn]),n+'.a',n+'.i'],capture_output=True,text=True)
    if r.returncode: sys.exit(r.stderr)
    else: print(r.stdout.strip(),flush=True)
    o=[]
    for e in 'ai':
        d=np.fromfile(n+'.'+e); os.remove(n+'.'+e); o.append((d[2:],int(d[1])))
    return o
def dez(x,kreis=True):
    """88,2 -> 22,05 kHz, periodisch"""
    N=len(x); X=np.fft.rfft(x); M=int(round(N/4)); f=np.fft.rfftfreq(N,1/FS); X=X*(1-np.clip((f-9300)/1400,0,1))*(f/(f+18)); return np.fft.irfft(X[:M//2+1],M)*M/N
def stufen(k):
    red,idl,cam=A[k][4],A[k][5],A[k][15]; s=[red*.26,red*.40,red*.56,red*.76,red*.98]
    if cam: s=[red*.26,red*.42,cam-80,cam+80,red*.98]
    return s
if __name__=='__main__':
    ks=sys.argv[2:] or list(A); jobs=[]
    for k in ks:
        for st in (0,1):
            jobs+=[(k,A[k][5],2,st,.42),*[(k,r,1,st,.26) for r in stufen(k)],*[(k,A[k][4]*q,0,st,.22) for q in (.38,.8)]]
    kn=[('umbra',3000,0,1,.4,i) for i in range(1,8)] if not sys.argv[2:] else []
    with ThreadPoolExecutor(2) as ex: res=list(ex.map(lambda j:lauf(*j),jobs+kn))
    np.save(O+'/roh.npy',np.array([(j,[(dez(x),n) for x,n in r]) for j,r in zip(jobs+kn,res)],dtype=object),allow_pickle=True)
    if not sys.argv[2:]: import motor_pack; motor_pack.main(O)
