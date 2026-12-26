# Asks the app's NVIDIA engine (Text to Motion, on GitHub) for a move through key poses; the clip arrives on the branch `motions`.
# python3 ask.py mfphero3 3
import json,sys,subprocess
from keys import *
def ask(id,prompt,sec,seed,scene=SCENE):
    ks=[]
    for t,k in scene:
        q,p=pose(**k); ks.append({'t':t,'p':[round(float(x),4) for x in p],'q':{b:[round(float(x),4) for x in q[b]] for b in BN}})
    r=json.dumps({'id':id,'prompt':prompt,'seconds':sec,'seed':seed,'keys':ks},separators=(',',':'))
    print(id,len(r),subprocess.run(['gh','workflow','run','text-to-motion.yml','-R','SamJ12/companion','--ref','main','-f','request='+r],capture_output=True,text=True))
if __name__=='__main__': ask(sys.argv[1],'A strong person reaches out, holds something heavy high with one hand, then turns with the whole body and hurls it away with a powerful swing.',5.75,int(sys.argv[2]))
