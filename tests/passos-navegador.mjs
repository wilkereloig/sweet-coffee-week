/* Como funciona: cada parada mostra um passo inteiro, com a cena desenhada e o texto dela; voltar funciona. No celular a cena é a tela
   toda (na cozinha e na mesa, mais larga que ela: a logo não cobre ninguém) e o título sai depois do primeiro passo; no computador a cena vai até a borda direita e o título fica.
   node tests/passos-navegador.mjs   (SCW_BASE, padrão http://localhost:3000) */
import assert from 'node:assert/strict'
import { webkit } from 'playwright'

const BASE = process.env.SCW_BASE || 'http://localhost:3000'
const nav = await webkit.launch()
const abre = async (width, height, reducedMotion = 'no-preference') => {
  const celular = width <= 900
  const c = await nav.newContext({ viewport: { width, height }, isMobile: celular, hasTouch: celular, reducedMotion })
  await c.addInitScript(() => localStorage.setItem('scw_privacidade', JSON.stringify({ v: 1, analise: false, em: Date.now(), ate: Date.now() + 1e10 })))
  const p = await c.newPage()
  p.erros = []
  p.on('pageerror', (e) => p.erros.push(e.message))
  await p.goto(`${BASE}/`)
  await p.waitForSelector('#festival li', { state: 'attached' })
  await p.waitForTimeout(600)
  await p.evaluate(() => scrollTo({ top: document.querySelector('#festival').getBoundingClientRect().top + scrollY, behavior: 'instant' }))
  await p.waitForSelector('#festival li:last-child [data-pronta]', { state: 'attached', timeout: 20000 })
  await p.waitForTimeout(500)
  return p
}
const passo = (p) => p.evaluate(() => {
  const s = document.querySelector('#festival')
  const li = [...s.querySelectorAll('.hm-caminho__passo')]
  const abas = document.querySelector('.scw-abas')
  const teto = abas?.offsetHeight ? abas.getBoundingClientRect().top : innerHeight
  const dentro = (e) => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= teto + 1 }
  const i = Math.round(+s.style.getPropertyValue('--x'))
  return { i, cheia: (({ left, right }) => left <= 0 && right >= innerWidth)(li[i].querySelector('.hm-caminho__foto').getBoundingClientRect()), titulo: dentro(s.querySelector('h2')), sozinho: li.filter((e) => +e.style.getPropertyValue('--v') > 0.01).length === 1, inteiro: ['h3', 'p'].every((q) => dentro(li[i].querySelector(q))) && (({ top, bottom }) => top >= 0 && bottom <= teto + 1)(li[i].querySelector('.hm-caminho__foto').getBoundingClientRect()), botao: dentro(s.querySelector('a')) }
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
  await Promise.all([[1440, 810], [1024, 700]].map(async ([w, h]) => {
    const p = await abre(w, h)
    const marcas = await p.evaluate(() => {
      const s = document.querySelector('#festival')
      return [s, ...s.querySelectorAll('[data-marca]')].map((e) => e.getBoundingClientRect().top + scrollY)
    })
    assert.equal(marcas.length, 4, `${w}: uma parada por passo`)
    for (const n of [0, 1, 2, 3, 1]) {
      await p.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), marcas[n])
      await p.waitForFunction((k) => Math.abs(+document.querySelector('#festival').style.getPropertyValue('--x') - k) < 0.001, n, { timeout: 5000 })
      await p.waitForTimeout(400)
      const r = await p.evaluate(() => {
        const s = document.querySelector('#festival')
        const li = [...s.querySelectorAll('.hm-caminho__passo')]
        const vista = (e) => { let o = 1; for (let x = e; x !== s; x = x.parentElement) o *= +getComputedStyle(x).opacity; const q = e.getBoundingClientRect(); return o > 0.95 && q.left >= 0 && q.right <= innerWidth && q.top >= 0 && q.bottom <= innerHeight }
        const cena = li.map((e) => e.querySelector('.hm-caminho__foto')).find((e) => +e.closest('li').style.getPropertyValue('--v') > 0.9).getBoundingClientRect()
        const base = s.querySelector('h2').getBoundingClientRect().bottom
        return { textos: li.map((e) => (['h3', 'p'].every((q) => vista(e.querySelector(q))) ? 1 : 0)).join(''), titulo: vista(s.querySelector('h2')), livre: li.every((e) => e.querySelector('h3').getBoundingClientRect().top >= base), botao: vista(s.querySelector('a')), borda: Math.round(cena.right) === innerWidth && Math.round(cena.height) === innerHeight }
      })
      assert.deepEqual(r, { textos: [0, 1, 2, 3].map((k) => (k === n ? 1 : 0)).join(''), titulo: true, livre: true, botao: n === 3, borda: true }, `${w}: passo ${n + 1}`)
    }
    assert.deepEqual(p.erros, [])
    console.log(`✓ ${w}x${h}: quatro passos, ida e volta`)
  }))
  const p = await abre(390, 664, 'reduce')
  assert.equal(await p.locator('#festival[data-trilho]').count(), 0, 'movimento reduzido fica com a lista')
  console.log('✓ movimento reduzido: lista')
} finally { await nav.close() }
