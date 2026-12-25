/*
 * Sweet Awards no navegador. Computador: as 12 edições numa tela, categoria e edição trocam no
 * lugar, sem rolar. Celular (WebKit): as 12 à vista e a premiação inteira da escolhida, lida
 * descendo o dedo, sem aba. Todo vencedor do dado aparece.
 *   SCW_DIST=<pasta> node tests/awards-navegador.mjs · SCW_BASE=http://localhost:3000 node tests/awards-navegador.mjs
 */
import { abrirTeste } from './apoio-navegador.mjs'
import { AWARDS_DADOS } from '../src/data/handoff/awardsData.js'

const { confere, pagina, parada, geral, terminar } = await abrirTeste('Sweet Awards', 5218)
const EDICOES = AWARDS_DADOS.edicoes.map((e) => e.code)
const nomesDe = (code) => { const e = AWARDS_DADOS.edicoes.find((x) => x.code === code); return [...new Set([...e.cats.flatMap((c) => c.pod.flatMap((p) => p.nomes)), ...(e.mencao?.nomes || [])])] }
const faltam = (texto, code) => { const t = texto.toLowerCase(); return nomesDe(code).filter((n) => !t.includes(n.toLowerCase().split(/[\s-]/)[0])) }
const link = (p, code) => p.locator(`.pp-awards-edicoes a[href$="/${code}"]`)

async function computador(tela, codigos) {
  const p = await pagina(tela, `/sweet-awards/${codigos[0]}`)
  for (const code of codigos) {
    await link(p, code).click()
    await p.waitForSelector(`.pp-awards-edicoes a[href$="/${code}"][aria-current]`)
    await p.waitForTimeout(120)
    const r = await p.evaluate(async () => {
      let texto = ''
      const abas = [...document.querySelectorAll('.pp-awards-cats [role=tab]')], fora = []
      for (const a of abas.length ? abas : [null]) {
        a?.click()
        await new Promise((ok) => setTimeout(ok, 90))
        texto += document.querySelector('#aw-palco').textContent
        if (a && a.getAttribute('aria-selected') !== 'true') fora.push(a.id)
        const t = document.querySelector('.pp-awards-tela')
        if (t.offsetHeight > innerHeight + 2) fora.push(`altura ${t.offsetHeight}`)
        for (const x of t.querySelectorAll('.scw-quadro p > *, .scw-quadro__quarto > *, footer p')) if (x.getBoundingClientRect().bottom > t.getBoundingClientRect().bottom + 1) fora.push(x.textContent.slice(0, 20))
        const bt = t.querySelector('footer a, footer button'), c = bt?.getBoundingClientRect()
        if (bt && !bt.contains(document.elementFromPoint(c.left + c.width / 2, c.top + c.height / 2))) fora.push('botão coberto')
      }
      return { texto, fora, y: scrollY }
    })
    confere(!faltam(r.texto, code).length, `${tela} ${code}: faltam ${faltam(r.texto, code)}`)
    confere(!r.fora.length && r.y === 0, `${tela} ${code}: fora da tela ou rolou ${r.fora.slice(0, 3)} ${r.y}`)
    await geral(p, `${tela} ${code}`)
  }
  await p.context().close()
}

async function toques(tela) {
  const p = await pagina(tela, '/sweet-awards/2026.2')
  /* A categoria escolhida continua na edição seguinte que a tiver; as setas andam; o Voltar desfaz. */
  await p.locator('.pp-awards-cats [role=tab]').first().focus()
  await p.keyboard.press('ArrowRight')
  const rotulo = await p.locator('.pp-awards-cats [aria-selected=true]').textContent()
  confere(await p.evaluate(() => document.activeElement.ariaSelected === 'true' && document.querySelectorAll('.pp-awards-cats [tabindex="0"]').length === 1), `${tela}: a seta não trocou de categoria`)
  await link(p, '2026.1').click()
  await p.waitForSelector('.pp-awards-edicoes a[href$="/2026.1"][aria-current]')
  const tem = await p.locator('.pp-awards-cats [role=tab]').allTextContents()
  if (tem.includes(rotulo)) confere(await p.locator('.pp-awards-cats [aria-selected=true]').textContent() === rotulo, `${tela}: a categoria não acompanhou a edição`)
  await p.goBack()
  await p.waitForSelector('.pp-awards-edicoes a[href$="/2026.2"][aria-current]').catch(() => confere(false, `${tela}: o Voltar não desfez a troca`))
  await p.context().close()
}

async function celular(tela, codigos) {
  const p = await pagina(tela, '/sweet-awards')
  confere(await p.locator('.pp-awards-edicoes a').count() === EDICOES.length, `${tela}: as edições na abertura`)
  for (const code of codigos) {
    await link(p, code).evaluate((a) => a.click())
    await p.waitForSelector(`.pp-awards-edicoes a[href$="/${code}"][aria-current]`)
    const y = await parada(p, '.pp-awards-lida')
    confere(Math.abs(y) <= 4, `${tela} ${code}: parou a ${y}px do resultado`)
    const r = await p.evaluate(() => ({ texto: document.querySelector('.pp-awards-lida').textContent, abas: document.querySelectorAll('.pp-awards [role=tab], .pp-awards .scw-faixa').length, foco: document.activeElement.id }))
    confere(!faltam(r.texto, code).length, `${tela} ${code}: faltam ${faltam(r.texto, code)}`)
    confere(!r.abas && r.foco === 'aw-lida-t', `${tela} ${code}: ${r.abas} aba, foco em ${r.foco}`)
    await geral(p, `${tela} ${code}`)
  }
  await p.locator('.pp-awards-lida__fim a').first().evaluate((a) => a.click())
  await p.waitForFunction(() => scrollY < 2).catch(() => confere(false, `${tela}: não voltou às edições`))
  /* Tocar numa casa mostra a foto dela e para a passagem. */
  const cartao = p.locator('.pp-awards-cartao').first()
  await cartao.locator('ol button').nth(1).tap()
  confere(await cartao.locator('ol button').nth(1).getAttribute('aria-pressed') === 'true' && !(await cartao.evaluate((e) => e.classList.contains('is-andando'))), `${tela}: o toque não escolheu a foto`)
  await p.context().close()
  const l = await pagina(tela, '/sweet-awards/2022')
  await l.waitForTimeout(500)
  confere(Math.abs(await parada(l, '.pp-awards-lida')) <= 4, `${tela}: o link da edição não abre no resultado`)
  await l.context().close()
}

const par = (n) => EDICOES.filter((_, i) => i % 2 === n)
await terminar(async () => {
  await Promise.all([computador([1440, 900], par(0)), computador([1366, 650], par(1)), celular([390, 664], par(0)), celular([375, 553], par(1))])
  await Promise.all([computador([1024, 768], ['2026.2', '2019.1', '2021.1']), celular([768, 1024], ['2026.2', '2020.1']), toques([1440, 900])])
}, 'Sweet Awards: 12 edições, todos os vencedores, no computador e no celular')
