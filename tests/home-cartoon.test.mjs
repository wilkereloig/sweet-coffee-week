// Home sem a Cartoon (12/12/2026): o Capítulo Cartoon e o CSS próprio dele saíram da Home.
// Fica a garantia de que a abertura é a do festival e de que a língua da edição (paleta --hc-,
// fonte Grandstander) não volta ao institucional por outro caminho.
import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const raiz = fileURLToPath(new URL('..', import.meta.url))
const ler = (p) => readFileSync(join(raiz, p), 'utf8')
const semComentario = (css) => css.replace(/\/\*[\s\S]*?\*\//g, ' ')
const { destaqueEdicao, destaqueValido } = await import('../src/data/destaqueEdicao.js')

test('o institucional não conhece a paleta nem a fonte da edição', () => {
  const arquivos = []
  const varrer = (dir) => {
    for (const nome of readdirSync(join(raiz, dir))) {
      const rel = `${dir}/${nome}`
      if (statSync(join(raiz, rel)).isDirectory()) { if (!['edicao', 'cartoon', '_arquivo', 'gerado'].includes(nome)) varrer(rel) }
      else if (/\.(jsx?|css)$/.test(nome)) arquivos.push(rel)
    }
  }
  varrer('src')
  for (const f of arquivos.filter((f) => f !== 'src/styles/scw-cartoon.css')) {
    const fonte = /\.css$/.test(f) ? semComentario(ler(f)) : ler(f)
    assert.doesNotMatch(fonte, /--hc-/, `${f} usa token do módulo Cartoon`)
    if (/\.css$/.test(f)) assert.doesNotMatch(fonte, /Grandstander/, `${f} usa a fonte da edição`)
  }
  assert.ok(!existsSync(join(raiz, 'src/pages/home/secoes/CapituloCartoon.jsx')))
  assert.ok(!existsSync(join(raiz, 'src/styles/scw-home-cartoon.css')))
})

test('a abertura da Home é a do festival (o destaque de edição está desligado)', () => {
  assert.equal(destaqueValido(), false)
  assert.equal(destaqueEdicao.ativo, false)
  const index = ler('src/pages/home/index.jsx')
  assert.match(index, /<Abertura[^>]*\/>\s*<UltimaEdicao/, 'o obrigado da última edição vem logo depois da abertura')
  assert.doesNotMatch(index, /Encerramento|CapituloCartoon|Agradecimento/)
  assert.match(ler('src/pages/home/secoes/UltimaEdicao.jsx'), /<Pessoas[\s\S]*<Agradecimento \/>/, 'casas e parceiros fecham a seção da Cartoon, abaixo dos Lovers')
})
