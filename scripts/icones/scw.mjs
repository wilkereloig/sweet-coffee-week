#!/usr/bin/env node
/* Ícones SCW em duas cores (aprovados em 22/12/2026). Fonte: icones/scw/icones.json
   (desenho, grade 48) e icones/scw/gestos.css (um gesto por ícone).
   Saída: src/components/icones-scw/gerado/{base,guia}.{js,css}. `base` vai em toda
   página; `guia` só carrega com o Guia da Doçura.
     node scripts/icones/scw.mjs [--verificar] */
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..')
const FONTE = join(RAIZ, 'icones', 'scw')
const SAIDA = join(RAIZ, 'src', 'components', 'icones-scw', 'gerado')
const D = JSON.parse(readFileSync(join(FONTE, 'icones.json'), 'utf8'))
const css = readFileSync(join(FONTE, 'gestos.css'), 'utf8').replace(/\r/g, '').replace(/\/\*[\s\S]*?\*\//g, '')

const BASE = `casa cookie laco medalha loja megafone envelope usuario mais cafe festa guia-docura combo cupcake
 sanduiche bebida-gelada estrela foto atendimento play pausa manga-confeitar coracao pessoas trajeto depoimento
 pin tema lapis instagram edicao seta seta-direita seta-esquerda seta-cima curadoria avaliacao trofeu apoio apoiador compra
 documento historico moedas pao-de-queijo coxinha busca fechar abrir recolher feito erro alerta info sucesso duvidas
 imprensa relogio calendario link-externo voltar menu carregando operacao cadeado download compartilhar alcance virar`.split(/\s+/)
const nomes = Object.keys(D)
const faltam = BASE.filter((n) => !D[n])
if (faltam.length) { console.error('sem desenho: ' + faltam.join(', ')); process.exit(1) }
const grupos = { base: nomes.filter((n) => BASE.includes(n)), guia: nomes.filter((n) => !BASE.includes(n)) }

/* Regras de topo do bloco: [seletor, corpo com chaves aninhadas]. */
function regras(txt) {
  const r = []; let i = 0
  while (i < txt.length) {
    const a = txt.indexOf('{', i); if (a < 0) break
    let n = 1, j = a + 1
    while (n && j < txt.length) { if (txt[j] === '{') n++; else if (txt[j] === '}') n--; j++ }
    r.push([txt.slice(i, a).trim(), txt.slice(a + 1, j - 1).trim()]); i = j
  }
  return r
}
const classe = (s) => s.replace(/\.ico(?![\w-])/g, '.scw-ico')
const comuns = [], quadros = {}, porIcone = {}
for (const [sel, corpo] of regras(css)) {
  if (!sel.startsWith('@media')) { comuns.push(`${classe(sel)}{${corpo}}`); continue }
  for (const [s, c] of regras(corpo)) {
    if (s.startsWith('@keyframes')) { quadros[s.slice(11).trim()] = c; continue }
    const dono = /\.i-([a-z0-9-]+)/.exec(s)
    if (!dono) comuns.push(`@media (prefers-reduced-motion:no-preference){${classe(s)}{${c}}}`)
    else (porIcone[dono[1]] ||= []).push([s, c])
  }
}
const usa = (c) => Object.keys(quadros).filter((q) => new RegExp(`(^|[\\s:,;])${q}(?![\\w-])`).test((/animation(?:-name)?:[^;}]*/g[Symbol.match](c) || []).join(';')))
const cabeca = 'GERADO por scripts/icones/scw.mjs (npm run icones:scw). NÃO EDITAR.'
const saidas = {}
for (const [g, lista] of Object.entries(grupos)) {
  const vistos = new Set(); let t = ''
  for (const n of lista) for (const [s, c] of porIcone[n] || []) {
    let corpo = c
    for (const q of usa(c)) {
      corpo = corpo.replace(new RegExp(`(animation(?:-name)?:[^;}]*?)(?<![\\w-])${q}(?![\\w-])`, 'g'), `$1ic-${q}`)
      if (!vistos.has(q)) { vistos.add(q); t += `@keyframes ic-${q}{${quadros[q]}}\n` }
    }
    t += `${classe(s)}{${corpo}}\n`
  }
  saidas[g + '.css'] = `/* ${cabeca} */\n` + (g === 'base' ? comuns.join('\n') + '\n' : '') + `@media (prefers-reduced-motion:no-preference){\n${t}}\n`
  saidas[g + '.js'] = `// ${cabeca}\nexport default {\n` + lista.map((n) => {
    // desenho de uma peça só, na cor de apoio: vale a cor principal
    const so = !/class="s?e[ "]/.test(D[n].svg)
    return `  ${JSON.stringify(n)}: ${JSON.stringify(so ? D[n].svg.replace(/class="(s?)c(?=[ "])/g, 'class="$1e') : D[n].svg)}`
  }).join(',\n') + '\n}\n'
}
let velho = 0
for (const [f, t] of Object.entries(saidas)) {
  const p = join(SAIDA, f)
  if (process.argv.includes('--verificar')) { if (!existsSync(p) || readFileSync(p, 'utf8').replace(/\r/g, '') !== t) { console.error('defasado: ' + f); velho = 1 } }
  else writeFileSync(p, t)
}
/* Página estática do registro de interesse: marcadores <!--scw:nome-->…<!--/scw-->. */
const PAGINA = 'public/quero-participar/index.html'
const antes = readFileSync(PAGINA, 'utf8')
const depois = antes.replace(/<!--scw:([a-z0-9-]+)-->[\s\S]*?<!--\/scw-->/g, (_, n) => {
  if (!D[n]) throw new Error(`${PAGINA}: ícone inexistente: ${n}`)
  return `<!--scw:${n}--><svg viewBox="0 0 48 48" focusable="false">${D[n].svg}</svg><!--/scw-->`
})
if (process.argv.includes('--verificar')) { if (depois !== antes) { console.error('defasado: ' + PAGINA); velho = 1 } }
else if (depois !== antes) writeFileSync(PAGINA, depois)
console.log(Object.entries(grupos).map(([k, v]) => `${k} ${v.length}`).join(' · '))
process.exit(velho)
