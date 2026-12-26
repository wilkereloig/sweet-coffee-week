import test from 'node:test'
import assert from 'node:assert/strict'
import { proximaParada } from '../src/hooks/useTelas.js'
import { marcasDe } from '../src/hooks/useParadas.js'
import { leitorDeGestos } from '../src/hooks/gestoDaRoda.js'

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

/* Toque: onde a página para (useParadas.js). Wilker, 26/12/2026: "muitos erros na rolagem das sessões". */
const uma = (t) => marcasDe([t], 588)
test('paradas: a seção que cabe para só no começo; o respiro de baixo não conta', () => {
  assert.deepEqual(uma({ topo: 100, fim: 688 }), [{ y: 100, fim: 101 }])
  assert.deepEqual(uma({ topo: 100, fim: 740, de: 130, ate: 680 }), [{ y: 100, fim: 101 }])
})
test('paradas: passou só pelo respiro de cima, uma parada mais abaixo, com tudo à vista', () => {
  assert.deepEqual(uma({ topo: 0, fim: 640, de: 60, ate: 620 }), [{ y: 32, fim: 33 }])
})
test('paradas: seção alta para no começo e no fim, e nada no meio', () => {
  assert.deepEqual(uma({ topo: 0, fim: 2200, de: 30, ate: 2160 }), [{ y: 0, fim: 2200 }, { base: 2184 }])
})
test('paradas: o que a dobra cortaria ganha uma parada, só quando a leitura não corre solta', () => {
  const pecas = [[30, 400], [340, 640], [560, 600], [700, 1000]]
  assert.deepEqual(marcasDe([{ topo: 0, fim: 1160, de: 30, ate: 1140, pecas }], 588, 664), [{ y: 0, fim: 1160 }, { y: 328, fim: 329 }, { base: 1160 }])
  // perto demais do fim, ela fica na metade do caminho
  assert.deepEqual(marcasDe([{ topo: 0, fim: 1160, de: 30, ate: 1140, pecas: [[540, 640]] }], 588, 664), [{ y: 0, fim: 1160 }, { y: 286, fim: 287 }, { base: 1160 }])
  assert.equal(marcasDe([{ topo: 0, fim: 2200, de: 30, ate: 2160, pecas }], 588, 664).length, 2)
})

/* Um gesto do trackpad = uma seção, por mais que a inércia dure ou o computador atrase os eventos. */
const INERCIA = [3, 9, 22, 41, 52, 48, 42, 37, 33, 29, 26, 23, 20, 18, 16, 14, 12, 11, 10, 9, 8, 7, 6, 5, 5, 4, 4, 3, 3, 2, 2, 2, 1, 1, 1, 1, 1]
const conta = (eventos, dura = 850) => {
  const g = leitorDeGestos(); let livre = 0, n = 0
  for (const [hora, delta, roda] of eventos) { const s = g.ler({ hora, delta, roda }, hora < livre); if (s) { n += s; livre = hora + dura } }
  return n
}
const gesto = (de, forca = 1, passo = 16, serie = INERCIA) => serie.map((d, i) => [de + i * passo, d * forca])
test('trackpad: um gesto vale uma seção, fraco ou forte', () => { for (const f of [0.6, 1, 3, 8]) for (const p of [8, 16, 33]) assert.equal(conta(gesto(0, f, p)), 1, `força ${f}, passo ${p}`) })
test('trackpad: dois eventos somados pelo navegador não viram gesto novo', () => {
  const l = gesto(0, 3); for (const i of [9, 14, 20, 26]) l[i] = [l[i][0], l[i][1] * 2]
  assert.equal(conta(l, 100), 1)
})
test('trackpad: outro gesto no meio da inércia vale outra seção', () => assert.equal(conta([...gesto(0, 1, 16, INERCIA.slice(0, 24)), ...gesto(900, 2)]), 2))
test('trackpad: voltar vale na hora', () => assert.equal(conta([...gesto(0, 1, 16, INERCIA.slice(0, 16)), ...gesto(900, -1)]), 0))
test('trackpad: quem segue empurrando segue andando', () => assert.ok(conta(Array.from({ length: 190 }, (_, i) => [i * 16, 24])) >= 3))
test('trackpad forte que chega marcado como mouse continua um gesto só', () => assert.equal(conta(gesto(0, 6).map(([h, d]) => [h, d, d >= 80]), 100), 1))
test('mouse: cada volta da roda vale uma seção; as que caem no meio do caminho, não', () => {
  assert.equal(conta([0, 1000, 2000].map((h) => [h, 120, true])), 3)
  assert.equal(conta([0, 70, 140].map((h) => [h, 120, true])), 1)
})
