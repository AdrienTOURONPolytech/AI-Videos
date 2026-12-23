"""Accélère la voix sur processeur, sans changer le modèle : poids recopiés en mémoire continue, mémoire d'attention écrite sur place et lue sur sa seule partie utile."""
import torch,torch.nn.functional as F
from moshi.modules import transformer as TR
_orig=TR.StreamingMultiheadAttention.forward
def _forward(self,query,key,value):
    st=self._streaming_state; B,T=query.shape[:2]
    if st is None or T!=1 or self.kv_repeat!=1: return _orig(self,query,key,value)
    H=self.num_heads
    if self.cross_attention:
        w=self.in_projs[0].weight; q=F.linear(query,w[:w.shape[0]//3]).view(B,1,H,-1).transpose(1,2); k,v=self._get_cross_attention(key,value)
        return F.linear(F.scaled_dot_product_attention(q,k,v).transpose(1,2).reshape(B,1,-1),self.out_projs[0].weight)
    p=st.offset_cpu; i=0 if len(self.in_projs)==1 else (self.weights_per_step_schedule[p] if self.weights_per_step_schedule is not None else p)
    c=st.kv_cache.cache; assert p<c.shape[3],'texte trop long pour la mémoire'
    x=F.linear(query,self.in_projs[i].weight).view(B,1,3,H,-1); q,k,v=(x[:,:,j].transpose(1,2) for j in range(3))
    if self.rope: q,k=self.rope(q,k,st.offset,time_before_heads=False)
    c[0][:,:,p:p+1]=k; c[1][:,:,p:p+1]=v
    x=F.scaled_dot_product_attention(q,c[0][:,:,:p+1],c[1][:,:,:p+1])
    st.offset+=1; st.offset_cpu+=1
    return F.linear(x.transpose(1,2).reshape(B,1,-1),self.out_projs[i].weight)
def accelere(m):
    TR.StreamingMultiheadAttention.forward=_forward
    for x in list(m.lm.parameters()): x.data=x.data.clone(memory_format=torch.contiguous_format)
    return m
