/* Páginas para o Google e as IAs: todo endereço público tem HTML próprio, e o vercel.json o entrega. */
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { paginas, montar, sitemap, datas, ORIGEM } from '../scripts/busca/paginas.mjs'

const ler = (f) => fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8')
const lista = paginas()
const base = ler('index.html')

test('cada endereço tem título, descrição, H1 e texto próprios', () => {
  assert.equal(new Set(lista.map((x) => x.title)).size, lista.length)
  assert.equal(new Set(lista.map((x) => x.description)).size, lista.length)
  for (const pg of lista) {
    const html = montar(base, pg)
    assert.match(html, /<main class="busca"><h1>/, pg.rota)
    assert.ok(html.includes(`<link rel="canonical" href="${ORIGEM}${pg.rota}" />`), pg.rota)
    assert.doesNotMatch(html, /undefined|\[object|NaN/, pg.rota)
    assert.doesNotMatch(pg.corpo, /[a-z]_[a-z]/, `${pg.rota}: rótulo interno no texto`)
    for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) JSON.parse(json)
  }
})

test('o vercel.json leva cada endereço ao HTML dele', () => {
  const { rewrites } = JSON.parse(ler('vercel.json'))
  const destino = (rota) => {
    for (const r of rewrites) {
      const nomes = []
      const regra = r.source.replace(/:(\w+)(\*|\(((?:[^()])*)\))?/g, (_, n, m, g) => { nomes.push(n); return g ? `(${g})` : m === '*' ? '(.*)' : '([^/]+)' })
      const m = new RegExp(`^${regra}$`).exec(rota)
      if (m) return nomes.reduce((d, n, i) => d.replace(`:${n}`, m[i + 1]), r.destination)
    }
    return '/'
  }
  for (const pg of lista) assert.equal(destino(pg.rota), pg.rota === '/' ? '/' : `/${pg.arquivo}`, pg.rota)
  assert.equal(destino('/cartoon/caca'), '/_p/app.html')
  assert.equal(destino('/edicoes/1999'), '/_p/app.html')
})

test('datas e mapa do site', () => {
  assert.deepEqual(datas('22 de julho a 01 de agosto de 2021'), ['2021-07-22', '2021-08-01'])
  assert.equal(sitemap(lista).match(/<loc>/g).length, lista.length + 1)
})
