"""Paragraphes lus dans texte.txt : « clé | phrase », ligne vide entre paragraphes."""
import base
P=[]
for b in open('texte.txt').read().strip().split('\n\n'):
    L=[l.split('|',1) for l in b.strip().split('\n')]; P.append(([k.strip() for k,_ in L],[t.strip() for _,t in L]))
if __name__=='__main__':
    import json; json.dump([[k,t] for K,T in P for k,t in zip(K,T)],open('script.json','w'),ensure_ascii=False)
