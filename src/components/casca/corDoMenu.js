/* O menu não tem caixa (Wilker, 25/12/2026): cada item lê a cor que está embaixo dele e escolhe a tinta
   que contrasta. Item sobre foto usa a cor média daquele pedaço da foto. Fundo pintado por um desenho, que o
   navegador não sabe ler, se declara no CSS da seção: `--sob-menu: #FDBB1A`. */
const CHOCO = '#3D1308', CREME = '#FEF0DD', AMARELO = '#FDBB1A', MAGENTA = '#F10767'

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const canal = (v) => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 }
const luz = ([r, g, b]) => 0.2126 * canal(r) + 0.7152 * canal(g) + 0.0722 * canal(b)
const contraste = (a, b) => { const [x, y] = [luz(a), luz(b)]; return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }

/** `fundo` em [r, g, b]; `pagina` = a cor da página do item. Devolve tinta (traço e nome), viva (corpo do ícone aceso) e traco. */
export function coresDoItem(fundo, pagina) {
  const tinta = contraste(hex(CREME), fundo) >= contraste(hex(CHOCO), fundo) * 0.95 ? CREME : CHOCO
  const viva = [pagina, AMARELO, MAGENTA, CREME, CHOCO].find((c) => c !== tinta && contraste(hex(c), fundo) >= 2.2 && contraste(hex(c), hex(tinta)) >= 1.4) || tinta
  return { tinta, viva, traco: contraste(hex(viva), fundo) >= 3 ? viva : tinta }
}

const LADO = 24, mapas = new Map()
const lapis = () => { const c = document.createElement('canvas'); c.width = c.height = LADO; return c.getContext('2d', { willReadFrequently: true }) }
let folha
/* A foto inteira reduzida a 24 x 24 pontos, uma vez só; daí sai a cor de qualquer pedaço. Desenho animado se lê na hora. */
function corDaImagem(el, x, y) {
  const r = el.getBoundingClientRect(), W = el.naturalWidth || el.width, H = el.naturalHeight || el.height
  if (!W || !H || !r.width) return null
  try {
    let dados = mapas.get(el.currentSrc)
    if (!dados) {
      const p = (folha ||= lapis()); p.clearRect(0, 0, LADO, LADO); p.drawImage(el, 0, 0, LADO, LADO)
      dados = p.getImageData(0, 0, LADO, LADO).data
      if (el.currentSrc) mapas.set(el.currentSrc, dados)
    }
    const k = Math.max(r.width / W, r.height / H) // object-fit: cover, centrada
    const u = ((x - r.x - r.width / 2) / (W * k) + 0.5) * LADO, v = ((y - r.y - r.height / 2) / (H * k) + 0.5) * LADO
    const i = (Math.max(0, Math.min(LADO - 1, Math.floor(v))) * LADO + Math.max(0, Math.min(LADO - 1, Math.floor(u)))) * 4
    return dados[i + 3] > 200 ? [dados[i], dados[i + 1], dados[i + 2]] : null
  } catch { return null } // foto de outro endereço: o navegador não deixa ler
}

const numeros = (c) => c.match(/[\d.]+/g)?.map(Number)
export function fundoEm(x, y) {
  for (const el of document.elementsFromPoint(x, y)) {
    if (el.closest('.scw-header, .scw-folha, .scw-folha-veu, .scw-guia-seta')) continue
    if (/^(IMG|CANVAS)$/.test(el.tagName)) { const c = corDaImagem(el, x, y); if (c) return c }
    const estilo = getComputedStyle(el), dito = estilo.getPropertyValue('--sob-menu').trim()
    if (dito) return hex(dito)
    const c = numeros(estilo.backgroundColor)
    if (c && (c[3] ?? 1) > 0.6) return c.slice(0, 3)
  }
  return hex(CREME)
}

/** Pinta cada item do menu conforme o que está embaixo dele. */
export function pintarMenu(cabecalho) {
  const itens = [...cabecalho.querySelectorAll('.scw-nav a, .scw-acesso-topo')]
  if (!itens[0]?.offsetWidth) return // celular: não há menu no alto
  const lidas = itens.map((el) => { const r = el.getBoundingClientRect(); return fundoEm(r.x + r.width / 2, r.y + r.height / 2) })
  itens.forEach((el, i) => {
    const { tinta, viva, traco } = coresDoItem(lidas[i], el.dataset.cor || AMARELO)
    const chao = `rgb(${lidas[i].join()})`
    if (el.style.getPropertyValue('--menu-chao') === chao) return
    Object.entries({ '--menu-chao': chao, '--menu-tinta': tinta, '--menu-viva': viva, '--menu-traco': traco }).forEach(([k, v]) => el.style.setProperty(k, v))
  })
}
