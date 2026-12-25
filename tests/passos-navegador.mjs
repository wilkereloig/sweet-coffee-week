/* Como funciona, no celular: cada parada mostra um passo inteiro, com a cena desenhada e o texto dela; voltar funciona.
   node tests/passos-navegador.mjs   (SCW_BASE, padrão http://localhost:3000) */
import assert from 'node:assert/strict'
import { webkit } from 'playwright'

const BASE = process.env.SCW_BASE || 'http://localhost:3000'
const nav = await webkit.launch()
const abre = async (width, height, reducedMotion = 'no-preference') => {
  const c = await nav.newContext({ viewport: { width, height }, isMobile: true, hasTouch: true, reducedMotion })
  await c.addInitScript(() => localStorage.setItem('scw_privacidade', JSON.stringify({ v: 1, analise: false, em: Date.now(), ate: Date.now() + 1e10 })))
  const p = await c.newPage()
  p.erros = []
  p.on('pageerror', (e) => p.erros.push(e.message))
  await p.goto(`${BASE}/`)
  await p.waitForSelector('#festival li:last-child [data-pronta]', { state: 'attached', timeout: 20000 })
  await p.waitForTimeout(500)
  return p
}
const passo = (p) => p.evaluate(() => {
  const s = document.querySelector('#festival')
  const li = [...s.querySelectorAll('.hm-caminho__passo')]
  const teto = document.querySelector('.scw-abas').getBoundingClientRect().top
  const dentro = (e) => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= teto + 1 }
  const i = Math.round(+s.style.getPropertyValue('--x'))
  return { i, cheia: (({ left, right }) => left <= 0 && right >= innerWidth)(li[i].querySelector('.hm-caminho__foto').getBoundingClientRect()), titulo: dentro(s.querySelector('h2')), sozinho: li.filter((e) => +e.style.getPropertyValue('--v') > 0.01).length === 1, inteiro: ['.hm-caminho__foto', 'h3', 'p'].every((q) => dentro(li[i].querySelector(q))), botao: dentro(s.querySelector('a')) }
})

try {
  await Promise.all([[390, 664], [375, 553]].map(async ([w, h]) => {
    const p = await abre(w, h)
    const paradas = await p.evaluate(() => {
      const s = document.querySelector('#festival').getBoundingClientRect()
      return [...document.querySelectorAll('.scw-paradas i')].map((i) => i.getBoundingClientRect().top).filter((y) => y >= s.top - 1 && y < s.bottom - 1).map((y) => y + scrollY)
    })
    assert.equal(paradas.length, 4, `${w}: uma parada por passo`)
    for (const n of [0, 1, 2, 3, 1]) {
      await p.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), paradas[n])
      await p.waitForFunction((k) => Math.abs(+document.querySelector('#festival').style.getPropertyValue('--x') - k) < 0.001, n, { timeout: 5000 })
      await p.waitForTimeout(400)
      assert.deepEqual(await passo(p), { i: n, cheia: true, titulo: n === 0, sozinho: true, inteiro: true, botao: n === 3 }, `${w}: passo ${n + 1}`)
    }
    assert.deepEqual(p.erros, [])
    console.log(`✓ ${w}x${h}: quatro passos, ida e volta`)
  }))
  const p = await abre(390, 664, 'reduce')
  assert.equal(await p.locator('#festival[data-trilho]').count(), 0, 'movimento reduzido fica com a lista')
  console.log('✓ movimento reduzido: lista')
} finally { await nav.close() }
