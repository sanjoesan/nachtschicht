import subprocess,os,re,sys
R=os.path.dirname(os.path.abspath(__file__)); S=os.path.join(R,'src')
rd=lambda n:open(os.path.join(S,n),encoding='utf8').read()
js=re.sub(r'/\*#include ([\w.-]+)\*/',lambda m:rd(m[1]),rd('spiel.js'))
r=subprocess.run(['npx','--yes','esbuild','--minify','--charset=utf8','--target=es2019','--log-level=warning'],input=js.encode(),stdout=subprocess.PIPE,check=True,cwd=R)
o=r.stdout.decode().strip().replace('</script','<\\/script')
out=sys.argv[1] if len(sys.argv)>1 else os.path.join(R,'index.html')
open(out,'w',encoding='utf8').write(rd('kopf.html')+o+'</script></body></html>\n')
print(out,os.path.getsize(out)//1024,'KB')
