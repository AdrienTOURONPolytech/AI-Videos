"""Banque de bruitages, tous synthétisés. SON[nom](durée ou 0) -> onde mono à 44,1 kHz, crête autour de 0,4."""
import numpy as np
from scipy.signal import butter,sosfilt
sr=44100; rng=np.random.default_rng(3); T=lambda d:np.arange(int(d*sr))/sr; f=lambda n:440*2**((n-69)/12); sin=np.sin; PI=np.pi
def noise(d,lo,hi): return sosfilt(butter(2,[lo,min(hi,20000)],'band',fs=sr,output='sos'),rng.standard_normal(int(d*sr)))
def passe(y,lo,hi): return sosfilt(butter(2,[lo,hi],'band',fs=sr,output='sos'),y)
def norm(x,g=.4): return x/max(1e-9,np.abs(x).max())*g
def env(d,a=.02,r=.1): x=T(d); return np.minimum(1,np.minimum(x/a,np.maximum(0,d-x)/r))
def ph(fr): return 2*PI*np.cumsum(fr)/sr
def suite(*L):
    """[(instant, onde, gain)] mis bout à bout"""
    n=max(int(t*sr)+len(x) for t,x,*_ in L); y=np.zeros(n)
    for t,x,*g in L: i=int(t*sr); y[i:i+len(x)]+=x*(g[0] if g else 1)
    return y
def trompe(n,d,b=1.6): return np.tanh(b*sum(sin(2*PI*f(n)*k*T(d)+.12*sin(2*PI*5.5*T(d)))/k**.8 for k in range(1,7))/2)*env(d,.025,.06)
def clap(): return noise(.14,900,4500)*np.exp(-T(.14)*28)
def choc(f0,k,d=.3): x=T(d); return sin(2*PI*f0*x)*np.exp(-x*k)
def voix(b,d,o=1.0): x=T(d); return np.tanh(2*sin(ph(b*o*(1+.02*sin(2*PI*6*x)))))   # petite voix de personnage
def coups(n,pas,mk,jit=0): return suite(*[(i*pas+(rng.uniform(0,jit) if jit else 0),mk(i)) for i in range(n)])
def boum(d=0): x=T(.3); return sin(2*PI*70*x)*np.exp(-x*16)+.5*np.pad(clap(),(0,len(x)-len(clap())))
def ding(d=0,n=88): x=T(.7); return .3*(sin(2*PI*f(n)*x)+.5*sin(2*PI*f(n+7)*x))*np.exp(-x*7)
def foule(d=0):
    d=d or 1.5; y=np.zeros(int(d*sr))
    for _ in range(26): c=rng.uniform(280,1100); y+=noise(d,c*.93,c*1.07)*(.55+.45*sin(2*PI*rng.uniform(1.5,4)*T(d)+rng.uniform(0,6)))
    return norm(y,.45)*np.minimum(1,np.minimum(T(d)*5,(d-T(d))*5))
def cris(d,a,b,n=14):   # foule qui crie : hauteurs qui montent (hourra) ou descendent (hou)
    y=np.zeros(int(d*sr)); x=T(d)
    for _ in range(n): c=rng.uniform(180,420); q=np.tanh(2*sin(ph(c*(a+(b-a)*x/d)*(1+.02*sin(2*PI*rng.uniform(4,7)*x+rng.uniform(0,6)))))); y+=q*rng.uniform(.4,1)
    return norm(passe(y,350,2600)+.5*norm(foule(d),np.abs(y).max()*.4),.42)*env(d,.12,.3)
def applaud(d=0):
    d=d or 1.5; y=np.zeros(int(d*sr)+sr); c=clap()
    for _ in range(int(d*110)): i=int(rng.uniform(0,d)*sr); y[i:i+len(c)]+=c*rng.uniform(.3,1)
    return norm(y[:int(d*sr)],.4)*np.minimum(1,np.minimum(T(d)*6,(d-T(d))*6))
def grond(d=0): x=T(1.6); return norm(noise(1.6,40,220)*np.exp(-x*2.2),.9)
def explosion(d=0): x=T(1.6); return norm(noise(1.6,30,900)*np.exp(-x*3.5)+3*sin(ph(90*np.exp(-x*3)+32))*np.exp(-x*3),.85)
def eau(d=0): d=d or 1; x=T(d); return norm(noise(d,500,6000),.22)*np.minimum(1,np.minimum(x*8,(d-x)*6))
def glisse(a,b,d): x=T(d); return sin(ph(np.linspace(a,b,len(x))))*np.minimum(1,np.minimum(x*40,(d-x)*20))
def galop(d=0):
    d=d or 1.4; k=lambda i:passe(rng.standard_normal(int(.05*sr))*np.exp(-T(.05)*90),300,1800); return norm(suite(*[(b*.42+o,k(0),g) for b in range(int(d/.42)+1) for o,g in((0,1),(.11,.7),(.22,.9))]),.35)
def mitraille(d=0): n=max(3,int((d or .7)/.09)); return norm(coups(n,.09,lambda i:noise(.3,120,3500)*np.exp(-T(.3)*17)),.4)
def pas(d=0): return norm(coups(max(2,int((d or 1.2)/.3)),.3,lambda i:passe(rng.standard_normal(int(.09*sr))*np.exp(-T(.09)*45),120,900)*(1 if i%2 else .8)),.35)
def fanfare(d=0): return norm(suite(*[(s,sum(trompe(n+k,l) for k in(0,4,7))) for s,n,l in((0,67,.12),(.14,67,.12),(.28,67,.12),(.42,72,.75))]),.4)
def tada(d=0): return norm(suite((0,sum(trompe(60+k,.14) for k in(0,4,7,12))),(.17,sum(trompe(65+k,.9) for k in(0,4,7,12)))),.42)
def cat(*L): return np.concatenate(L)
def silence(d): return np.zeros(int(d*sr))
def oiseaux(d=0):
    d=d or 1.6; return norm(suite(*[(rng.uniform(0,d-.3),glisse(rng.uniform(2600,3600),rng.uniform(3200,4800),.07),1) for _ in range(int(d*7))],(d-.01,silence(.01))),.16)
def moteur(d=0): d=d or 1.5; x=T(d); return np.tanh(2*sin(2*PI*(62+6*sin(x*5))*x))*np.minimum(1,np.minimum(x*5,(d-x)*5))*.2
def vent(d=0): d=d or 2; x=T(d); return norm(noise(d,250,900)*(.6+.4*sin(2*PI*.6*x)),.3)*env(d,.4,.4)
def grelots(d=0): return norm(coups(max(2,int((d or 1.2)*7)),1/7,lambda i:sum(sin(2*PI*h*T(.16)) for h in(4300,5200,6700))*np.exp(-T(.16)*26)*(1 if i%2==0 else .6)),.22)
def ressort(d=0): x=T(.55); return norm(sin(ph(180+260*np.abs(sin(2*PI*9*x))*np.exp(-x*4)))*np.exp(-x*5),.35)
def orage(d=0): x=T(2.2); return norm(noise(2.2,30,300)*np.exp(-x*1.6)*(1+.6*sin(2*PI*3.1*x)),.7)
def train(d=0): x=T(.9); return norm(sum(np.tanh(1.5*sin(2*PI*h*x)) for h in(311,370,466,554))*env(.9,.05,.25),.32)
def vapeur(d=0): n=max(4,int((d or 1.6)/.2)); return norm(coups(n,.2,lambda i:noise(.16,400,5000)*np.exp(-T(.16)*18)*(1 if i%4==0 else .55)),.32)
def sirene(d=0): d=d or 1.5; x=T(d); return sin(ph(np.where((x*2)%2<1,435,580)))*env(d,.1,.2)*.18
def scratch(d=0): x=T(.45); return norm(passe(np.tanh(3*sin(ph(900*np.exp(-x*6)+80)))+.6*rng.standard_normal(len(x))*np.exp(-x*6),200,5000)*env(.45,.005,.12),.4)
def frein(d=0): d=d or .8; x=T(d); return norm(sin(ph(2100-500*x/d+60*sin(2*PI*31*x)))+.5*noise(d,1500,5000),.24)*env(d,.03,.15)
def accident(d=0): return norm(suite((0,boum(),1.2),(.02,noise(.5,300,7000)*np.exp(-T(.5)*8),.5),*[(rng.uniform(.05,.6),sin(2*PI*rng.uniform(900,4200)*T(.2))*np.exp(-T(.2)*22),.25) for _ in range(14)]),.6)
def machine(d=0): return norm(coups(max(3,int((d or .9)*11)),1/11,lambda i:noise(.03,1500,6000)*np.exp(-T(.03)*150),.03),.35)
def tambour(d=0): d=d or 1.2; n=int(d*22); return norm(coups(n,1/22,lambda i:noise(.06,250,4500)*np.exp(-T(.06)*40)*(.35+.65*i/n)),.4)
def gong(d=0): x=T(2.4); return norm(sum(a*sin(2*PI*h*x*(1+.004*np.exp(-x*3)))*np.exp(-x*k) for h,a,k in((98,1,1.2),(147,.7,1.4),(233,.6,1.9),(371,.5,2.6),(560,.35,3.4))),.5)
def violon(d=0): d=d or 2; x=T(d); return norm(sum(sin(ph(h*(1+.006*sin(2*PI*5.5*x))))/k for k,h in((1,440),(2,880),(3,1320),(1.2,523),(1.2,659))),.24)*env(d,.3,.4)
def drame(d=0): return norm(suite((0,sum(trompe(43+k,.16,2.2) for k in(0,12))),(.2,sum(trompe(43+k,.16,2.2) for k in(0,12))),(.4,sum(trompe(43+k,.16,2.2) for k in(0,12))),(.6,sum(trompe(39+k,1.1,2.2) for k in(0,12)))),.45)   # pom pom pom pooom
SON=dict(boum=boum,ding=ding,foule=foule,applaud=applaud,grond=grond,eau=eau,explosion=explosion,galop=galop,mitraille=mitraille,pas=pas,fanfare=fanfare,tada=tada,oiseaux=oiseaux,moteur=moteur,vent=vent,grelots=grelots,ressort=ressort,orage=orage,train=train,vapeur=vapeur,sirene=sirene,scratch=scratch,frein=frein,accident=accident,machine=machine,tambour=tambour,gong=gong,violon=violon,drame=drame,
 plouf=lambda d:norm(noise(.6,300,3500)*np.exp(-T(.6)*8),.6), alarme=lambda d:(lambda x:sin(ph(np.where((x*2)%2<1,435,580)))*np.minimum(1,np.minimum(x*6,((d or 1.5)-x)*4))*.16)(T(d or 1.5)),
 verre=lambda d:sum(sin(2*PI*q*T(.7)+q)*np.exp(-T(.7)*r) for q,r in((2300,9),(3170,12),(4210,15),(5300,18)))*.09+.4*np.pad(clap(),(0,int(.7*sr)-len(clap()))),
 bip=lambda d:sin(2*PI*1250*T(.16))*np.minimum(1,np.minimum(T(.16)*200,(.16-T(.16))*60))*.3, non=lambda d:np.tanh(3*sin(2*PI*150*T(.42)))*np.minimum(1,(.42-T(.42))*20)*.25,
 oui=lambda d:cat(ding(0,84)[:int(.11*sr)],ding(0,91)), pop=lambda d:glisse(350,1100,.09)*.45, monte=lambda d:glisse(280,1300,d or .6)*.2, tombe=lambda d:glisse(1100,180,d or .6)*.25,
 klaxon=lambda d:np.tanh(2*(sin(2*PI*400*T(d or .5))+sin(2*PI*505*T(d or .5))))*np.minimum(1,((d or .5)-T(d or .5))*20)*.15,
 tic=lambda d:noise(.05,6000,12000)*np.exp(-T(.05)*80)*1.2, tac=lambda d:clap()*.8, sonne=lambda d:cat(*[(sin(2*PI*1000*T(.05))+sin(2*PI*1300*T(.05)))*.12]*12),
 meuh=lambda d:np.tanh(3*sin(ph(150+35*sin(PI*T(.9)/.9))))*sin(PI*T(.9)/.9)*.25,
 triste=lambda d:cat(*[np.tanh(2*sin(2*PI*f(n)*T(l)+.3*sin(2*PI*5.5*T(l))))*np.exp(-T(l)*1.5)*np.minimum(1,T(l)*50) for n,l in((58,.26),(57,.26),(56,.26),(55,.7))])*.17,
 rire=lambda d:cat(*[cat(np.tanh(2*sin(ph(np.linspace(330,240,int(.09*sr)))))*sin(PI*T(.09)/.09),silence(.05)) for _ in range(7)])*.2,
 coup=lambda d:boum()*.8, helico=lambda d:norm(noise(d or 2,60,900)*(sin(2*PI*11*T(d or 2))>0),.35)*env(d or 2,.4,.3),
 cloche=lambda d:sum(sin(2*PI*440*k*T(1.5))*np.exp(-T(1.5)*(2+k)) for k in(1,2.4,3.9))*.18,
 # nouveaux
 canon=lambda d:norm(noise(.9,30,1200)*np.exp(-T(.9)*6)+2*sin(ph(120*np.exp(-T(.9)*9)+38))*np.exp(-T(.9)*5),.8), tir=lambda d:norm(noise(.35,120,3500)*np.exp(-T(.35)*16),.4),
 sifflet=lambda d:sin(ph(2700+130*np.sign(sin(2*PI*32*T(d or .45)))))*env(d or .45,.01,.06)*.25, toctoc=lambda d:norm(coups(3,.17,lambda i:choc(190,38,.12)+.4*choc(620,60,.12)),.5),
 porte=lambda d:norm(noise(.35,50,700)*np.exp(-T(.35)*14)+1.4*choc(75,14,.35),.6), clavier=machine, photo=lambda d:norm(suite((0,noise(.03,2000,9000)),(.07,noise(.05,1500,8000)*np.exp(-T(.05)*50))),.35),
 caisse=lambda d:norm(suite((0,noise(.05,1500,7000),.6),(.07,sum(sin(2*PI*h*T(.8))*np.exp(-T(.8)*6) for h in(2093,2637,3136)),.5),(.12,sum(sin(2*PI*h*T(.8))*np.exp(-T(.8)*6) for h in(2637,3136,4186)),.5)),.35),
 monnaie=lambda d:norm(suite(*[(rng.uniform(0,.5),sin(2*PI*rng.uniform(2600,5200)*T(.18))*np.exp(-T(.18)*24)) for _ in range(12)]),.28), telephone=lambda d:cat(*[(sin(2*PI*(1400 if i%2 else 1120)*T(.045)))*.2 for i in range(16)]),
 notif=lambda d:norm(suite((0,sin(2*PI*1175*T(.25))*np.exp(-T(.25)*12)),(.09,sin(2*PI*1760*T(.4))*np.exp(-T(.4)*9))),.28), reveil=lambda d:cat(*[cat(sin(2*PI*2050*T(.06))*.2,silence(.045)) for _ in range(9)]),
 horloge=lambda d:norm(coups(max(2,int((d or 2)/.5)),.5,lambda i:sin(2*PI*(2300 if i%2 else 1900)*T(.03))*np.exp(-T(.03)*150)),.2), chien=lambda d:norm(cat(*[cat(np.tanh(3*sin(ph(520-1500*T(.15))))*sin(PI*T(.15)/.15),silence(.09)) for _ in range(2)]),.32),
 chat=lambda d:norm(np.tanh(1.6*sin(ph(620+260*sin(PI*T(.7)/.7)**2)))*sin(PI*T(.7)/.7)**.7,.24), coq=lambda d:norm(cat(*[np.tanh(2*sin(ph(np.linspace(a,b,int(l*sr)))))*env(l,.02,.04) for a,b,l in((520,700,.14),(760,800,.12),(900,1000,.2),(1000,560,.5))]),.3),
 poule=lambda d:norm(cat(*[cat(np.tanh(2*sin(ph(np.linspace(520,430,int(.06*sr)))))*env(.06,.01,.02),silence(.07)) for _ in range(5)],np.tanh(2*sin(ph(np.linspace(520,860,int(.22*sr)))))*env(.22,.02,.08)),.26),
 mouton=lambda d:norm(np.tanh(2.5*sin(ph(330+22*np.sign(sin(2*PI*9*T(.8))))))*env(.8,.05,.2),.24), cochon=lambda d:norm(cat(*[cat(passe(np.tanh(4*sin(2*PI*95*T(.13)))*rng.uniform(.5,1,int(.13*sr)),150,1800)*env(.13,.02,.04),silence(.08)) for _ in range(3)]),.35),
 cheval=lambda d:norm(np.tanh(2*sin(ph((900-420*T(1.1)/1.1)*(1+.09*sin(2*PI*11*T(1.1))))))*env(1.1,.06,.3),.24), canard=lambda d:norm(cat(*[cat(np.tanh(3*sin(ph(420-900*T(.17))))*sin(PI*T(.17)/.17)*(1+.4*sin(2*PI*70*T(.17))),silence(.07)) for _ in range(3)]),.28),
 mouette=lambda d:norm(cat(*[np.tanh(2*sin(ph(np.linspace(1500,950,int(.24*sr)))))*env(.24,.03,.08) for _ in range(3)]),.2), mouche=lambda d:norm(np.tanh(3*sin(ph(215+30*sin(2*PI*1.7*T(d or 1.2)))))*(.5+.5*sin(2*PI*1.1*T(d or 1.2))),.12)*env(d or 1.2,.1,.2),
 grillon=lambda d:norm(coups(max(2,int((d or 1.8)/.45)),.45,lambda i:cat(*[cat(sin(2*PI*4300*T(.02))*env(.02,.004,.006),silence(.018)) for _ in range(4)])),.12), ours=lambda d:norm(passe(np.tanh(4*sin(ph(82+14*sin(2*PI*17*T(1)))))+.4*rng.standard_normal(int(sr)),60,900)*env(1.,.12,.35),.45),
 singe=lambda d:norm(cat(*[cat(np.tanh(2*sin(ph(np.linspace(420,900,int(.1*sr)))))*env(.1,.02,.03),silence(.05)) for _ in range(5)]),.26), lion=lambda d:norm(passe(np.tanh(5*sin(ph(120-45*T(1.3)/1.3+9*sin(2*PI*23*T(1.3)))))+.5*rng.standard_normal(int(1.3*sr)),70,1400)*env(1.3,.15,.5),.5),
 elephant=lambda d:norm(sum(np.tanh(2*sin(ph(h*(420+330*sin(PI*T(.9)/.9))))) for h in(1,1.5))*env(.9,.05,.2),.3), grenouille=lambda d:norm(cat(*[cat(passe(np.tanh(3*sin(2*PI*160*T(.2)))*(sin(2*PI*28*T(.2))>0),200,1600)*env(.2,.02,.05),silence(.1)) for _ in range(2)]),.3), oiseau=oiseaux,
 ronfle=lambda d:norm(cat(noise(1.,80,420)*(.5+.5*np.sign(sin(2*PI*27*T(1.))))*sin(PI*T(1.))**2,.35*noise(.6,900,3000)*sin(PI*T(.6)/.6)),.35), bebe=lambda d:norm(cat(*[np.tanh(1.8*sin(ph(480+140*sin(PI*T(.5)/.5)+16*sin(2*PI*7*T(.5)))))*env(.5,.06,.12) for _ in range(2)]),.26),
 pleurs=lambda d:norm(np.tanh(1.5*sin(ph(520-130*T(1.1)/1.1+28*sin(2*PI*6*T(1.1))))),.22)*env(1.1,.08,.3), eternue=lambda d:norm(cat(glisse(260,480,.28)*.5,noise(.35,700,6000)*np.exp(-T(.35)*9)),.4), souffle=lambda d:norm(noise(d or .8,300,2500)*sin(PI*T(d or .8)/(d or .8))**1.5,.2),
 hourra=lambda d:cris(d or 1.6,.9,1.35), hue=lambda d:cris(d or 1.5,1.05,.7), oh=lambda d:cris(d or .9,1.15,.95,10), epee=lambda d:norm(sum(sin(2*PI*h*T(.6)+h)*np.exp(-T(.6)*k) for h,k in((1870,7),(2930,9),(4410,11),(6120,16))),.3), fouet=lambda d:norm(suite((0,noise(.16,800,5000)*np.linspace(0,1,int(.16*sr))**3,.6),(.16,noise(.08,1500,12000)*np.exp(-T(.08)*60))),.4),
 magie=lambda d:norm(suite(*[(i*.05,sin(2*PI*f(76+n)*T(.5))*np.exp(-T(.5)*7),.8) for i,n in enumerate((0,4,7,12,16,19,24))]),.24), laser=lambda d:norm(np.tanh(2*sin(ph(2200*np.exp(-T(.3)*9)+180)))*env(.3,.003,.08),.22), robot=lambda d:cat(*[np.sign(sin(2*PI*h*T(.07)))*env(.07,.005,.01)*.12 for h in(620,880,520,990,740,1180)]), erreur=lambda d:cat(np.tanh(2*sin(2*PI*165*T(.16)))*env(.16)*.22,silence(.04),np.tanh(2*sin(2*PI*123*T(.34)))*env(.34)*.22),
 bulles=lambda d:norm(coups(max(3,int((d or 1.)*12)),1/12,lambda i:glisse(rng.uniform(300,700),rng.uniform(800,1500),.05),.04),.22), verse=lambda d:norm(noise(d or 1.,400,2600)*(.6+.4*sin(2*PI*13*T(d or 1.))),.2)*env(d or 1.,.08,.1), croque=lambda d:norm(coups(4,.13,lambda i:noise(.09,900,7000)*np.exp(-T(.09)*40)*(rng.random(int(.09*sr))>.6)),.4),
 aspire=lambda d:norm(np.tanh(2*sin(2*PI*180*T(d or 1.3)))*.4+noise(d or 1.3,400,4000)*.5,.2)*env(d or 1.3,.2,.2), marteau=lambda d:norm(coups(3,.28,lambda i:choc(900,40,.15)+noise(.15,1200,7000)*np.exp(-T(.15)*50)),.42), scie=lambda d:norm(cat(*[noise(.2,900,5000)*sin(PI*T(.2)/.2) for _ in range(4)]),.24), papier=lambda d:norm(noise(.35,2500,11000)*(.3+.7*rng.random(int(.35*sr)))*sin(PI*T(.35)/.35),.2),
 tampon=lambda d:norm(noise(.12,80,1600)*np.exp(-T(.12)*32)+1.3*choc(105,26,.12),.6), feu=lambda d:norm(noise(d or 1.6,700,6000)*(rng.random(int((d or 1.6)*sr))>.97)+.12*noise(d or 1.6,200,900),.2), pluie=lambda d:norm(noise(d or 1.8,1500,9000),.12)*env(d or 1.8,.3,.3), pet=lambda d:norm(passe(np.tanh(4*sin(ph(95-35*T(.5)/.5+14*sin(2*PI*9*T(.5)))))*(.6+.4*sin(2*PI*23*T(.5))),70,900)*env(.5,.02,.12),.35),
 avion=lambda d:norm(noise(d or 1.8,150,2200)*sin(PI*T(d or 1.8)/(d or 1.8))**2+.3*sin(ph(900-250*T(d or 1.8)))*sin(PI*T(d or 1.8)/(d or 1.8))**2,.32), fusee=lambda d:norm(noise(d or 1.8,40,1500)*np.minimum(1,T(d or 1.8)*2),.5)*env(d or 1.8,.2,.4), tracteur=lambda d:norm(coups(max(4,int((d or 1.5)*11)),1/11,lambda i:passe(np.tanh(3*choc(70,22,.09)),40,500)),.35),
 orgue=lambda d:norm(sum(sum(sin(2*PI*f(n)*k*T(1.6))/k for k in(1,2,3,4,6)) for n in(38,45,50,53,57))*env(1.6,.02,.5),.4), trinque=lambda d:norm(sum(sin(2*PI*h*T(.6))*np.exp(-T(.6)*k) for h,k in((2350,9),(3720,12),(5480,16))),.24), trombone=lambda d:SON['triste'](0), disque=scratch, gagne=lambda d:norm(suite(*[(i*.09,np.sign(sin(2*PI*f(n)*T(.12)))*env(.12,.004,.03)) for i,n in enumerate((72,76,79,84,79,84))]),.16),
 tapis=lambda d:pas(d), course=lambda d:norm(coups(max(4,int((d or 1.2)/.16)),.16,lambda i:passe(rng.standard_normal(int(.07*sr))*np.exp(-T(.07)*55),150,1300)),.32), ascenseur=lambda d:ding(0,76), camera=lambda d:SON['photo'](0))
if __name__=='__main__':
    for n,g in SON.items():
        for d in(0,.8): 
            y=np.asarray(g(d)); assert y.ndim==1 and len(y)>500 and np.isfinite(y).all(),n
        y=np.asarray(g(0)); print(f"{n}:{len(y)/sr:.1f}s/{np.abs(y).max():.2f}",end='  ')
    print('\n',len(SON),'bruitages')
