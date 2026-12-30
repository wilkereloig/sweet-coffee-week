/* As logos do Guia da Doçura em vetor: a rosquinha que é bússola e o letreiro em curvas (Nexa Slab Black).
   Os contornos são os do desenho ilustrado (docs/manual-marca/motion/guia-app/rosquinha.js): uma fonte só.
   Saída: docs/manual-marca/logos/guia-da-docura/*.svg e src/pages/guia/logo.gerado.js (o que o site usa).
   Rodar: node scripts/logos/guia.mjs */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const raiz = fileURLToPath(new URL('../../', import.meta.url)), saida = raiz + 'docs/manual-marca/logos/guia-da-docura/'
const ler = (a) => readFileSync(raiz + a, 'utf8')
const f = (n) => Math.round(n * 10) / 10, lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const pega = (fonte, nome) => fonte.slice(fonte.indexOf(nome)).match(/^[\s\S]*?\n(?=\/\/|const|function|\n)/)[0]
const suave = new Function('f', 'lim', pega(ler('docs/manual-marca/motion/estilo-ilustracao/traco.js'), 'function suave(') + ';return suave')(f, lim)
const oval = (x, y, a, b = a) => `M${f(x - a)} ${f(y)}A${f(a)} ${f(b)} 0 0 1 ${f(x + a)} ${f(y)}A${f(a)} ${f(b)} 0 0 1 ${f(x - a)} ${f(y)}Z`
const fonte = ler('docs/manual-marca/motion/guia-app/rosquinha.js')
const D = new Function('f', 'suave', 'oval', fonte.slice(0, fonte.indexOf('// desenha a rosquinha')) + ';return { RQ, massa: rqMassa(), cobertura: rqCobertura(), granulado: rqGranulado(), agulha: rqAgulha }')(f, suave, oval)
const LETRAS = JSON.parse(ler('scripts/logos/letras-guia.json'))

const COR = { creme: '#FEF0DD', choco: '#3D1308', amarelo: '#FDBB1A', magenta: '#F10767' }
const pilula = ([a, q, c, w], k = 1) => `<rect x="${f(-w * k / 2)}" y="${f(-c / 2)}" width="${f(w * k)}" height="${c}" rx="${f(w * k / 2)}" transform="rotate(${a}) translate(0 ${-q})"/>`
/** O símbolo, centro no (0, 0), raio 100. `norte` = ponta da agulha: choco no claro, creme no escuro. `simples` = para menos de 40 px. */
function simbolo({ norte = 'choco', simples = false, uma } = {}) {
  const N = COR[norte], Z = norte === 'choco' ? COR.creme : COR.choco, { RQ } = D, w = simples ? 23 : RQ.larga
  const marcas = D.granulado.filter((_, i) => !simples || i % 2 === 0)
  if (uma) { // uma cor só: a massa vira contorno, a agulha fica cheia com um respiro em volta
    const c = COR[uma]
    return `<g fill="${c}" class="gd-logo__anel"><path fill-rule="evenodd" d="${oval(0, 0, 100)}${oval(0, 0, 91)}"/><mask id="gd-corte-${uma}" maskUnits="userSpaceOnUse" x="-130" y="-130" width="260" height="260"><rect x="-130" y="-130" width="260" height="260" fill="#fff"/><g fill="#000" stroke="#000" stroke-width="10" stroke-linejoin="round" transform="rotate(${RQ.giro})"><path d="${D.agulha(RQ.agulha, w)}"/><path transform="rotate(180)" d="${D.agulha(RQ.cauda, w)}"/></g><g fill="#000">${marcas.map((m) => pilula(m, 1.1)).join('')}</g></mask><path mask="url(#gd-corte-${uma})" d="${D.cobertura}"/></g><g fill="${c}" class="gd-logo__agulha" transform="rotate(${RQ.giro})"><path d="${D.agulha(RQ.agulha, w)}"/><path transform="rotate(180)" d="${D.agulha(RQ.cauda, w)}"/></g>`
  }
  return `<g class="gd-logo__anel"><path fill="${COR.amarelo}" d="${D.massa}"/><path fill="${COR.magenta}" d="${D.cobertura}"/><g fill="${COR.creme}">${marcas.map((m) => pilula(m, simples ? 1.35 : 1.1)).join('')}</g></g>`
    + `<g class="gd-logo__agulha" transform="rotate(${RQ.giro})"><g fill="${N}" stroke="${N}" stroke-width="5" stroke-linejoin="round"><path d="${D.agulha(RQ.agulha - 3, w - 1)}"/><path fill="${Z}" transform="rotate(180)" d="${D.agulha(RQ.cauda - 3, w - 1)}"/></g><circle r="${simples ? 11 : 9.6}" fill="${COR.amarelo}"/></g>`
}
/** Letras em curvas; o "*" é o lugar da rosquinha. Devolve o desenho e a largura, na medida da fonte (1000 por linha). */
const AJUSTE = { 'Gu': -6, 'D*': -14, '*ç': -14, 'ra': -8 }
function letreiro(texto, { x = 0, y = 0, cor, opcoes, raio = 296 }) {
  let X = x, s = '', o = ''
  ;[...texto].forEach((c, i) => {
    X += AJUSTE[texto[i - 1] + c] || 0
    if (c === '*') { o = `<g transform="translate(${f(X + raio + 14)} ${f(y - 246)}) scale(${(raio / 100).toFixed(3)})">${simbolo(opcoes)}</g>`; X += raio * 2 + 28; return }
    const [d, w] = LETRAS[c]; if (d) s += `<path transform="translate(${f(X)} ${f(y)}) scale(1 -1)" d="${d}"/>`; X += w
  })
  return { d: `<g fill="${cor}">${s}</g>${o}`, largura: X - x }
}
const svg = (caixa, miolo, titulo = 'Guia da Doçura') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${caixa.map(f).join(' ')}" role="img" aria-label="${titulo}">${miolo}</svg>\n`
/** Uma linha (barra do computador) e duas linhas (assinatura, sempre à esquerda). */
function linha(cor, opcoes) { const a = letreiro('Guia da D*çura', { cor, opcoes, raio: 304 }); return [[30, -790, a.largura - 20, 1080], a.d] }
function duas(cor, opcoes) { const a = letreiro('Guia da', { cor }), b = letreiro('D*çura', { y: 830, cor, opcoes, raio: 318 }); return [[30, -730, Math.max(a.largura, b.largura) - 20, 1830], a.d + b.d] }

mkdirSync(saida, { recursive: true })
const claro = { norte: 'choco' }, escuro = { norte: 'creme' }, caixaS = [-122, -122, 244, 244]
const grava = (nome, [caixa, miolo]) => writeFileSync(`${saida}${nome}.svg`, svg(caixa, miolo))
grava('guia-simbolo', [caixaS, simbolo(claro)]); grava('guia-simbolo-escuro', [caixaS, simbolo(escuro)]); grava('guia-simbolo-pequeno', [caixaS, simbolo({ simples: true })])
grava('guia-simbolo-chocolate', [caixaS, simbolo({ uma: 'choco' })]); grava('guia-simbolo-creme', [caixaS, simbolo({ uma: 'creme' })])
grava('guia-logo', duas(COR.choco, claro)); grava('guia-logo-escuro', duas(COR.creme, escuro)); grava('guia-logo-linha', linha(COR.choco, claro)); grava('guia-logo-linha-escuro', linha(COR.creme, escuro)); grava('guia-logo-linha-pequena', linha(COR.choco, { simples: true }))
/* No site a logo entra como SVG vivo (a agulha gira): só os contornos, e quem dá a cor é src/pages/guia/Logo.jsx. */
const { RQ } = D, junta = (texto, y0, raio, y = 0) => { const L = letreiro(texto, { y, cor: '#000', opcoes: {}, raio }), m = L.d.match(/<g transform="translate\(([-\d.]+) ([-\d.]+)\) scale\(([\d.]+)\)">/); return { letras: L.d.slice(L.d.indexOf('>') + 1, L.d.indexOf('</g>')), largura: L.largura, o: m && m.slice(1).map(Number) } }
const a = junta('Guia da D*çura', 0, 304), b = junta('Guia da', 0, 0), c = junta('D*çura', 0, 318, 830)
const noSite = { massa: D.massa, cobertura: D.cobertura, marcas: D.granulado.map((m) => pilula(m, 1.1)), marcasPequeno: D.granulado.filter((_, i) => i % 2 === 0).map((m) => pilula(m, 1.35)),
  norte: D.agulha(RQ.agulha - 3, RQ.larga - 1), sul: D.agulha(RQ.cauda - 3, RQ.larga - 1), nortePequeno: D.agulha(RQ.agulha - 3, 22), sulPequeno: D.agulha(RQ.cauda - 3, 22), giro: RQ.giro,
  linha: { caixa: [30, -790, f(a.largura - 20), 1080], letras: a.letras, o: a.o }, duas: { caixa: [30, -730, f(Math.max(b.largura, c.largura) - 20), 1830], letras: b.letras + c.letras, o: c.o } }
writeFileSync(raiz + 'src/pages/guia/logo.gerado.js', `/* GERADO por scripts/logos/guia.mjs: nunca editar aqui. */\nexport const LOGO_GUIA = ${JSON.stringify(noSite)}\n`)
console.log('logos em', saida)
