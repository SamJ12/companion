# bigger pictures from two sides: python view.py out clip frames...
import sys,cairocffi as C,numpy as np
from fk import *
def big(id,out,fr,cw=170,ch=250,cols=10):
    q,p=load(id); W,P=fk(q,p); rows=-(-len(fr)//cols); s=C.ImageSurface(C.FORMAT_RGB24,cw*cols,ch*2*rows); g=C.Context(s); g.set_source_rgb(1,1,1); g.paint()
    for n,i in enumerate(fr):
        for v,a in enumerate((0,-90)):   # from the front (camera side), from her left
            ox,oy=(n%cols)*cw+cw/2,(n//cols)*2*ch+v*ch+ch-20; k=112; a_=np.radians(a)
            c0=P['hips'][0]*[1,0,1]+[0,0,0]
            def pr(u): u=u-c0; return ox+k*(u[0]*np.cos(a_)-u[2]*np.sin(a_)*1)*(-1 if v else -1)*(1 if v==0 else 1),oy-k*u[1]
            for b in BN:
                if PAR[b] is None: continue
                g.set_source_rgb(*((.85,.1,.1) if b.startswith('right') else (.1,.3,.85) if b.startswith('left') else (0,0,0))); g.set_line_width(3); g.move_to(*pr(P[PAR[b]][i])); g.line_to(*pr(P[b][i])); g.stroke()
            for s_,sg in(('left',1),('right',-1)):
                e=P[s_+'Hand'][i]; g.set_source_rgb(0,.6,.2); g.move_to(*pr(e)); g.line_to(*pr(e+W[s_+'Hand'][i].apply([sg*.17,0,0]))); g.stroke(); g.set_source_rgb(.9,.6,0); g.move_to(*pr(e)); g.line_to(*pr(e+W[s_+'Hand'][i].apply([0,-.09,0]))); g.stroke()
            h=P['head'][i]+W['head'][i].apply([0,.09,0]); x,y=pr(h); g.set_source_rgb(0,0,0); g.set_line_width(2); g.arc(x,y,12,0,7); g.stroke(); g.move_to(x,y); g.line_to(*pr(h+W['head'][i].apply([0,0,.2]))); g.stroke()
            g.move_to((n%cols)*cw+4,(n//cols)*2*ch+v*ch+13); g.show_text(f'{id} {i}  {i/30:.2f}s')
    s.write_to_png(out)
if __name__=='__main__': big(sys.argv[2],sys.argv[1],list(range(*map(int,sys.argv[3:6]))))
