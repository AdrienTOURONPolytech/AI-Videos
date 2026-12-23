import json,os
from pathlib import Path
P=[(K,T) for K,T in json.load(open(Path(os.path.abspath(__file__)).parents[1]/'textes.json'))]
