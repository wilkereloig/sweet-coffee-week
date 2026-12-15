"""Gera src/data/conteudo/depoimentosFala.js a partir da transcrição (large-v3)
com os cortes e as correções à mão de cada depoimento.
Uso: python gerar-fala.py transcricao-large-v3.json ../../src/data/conteudo/depoimentosFala.js"""
import json, sys
d=json.load(open(sys.argv[1],encoding='utf-8'))
# (corte inicial, último índice, primeiro índice, correções índice→palavra; '' apaga)
CFG={
 'casa-1190': (7.80, 43, None, {43:'E',47:'eu',32:'a',33:'duras',34:'penas,',40:'Sweet Coffee',61:'expectativas,',64:'tô finalizando'}),
 'jolie-cafe-patisserie': (0, 0, None, {14:'Sweet?',34:'acabado',45:'boa,'}),
 'mr-cupcake-confeitaria': (0, 0, 95, {50:'Sweet',72:'Sweet'}),
 'o-maestro-cafe': (1.80, 9, None, {9:'É',23:'Sweet',24:'Lovers',30:'Sweet',31:'Lover'}),
 'paneer-patisserie': (0, 0, None, {2:'Sweet',37:'docerias',38:'da',39:'cidade',40:'do'}),
}
out={}
for slug,(corte,ini,fim,fix) in CFG.items():
    ws=d[slug+'.mp4']
    lista=[]
    for i,(a,b,w) in enumerate(ws):
        if i<ini or (fim is not None and i>fim): continue
        w=fix.get(i,w.strip())
        if not w: continue
        lista.append([round(max(0,a-corte),2), w])
    out[slug]=lista
    print(slug,len(lista),' '.join(w for _,w in lista))
js=["/* Fala inteira de cada depoimento, transcrita do vídeo (faster-whisper large-v3,",
    "   revisada à mão) com o segundo em que cada palavra começa. Gerado por",
    "   scripts/depoimentos/gerar-fala.py; o vídeo mudou, gerar de novo. */",
    "export const FALA_DEPOIMENTOS = {"]
for slug,l in out.items():
    js.append(f"  '{slug}': {json.dumps(l, ensure_ascii=False, separators=(',', ':'))},")
js.append("}")
open(sys.argv[2],'w',encoding='utf-8',newline='\n').write('\n'.join(js)+'\n')
