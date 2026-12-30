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
/** Letras em curvas, na medida da fonte (1000 por linha). Devolve os contornos e a largura. */
const AJUSTE = { 'Gu': -6, 'Do': -4, 'oç': -4, 'ra': -8 }
function letreiro(texto, x = 0, y = 0) {
  let X = x, s = ''
  ;[...texto].forEach((c, i) => {
    X += AJUSTE[texto[i - 1] + c] || 0
    const [d, w] = LETRAS[c]; if (d) s += `<path transform="translate(${f(X)} ${f(y)}) scale(1 -1)" d="${d}"/>`; X += w
  })
  return { d: s, fim: X }
}
const svg = (caixa, miolo, titulo = 'Guia da Doçura') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${caixa.map(f).join(' ')}" role="img" aria-label="${titulo}">${miolo}</svg>\n`
/** A logo: o símbolo à esquerda e o nome ao lado (Wilker, 30/12/2026). `raio` da rosquinha, `y` do centro dela; a caixa começa na borda da rosquinha.
    Uma linha: o centro na meia altura das maiúsculas. Duas linhas: do alto do "G" à base do "D". */
const conjunto = ({ raio, y, vao, linhas, alto, baixo }) => {
  const L = linhas.map((t, i) => letreiro(t, raio + vao, i * 830)), fim = Math.max(...L.map((l) => l.fim)) - 20
  return { caixa: [-raio, alto, f(fim + raio), baixo - alto], letras: L.map((l) => l.d).join(''), o: [0, y, raio / 100] }
}
const LINHA = conjunto({ raio: 470, y: -350, vao: 180, linhas: ['Guia da Doçura'], alto: -900, baixo: 270 })
const DUAS = conjunto({ raio: 800, y: 55, vao: 250, linhas: ['Guia da', 'Doçura'], alto: -870, baixo: 1090 })
const monta = (C, cor, opcoes) => [C.caixa, `<g fill="${cor}">${C.letras}</g><g transform="translate(${C.o[0]} ${C.o[1]}) scale(${C.o[2]})">${simbolo(opcoes)}</g>`]
const linha = (cor, opcoes) => monta(LINHA, cor, opcoes), duas = (cor, opcoes) => monta(DUAS, cor, opcoes)

mkdirSync(saida, { recursive: true })
const claro = { norte: 'choco' }, escuro = { norte: 'creme' }, caixaS = [-122, -122, 244, 244]
const grava = (nome, [caixa, miolo]) => writeFileSync(`${saida}${nome}.svg`, svg(caixa, miolo))
grava('guia-simbolo', [caixaS, simbolo(claro)]); grava('guia-simbolo-escuro', [caixaS, simbolo(escuro)]); grava('guia-simbolo-pequeno', [caixaS, simbolo({ simples: true })])
grava('guia-simbolo-chocolate', [caixaS, simbolo({ uma: 'choco' })]); grava('guia-simbolo-creme', [caixaS, simbolo({ uma: 'creme' })])
grava('guia-logo', duas(COR.choco, claro)); grava('guia-logo-escuro', duas(COR.creme, escuro)); grava('guia-logo-linha', linha(COR.choco, claro)); grava('guia-logo-linha-escuro', linha(COR.creme, escuro)); grava('guia-logo-linha-pequena', linha(COR.choco, { simples: true }))
/* No site a logo entra como SVG vivo (a agulha gira): só os contornos, e quem dá a cor é src/pages/guia/Logo.jsx. */
const { RQ } = D
const noSite = { massa: D.massa, cobertura: D.cobertura, marcas: D.granulado.map((m) => pilula(m, 1.1)), marcasPequeno: D.granulado.filter((_, i) => i % 2 === 0).map((m) => pilula(m, 1.35)),
  norte: D.agulha(RQ.agulha - 3, RQ.larga - 1), sul: D.agulha(RQ.cauda - 3, RQ.larga - 1), nortePequeno: D.agulha(RQ.agulha - 3, 22), sulPequeno: D.agulha(RQ.cauda - 3, 22), giro: RQ.giro,
  linha: LINHA, duas: DUAS }
writeFileSync(raiz + 'src/pages/guia/logo.gerado.js', `/* GERADO por scripts/logos/guia.mjs: nunca editar aqui. */\nexport const LOGO_GUIA = ${JSON.stringify(noSite)}\n`)
console.log('logos em', saida)
