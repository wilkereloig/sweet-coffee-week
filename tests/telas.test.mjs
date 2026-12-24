import test from 'node:test'
import assert from 'node:assert/strict'
import { proximaParada } from '../src/hooks/useTelas.js'
import { escolherParadas } from '../src/hooks/useParadas.js'

const T = [{ topo: 0, altura: 800 }, { topo: 800, altura: 800 }, { topo: 1600, altura: 2000 }, { topo: 3600, altura: 800 }]
test('uma volta da roda vai ao topo da seção vizinha', () => {
  assert.equal(proximaParada(T, 0, 800, 1), 800)
  assert.equal(proximaParada(T, 800, 800, -1), 0)
  assert.equal(proximaParada(T, 300, 800, 1), 800)
  assert.equal(proximaParada(T, 1000, 800, -1), 800)
})
test('seção mais alta que a janela anda por dentro antes de passar', () => {
  assert.equal(proximaParada(T, 1600, 800, 1), 2240)
  assert.equal(proximaParada(T, 2240, 800, 1), 2800)
  assert.equal(proximaParada(T, 2800, 800, 1), 3600)
  assert.equal(proximaParada(T, 3600, 800, -1), 2800)
})
test('nas pontas não há para onde ir', () => {
  assert.equal(proximaParada(T, 3600, 800, 1), null)
  assert.equal(proximaParada(T, 0, 800, -1), null)
})

/* 24/12/2026: uma linha de @media apagada deixou uma chave solta; o navegador
   descartou o bloco seguinte calado e as portas da Home perderam as fotos. */
test('todo CSS do site fecha as chaves certas', async () => {
  const { default: postcss } = await import('postcss')
  const { readdirSync, readFileSync } = await import('node:fs')
  const raiz = new URL('../src/', import.meta.url)
  for (const arq of readdirSync(raiz, { recursive: true }).filter((a) => a.endsWith('.css'))) {
    const css = readFileSync(new URL(arq.replace(/\\/g, '/'), raiz), 'utf8')
    assert.doesNotThrow(() => postcss.parse(css, { from: arq }), arq)
  }
})

/* Celular: paradas por dentro da seção alta (useParadas.js). */
const bl = (topo, alt, mais = {}) => ({ topo, fim: topo + alt, ...mais })
test('paradas: a seção que cabe não ganha parada; o respiro de baixo não conta', () => {
  assert.deepEqual(escolherParadas([bl(40, 100), bl(160, 380)], 0, 640, 572), [])
})
test('paradas: a última mostra o fim da seção sem adiantar a seguinte', () => {
  const p = escolherParadas([40, 240, 440, 640].map((t) => bl(t, 180)), 0, 860, 572)
  assert.deepEqual(p, [820 - 572])
})
test('paradas: seção por dentro começa numa parada', () => {
  assert.ok(escolherParadas([bl(40, 200), bl(300, 0, { secao: true }), bl(340, 200)], 0, 600, 572).includes(300))
})
test('paradas: nada fica sem ver, nem em bloco maior que a tela', () => {
  for (const alturas of [[1500], [300, 900, 120], [80, 80, 640, 640], [200, 200, 200, 200, 200, 200, 1300, 90]]) {
    let y = 40
    const blocos = alturas.map((a) => { const b = bl(y, a); y += a + 20; return b })
    const paradas = [0, ...escolherParadas(blocos, 0, y + 40, 572)]
    paradas.forEach((p, n) => { if (n) assert.ok(p > paradas[n - 1] && p - paradas[n - 1] <= 580, `${alturas}: passo ${p - paradas[n - 1]}`) })
    assert.ok(paradas.at(-1) + 580 >= y - 20, `${alturas}: o fim ficou fora`)
  }
})
