import json,os,re
f=os.listdir('/input')[0]
c=json.load(open('/input/'+f))
N=c['name'];M=c['mood']
w=lambda s:re.findall(r'\w+',s)
u=[w(h[6:]) for h in c['history'] if h.startswith('user: ')]
m={x.lower() for x in w(c['message']) if len(x)>2}
n=[]
for l in u:
    if {x.lower() for x in l if len(x)>2}&m:
        for x in l:
            if x[0].isupper() and x!='I' and x not in n and x not in w(N):n.append(x)
y={'happy':'yay','sad':'sorry','tired':'nap','anxious':'breathe','angry':'rant','excited':'hype','lonely':'friend','bored':'quest'}[M]
q=' '.join(n)
a=f'{N}, {y} {q}'.strip()
p=[w(h[11:]) for h in c['history'] if h.startswith('companion: ')]
if p and [x.lower() for x in w(a)]==[x.lower() for x in p[-1]]:a=f'{y}, {N} {q}'.strip()
r=[]
for x in w(c['message']):
    if x[0].isupper() and x!='I' and x not in r:r.append(x)
open('/output/'+f[:-3]+'.out','w').write(json.dumps({'reply':a,'remember':r},ensure_ascii=False))
