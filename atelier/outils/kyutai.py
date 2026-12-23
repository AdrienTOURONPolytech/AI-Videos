"""Synthèse vocale Kyutai TTS 1.6B (français), sur processeur."""
import os; os.environ['NO_TORCH_COMPILE']='1'; os.environ['HF_HUB_OFFLINE']='1'
import time,json,torch,numpy as np,soundfile as sf,warnings; warnings.filterwarnings('ignore')
from pathlib import Path
from base import MODELES
from moshi.models.loaders import CheckpointInfo
from moshi.models.tts import TTSModel
def charge(temp=.6,threads=4,n_q=32,pad=0.):
    torch.set_num_threads(threads); K=MODELES/'kyutai'
    ci=CheckpointInfo.from_hf_repo('local',moshi_weights=K/'dsm_tts_1e68beda@240.safetensors',mimi_weights=K/'tokenizer-e351c8d8-checkpoint125.safetensors',tokenizer=K/'tokenizer_spm_8k_en_fr_audio.model',config_path=K/'config.json')
    m=TTSModel.from_checkpoint_info(ci,device='cpu',dtype=torch.bfloat16,n_q=n_q,temp=temp); m.padding_bonus=pad; return m
@torch.no_grad()
def dit(m,textes,voix,cfg=2.0,pad_between=1,seed=0):
    """renvoie [(audio 24 kHz, [(mot, seconde)])] pour chaque texte"""
    torch.manual_seed(seed); E=[m.prepare_script([t],padding_between=pad_between) for t in textes]
    A=[m.make_condition_attributes([Path(v)],cfg_coef=cfg) for v in (voix if isinstance(voix,list) else [voix]*len(textes))]
    r=m.generate(E,A)
    with m.mimi.streaming(len(E)): P=[torch.clip(m.mimi.decode(f[:,1:,:]),-1,1) for f in r.frames[m.delay_steps:]]
    fr=m.mimi.frame_rate; sr=m.mimi.sample_rate; P=torch.cat(P,-1)[:,0].float().numpy(); out=[]
    for i in range(len(E)):
        e=r.end_steps[i] or P.shape[1]//int(sr/fr); out.append((P[i,:int(e*sr/fr)],[(w,s/fr) for w,s in r.all_transcripts[i]]))
    return out,sr
