# Fotos do pódio do Sweet Awards, por edição, marca e item (22/12/2026).
#
# Regra (Wilker): a foto mostra o que venceu. Doce, Salgado e Bebida usam a foto
# do item; as outras categorias, o combo da casa naquela edição. Marca sem foto
# confirmada fica de fora (o card mostra a logo): nunca a foto de outra casa.
#
# Lê scripts/awards-fotos.json:
#   { "<code>": { "<marca>|<item>": ["<arquivo>", cx, cy, zoom] } }
#   <arquivo> começa com "/images/…" (já publicado) ou é relativo a
#   acervo-bruto/EDIÇÕES DO FESTIVAL. cx, cy = centro do recorte (0 a 1);
#   zoom = parte do maior recorte 5:4 possível (1 = o maior).
# Escreve public/images/awards-podio/<code>/<marca>-<item>-{480,960}.webp e
# src/data/awardsFotos.js. A Cartoon tem as próprias (images/awards-2026-2).
#
# Uso: python scripts/awards-fotos.py   (acervo-bruto/ não vai para o git)
import json, os, re, sys, unicodedata
from concurrent.futures import ProcessPoolExecutor
from PIL import Image, ImageOps

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ACERVO = os.path.join(RAIZ, 'acervo-bruto', 'EDIÇÕES DO FESTIVAL')
R = 1.25


def slug(nome):
    s = unicodedata.normalize('NFKD', nome).encode('ascii', 'ignore').decode().lower().replace("'", '')
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')


def recortar(t):
    code, chave, (arquivo, cx, cy, zoom) = t
    marca, item = chave.split('|')
    pasta = os.path.join(RAIZ, 'public', 'images', 'awards-podio', code)
    origem = os.path.join(RAIZ, 'public', arquivo.lstrip('/')) if arquivo.startswith('/images/') else os.path.join(ACERVO, arquivo)
    im = ImageOps.exif_transpose(Image.open(origem)).convert('RGB')
    w, h = im.size
    lw = min(w, h * R) * zoom
    lh = lw / R
    x = min(max(cx * w - lw / 2, 0), w - lw)
    y = min(max(cy * h - lh / 2, 0), h - lh)
    im = im.crop((round(x), round(y), round(x + lw), round(y + lh)))
    nome = f'{slug(marca)}-{item}'
    for larg in (960, 480):
        im.resize((larg, round(larg / R)), Image.LANCZOS).save(os.path.join(pasta, f'{nome}-{larg}.webp'), 'WEBP', quality=78, method=6)
    return code, chave, f'/images/awards-podio/{code}/{nome}'


if __name__ == '__main__':
    # Argumentos opcionais: só as fotos que contêm um destes textos ("2025 Marlon").
    escolha = json.load(open(os.path.join(RAIZ, 'scripts', 'awards-fotos.json'), encoding='utf-8'))
    tarefas = [(c, k, v) for c, fotos in escolha.items() for k, v in fotos.items()]
    saida = {c: {k: f"/images/awards-podio/{c}/{slug(k.split('|')[0])}-{k.split('|')[1]}" for k in f} for c, f in escolha.items()}
    for c in escolha:
        os.makedirs(os.path.join(RAIZ, 'public', 'images', 'awards-podio', c), exist_ok=True)
    if sys.argv[1:]:
        tarefas = [t for t in tarefas if any(a in f'{t[0]} {t[1]}' for a in sys.argv[1:])]
    with ProcessPoolExecutor(4) as pool:
        feitas = list(pool.map(recortar, tarefas))
    with open(os.path.join(RAIZ, 'src', 'data', 'awardsFotos.js'), 'w', encoding='utf-8', newline='\n') as f:
        f.write('// GERADO por scripts/awards-fotos.py a partir de scripts/awards-fotos.json. Não editar à mão.\n')
        f.write("// '<marca>|<item>' → caminho sem a largura (-480.webp e -960.webp, 5:4).\n")
        f.write('export const AWARDS_FOTOS = ' + json.dumps(saida, ensure_ascii=False, indent=2) + '\n')
    print(len(feitas), 'fotos;', {k: len(v) for k, v in saida.items()})
