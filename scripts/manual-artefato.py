"""Prepara a cópia do manual da marca que vai para o artefato (Claude).
Troca os caminhos absolutos por relativos, copia as imagens que o manual usa e lista
em pub.json só o que mudou desde a última vez. Uso: python scripts/manual-artefato.py
"""
import io, re, os, shutil, json, hashlib, sys
import tempfile
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))).replace("\\", "/")
S = os.path.join(tempfile.gettempdir(), "scw_manual_pub").replace("\\", "/")
M = R + "/docs/manual-marca"
rd = lambda p: io.open(p, encoding='utf-8').read()
def h(p): return hashlib.md5(open(p,'rb').read()).hexdigest() if os.path.exists(p) else None
antes = {os.path.relpath(os.path.join(d,f), S).replace('\\','/'): h(os.path.join(d,f)) for d,_,fs in os.walk(S) for f in fs}
def wr(rel, s): io.open(S+'/'+rel, 'w', encoding='utf-8', newline='\n').write(s)
def caminhos(s): return s.replace('/docs/manual-marca/logos/', 'logos/').replace('"/images/', '"images/').replace("'/images/", "'images/").replace('(/images/', '(images/')
s = rd(M+'/index.html')
s = s.replace('<link rel="stylesheet" href="/src/styles/fonts-nexa-slab.css">', '<link rel="stylesheet" href="fontes.css">')
s = s.replace('href="/docs/manual-marca/oficial/tokens.css"', 'href="tokens.css"')
s = s.replace('<link rel="stylesheet" href="/docs/manual-marca/oficial/manual.css">', '<link rel="stylesheet" href="manual.css">\n<meta name="claude:search" content="Manual da marca Sweet & Coffee Week: essência, voz, logo, cor, tipografia, grade, ícones, botões, foto, movimento, números, blocos e páginas do site">')
s = re.sub(r'<p class="arquivos">.*?</p>\r?\n', '', s)
s = caminhos(s)
for a in ('oficial/manual.js','scw-forma.js','mascote.js','icones.js'):
    s = s.replace('/docs/manual-marca/'+a, a.split('/')[-1])
resto = re.findall(r'["\'(](/(?:docs|src|images)/[^"\')]*)', s)
wr('index.html', s)
js = caminhos(rd(M+'/oficial/manual.js')); wr('manual.js', js)
resto += re.findall(r'["\'(`](/(?:docs|src|images)/[^"\')`]*)', js)
css = caminhos(rd(M+'/oficial/manual.css')); wr('manual.css', css)
wr('tokens.css', rd(M+'/oficial/tokens.css'))
print('caminhos absolutos que sobraram:', resto)
# imagens
refs = set(re.findall(r'images/[A-Za-z0-9_./-]+\.(?:webp|svg|png|jpg)', s + js + css))
for n in re.findall(r"'([a-z0-9-]+-(?:combo|doce|salgado|bebida))'", js): refs.add(f'images/awards-2026-2/{n}-960.webp')
i = js.find('const CASAS'); bloco = js[i:js.find('\n', i)]
for n in set(re.findall(r"\['([a-z0-9-]+)',", bloco)) | {m for m in re.findall(r", '([a-z0-9-]+)'\]", js) if os.path.exists(f'{R}/public/images/awards-2026-2/logos/{m}.webp')}: refs.add(f'images/awards-2026-2/logos/{n}.webp')
falta = []
for r_ in sorted(refs):
    o = R + '/public/' + r_; d = S + '/' + r_
    if not os.path.exists(o): falta.append(r_); continue
    os.makedirs(os.path.dirname(d), exist_ok=True)
    if h(o) != h(d): shutil.copyfile(o, d)
print('FALTA:', falta)
mud = []
for d,_,fs in os.walk(S):
    for f in fs:
        rel = os.path.relpath(os.path.join(d,f), S).replace('\\','/')
        if rel in ('files.json','pub.json'): continue
        if antes.get(rel) != h(os.path.join(d,f)): mud.append(rel)
json.dump([{"as": m, "path": S+'/'+m} for m in sorted(mud)], open(S+'/pub.json','w'), ensure_ascii=False)
print(len(mud), 'arquivos a publicar;', sum(os.path.getsize(S+'/'+m) for m in mud)//1024, 'KB')
print([m for m in mud if not m.startswith('images/')])
