import json,sys,itertools; sys.path.insert(0,'tools/text-to-motion'); import generate as g
R=json.load(open('tools/text-to-motion/reqs.json')); part=int(sys.argv[1]); m=g.load('/tmp/adapter','/tmp/kimodo'); out={}
cheer,dance,getup=R[0],R[1],R[2]
V=[[(dance,'',1,2),(dance,'',1,4),(dance,'',5,2),(dance,'',5,4)],
   [(dance,'A person quickly moves into a dance pose.',5,2),(dance,'A person dances.',5,3),(cheer,'',1,2),(cheer,'',5,2)],
   [(cheer,'',5,4),(getup,'',1,2),(getup,'',5,2),({**getup,'poses':getup['poses'][::-1]},'A person gets down on the floor.',5,2)]][part]
for i,(r,t,h,w) in enumerate(V):
    for sec in (2,): out[f"{r['id']}|{t}|hold{h}|w{w}"]=g.make(m,{**r,'prompt':t,'seconds':sec if r is not getup and 'getup' not in r['id'] else 3},hold=h,weight=w)
json.dump(out,open('/tmp/clip.json','w'))
