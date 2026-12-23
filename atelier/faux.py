import json,re,sys
for n in sys.argv[1:]:
    V=f'v/{n}'; t=.12; M=[]
    for k,x in json.load(open(V+'/script.json')):
        s=t; W=[]
        for w in [re.sub(r'[.,?!:]+$','',w) for w in x.split() if re.search(r'\w',w)]: W.append([w,round(t+.02,3)]); t+=.12+.035*len(w)
        M.append(dict(k=k,text=x,s=round(s,3),e=round(t,3),words=W,w=[])); t+=.15
    json.dump(M,open(V+'/scenes/meta.json','w'),ensure_ascii=False)
