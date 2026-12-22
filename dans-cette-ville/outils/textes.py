"""Ce que dit la voix : 8 paragraphes, chacun = (clés des plans, phrases). None = phrase d'élan, enlevée au montage.
Mêmes mots que script.json, mais ponctués pour le jeu : « ! » et « ? » donnent l'intonation, <break time="0.4s"/> force une pause.
« mesure » reste en minuscule après une phrase française : avec une majuscule, la voix le prononce à l'anglaise."""
P=[
(['ville','manifestants','droitards'],["Dans cette ville, il y a deux types de personnes.","Les manifestants !","Et les droitards."]),
(['marche','crs','canape'],["Tous les samedis, les manifestants descendent dans la rue contre la vie chère !","Et tous les samedis, ils se font casser la gueule par les CRS !","Pendant ce temps, les droitards râlent depuis leur canapé."]),
(['pates','poubelle'],["Dix euros le paquet de pâtes ? Ça, ça va.","Mais une poubelle brûlée ? Là, c'est la fin de la civilisation !"]),
(['mamies','deputes','chute'],["Sauf qu'un samedi, tout le monde est descendu ! Même les mamies !","À l'Assemblée, les députés paniquent, et votent la censure !","Le gouvernement est tombé !"]),
(['melenchon','riches','hopital','milliardaire'],["Mélenchon arrive au pouvoir, et il se met au boulot !","<break time=\"0.4s\"/> mesure numéro un ! Il taxe les ultra-riches.","Résultat ? L'hôpital a rouvert !","Et le milliardaire ? Il est toujours milliardaire."]),
([None,'prix','beurre','smic','commerces'],["Et ce n'est pas fini.","<break time=\"0.4s\"/> mesure deux ! Il bloque les prix.","On peut acheter du beurre sans faire un crédit !","<break time=\"0.4s\"/> mesure trois ! Il augmente le SMIC.","Les gens dépensent, et les commerces sont pleins !"]),
([None,'retraite','petanque','cantine','epinards'],["Et ce n'est pas fini.","<break time=\"0.4s\"/> mesure quatre ! La retraite à soixante ans.","Papi joue à la pétanque, et son petit-fils a eu son poste !","<break time=\"0.4s\"/> mesure cinq ! La cantine gratuite.","Les enfants reprennent même des épinards !"]),
(['canards','pardon','pancarte','fin'],["La ville va tellement mieux que les CRS font traverser les canards !","Et un samedi, les droitards sont venus s'excuser.","On leur a donné une pancarte !","Maintenant, dans cette ville, tout le monde est de gauche !"]),
]
if __name__=='__main__':
    import base,json,re; S=dict(json.load(open('script.json'))); n=lambda t:re.sub(r"[^\w'’-]+",' ',re.sub(r'<[^>]*>',' ',t)).lower().split()
    assert [k for K,_ in P for k in K if k]==list(S); assert all(n(t)==n(S[k]) for K,T in P for k,t in zip(K,T) if k); print('mêmes mots que le script : ok')
