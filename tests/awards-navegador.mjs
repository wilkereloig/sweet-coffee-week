/*
 * Sweet Awards no navegador. Computador: palco, todas as categorias com quem venceu e a linha do tempo numa tela; a cortina
 * fecha, o resultado muda e ela abre, com a foto inteira e os nomes dentro do pódio. Celular (WebKit): o palco no alto, tudo
 * escrito embaixo, tocar numa categoria leva ao palco. Todo vencedor do dado aparece.
 *   SCW_DIST=<pasta> node tests/awards-navegador.mjs [--parte=computador|celular|toques]
 *   SCW_BASE=http://localhost:3000 node tests/awards-navegador.mjs
 */
import { abrirTeste } from './apoio-navegador.mjs'
import { AWARDS_DADOS } from '../src/data/handoff/awardsData.js'

const { confere, pagina, parada, geral, terminar } = await abrirTeste('Sweet Awards', 5218)
const EDICOES = AWARDS_DADOS.edicoes.map((e) => e.code)
const nomesDe = (code) => { const e = AWARDS_DADOS.edicoes.find((x) => x.code === code); return [...new Set([...e.cats.flatMap((c) => c.pod.flatMap((p) => p.nomes)), ...(e.mencao?.nomes || [])])] }
const faltam = (texto, code) => { const t = texto.toLowerCase(); return nomesDe(code).filter((n) => !t.includes(n.toLowerCase().split(/[\s-]/)[0])) }
const linha = (p, code) => p.locator(`.ed-linha a[href$="/${code}"]`)
const aberta = (p) => p.waitForSelector('.pp-awards-palco.is-aberta')
/* Os nomes cabem no degrau deles e a foto aparece inteira entre as cortinas. */
const palco = () => {
  const fora = [], F = document.querySelector('.pp-awards-foto').getBoundingClientRect(), [E, D] = [...document.querySelectorAll('.pp-awards-cortina')].map((c) => c.getBoundingClientRect())
  for (const f of document.querySelectorAll('.pp-awards-degraus__frente')) {
    const caixa = f.getBoundingClientRect()
    for (const n of f.querySelectorAll('button')) { const r = n.getBoundingClientRect(); if (r.bottom > caixa.bottom || r.right > caixa.right + 1) fora.push(`${n.textContent} sai do degrau`) }
  }
  if (E.right > F.left + 14 || D.left < F.right - 14) fora.push(`a cortina cobre a foto (${Math.round(E.right - F.left)}, ${Math.round(F.right - D.left)})`)
  if (F.height < 128) fora.push(`foto com ${Math.round(F.height)}px`)
  return fora
}

async function computador(tela, codigos) {
  const p = await pagina(tela, `/sweet-awards/${codigos[0]}`)
  await p.emulateMedia({ reducedMotion: 'reduce' }) // a troca de cortina é medida em toques()
  for (const code of codigos) {
    if (await linha(p, code).getAttribute('aria-current') === null) await linha(p, code).click()
    await p.waitForSelector(`.ed-linha a[href$="/${code}"][aria-current]`)
    await aberta(p)
    let texto = ''
    const juris = await p.locator('.pp-awards-juri button').count()
    for (let j = 0; j < Math.max(1, juris); j++) {
      if (juris) await p.locator('.pp-awards-juri button').nth(j).click()
      const abas = p.locator('.pp-awards-cats [role=tab]')
      for (let n = 0; n < await abas.count(); n++) {
        await abas.nth(n).click()
        await p.waitForTimeout(160); await aberta(p)
        const r = await p.evaluate(() => ({ texto: document.querySelector('#aw-palco ol').textContent, certa: document.querySelector('[aria-selected=true]').id === document.querySelector('#aw-palco').getAttribute('aria-labelledby') }))
        texto += r.texto
        const fora = await p.evaluate(palco)
        confere(r.certa && !fora.length, `${tela} ${code} ${await abas.nth(n).textContent()}: ${r.certa} ${fora}`)
      }
    }
    confere(!faltam(texto, code).length, `${tela} ${code}: faltam ${faltam(texto, code)}`)
    const r = await p.evaluate(() => { const l = document.querySelector('.pp-awards-lado'), t = document.querySelector('.pp-awards-tela'), b = l.querySelector('footer a').getBoundingClientRect(); return { passa: l.scrollHeight - l.clientHeight, altura: t.offsetHeight - innerHeight, y: scrollY, solto: l.querySelector('footer a').contains(document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2)) } })
    confere(r.passa <= 1 && r.altura <= 2 && r.y === 0 && r.solto, `${tela} ${code}: a coluna passa ${r.passa}, a tela passa ${r.altura}, rolou ${r.y}, botão livre ${r.solto}`)
    await geral(p, `${tela} ${code}`)
  }
  await p.context().close()
}

async function toques(tela) {
  const p = await pagina(tela, '/sweet-awards/2026.2')
  await aberta(p)
  /* A cortina fecha antes de o resultado mudar e abre na foto nova. */
  const primeiro = () => p.locator('.pp-awards-degraus .is-lugar-1').textContent()
  const antes = await primeiro()
  await p.locator('.pp-awards-cats [role=tab]').nth(1).click()
  await p.waitForFunction(() => !document.querySelector('.pp-awards-palco').classList.contains('is-aberta'))
  confere(await primeiro() === antes, `${tela}: o resultado mudou com a cortina aberta`)
  await aberta(p)
  confere(await primeiro() !== antes, `${tela}: a cortina abriu no mesmo resultado`)
  /* Tocar numa casa mostra a foto dela. */
  await p.waitForTimeout(1300)
  await p.locator('.pp-awards-degraus .is-lugar-3 button').click()
  const alt = await p.locator('.pp-awards-foto img.is-atual').getAttribute('alt'), casa = await p.locator('.pp-awards-degraus .is-lugar-3 button').textContent()
  confere(alt.includes(casa), `${tela}: a foto é "${alt}", a casa é ${casa}`)
  /* A categoria escolhida continua na edição seguinte que a tiver; as setas andam; o Voltar desfaz. */
  await p.locator('.pp-awards-cats [aria-selected=true]').focus()
  await p.keyboard.press('ArrowDown')
  const nome = p.locator('.pp-awards-cats [aria-selected=true] b')
  const rotulo = await nome.textContent()
  confere(await p.evaluate(() => document.activeElement.ariaSelected === 'true' && document.querySelectorAll('.pp-awards-cats [tabindex="0"]').length === 1), `${tela}: a seta não trocou de categoria`)
  await linha(p, '2026.1').click()
  await p.waitForSelector('.ed-linha a[href$="/2026.1"][aria-current]')
  if ((await p.locator('.pp-awards-cats [role=tab] b').allTextContents()).includes(rotulo)) confere(await nome.textContent() === rotulo, `${tela}: a categoria não acompanhou a edição`)
  confere(await p.locator('#super-sweet-lovers').count() === 0, `${tela}: Super Sweet Lovers fora da Cartoon`)
  await p.goBack()
  await p.waitForSelector('.ed-linha a[href$="/2026.2"][aria-current]').catch(() => confere(false, `${tela}: o Voltar não desfez a troca`))
  await p.locator('.pp-awards-desce').click()
  await p.waitForFunction(() => Math.abs(document.querySelector('#super-sweet-lovers').getBoundingClientRect().top) < 4).catch(() => confere(false, `${tela}: não desceu aos Super Sweet Lovers`))
  await p.context().close()
}

async function celular(tela, codigos) {
  const p = await pagina(tela, `/sweet-awards/${codigos[0]}`)
  for (const [i, code] of codigos.entries()) {
    if (i) {
      await p.locator('.ed-troca__nome').tap()
      await p.locator(`.ed-folha a[href$="/${code}"]`).evaluate((a) => a.click())
      await p.waitForFunction((c) => location.pathname.endsWith(c), code)
    }
    await p.waitForTimeout(500); await aberta(p); await p.waitForTimeout(1200)
    confere(await p.evaluate(() => scrollY) < 2, `${tela} ${code}: a edição não abriu no palco`)
    const r = await p.evaluate(() => ({ texto: document.querySelector('.pp-awards-lida').textContent, abas: document.querySelectorAll('.pp-awards [role=tab], .pp-awards .scw-faixa').length }))
    confere(!faltam(r.texto, code).length && !r.abas, `${tela} ${code}: faltam ${faltam(r.texto, code)}, ${r.abas} abas`)
    const alto = await p.evaluate(() => document.querySelector('.pp-awards-palco').getBoundingClientRect().bottom - document.querySelector('.ed-troca').getBoundingClientRect().top)
    confere(Math.abs(alto) <= 2, `${tela} ${code}: o palco termina a ${Math.round(alto)}px da linha do tempo`)
    const fora = await p.evaluate(palco)
    confere(!fora.length, `${tela} ${code}: ${fora}`)
    await geral(p, `${tela} ${code}`)
  }
  /* Tocar na última categoria volta ao palco, com ela. */
  const ultima = p.locator('.pp-awards-lida ul button').last()
  const nome = (await ultima.getAttribute('aria-label')).replace('Ver as fotos de ', '')
  await ultima.evaluate((b) => b.click())
  await p.waitForFunction(() => scrollY < 2).catch(() => confere(false, `${tela}: não voltou ao palco`))
  confere((await p.locator('.pp-awards-abre h2').textContent()).startsWith(nome), `${tela}: o palco não mostra ${nome}`)
  await p.context().close()
}

const par = (n) => EDICOES.filter((_, i) => i % 2 === n), parte = process.argv.find((a) => a.startsWith('--parte='))?.slice(8)
const PARTES = {
  computador: () => Promise.all([computador([1440, 810], par(0)), computador([1366, 640], par(1)), computador([1024, 768], ['2026.2', '2019.1', '2021.1'])]),
  celular: () => Promise.all([celular([390, 664], par(0)), celular([375, 553], par(1)), celular([768, 1024], ['2026.2', '2020.1'])]),
  toques: () => toques([1440, 900]),
}
await terminar(async () => { for (const [nome, faz] of Object.entries(PARTES)) if (!parte || parte === nome) await faz() }, 'Sweet Awards: 12 edições, todos os vencedores, no computador e no celular')
