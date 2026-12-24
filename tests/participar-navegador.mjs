/*
 * Quero participar no navegador, contra o BUILD (vite preview): a escolha, as
 * duas páginas e o caminho até cada formulário.
 *   npm run build && npm run test:participar-navegador
 *   SCW_DIST=<pasta> node tests/participar-navegador.mjs   (build fora do projeto)
 *   SCW_BASE=http://localhost:3000 node tests/participar-navegador.mjs   (servidor já no ar)
 * O envio da proposta é interceptado: nada chega ao banco.
 */
import { chromium } from 'playwright'
import { spawn, execSync } from 'node:child_process'

const PORT = 5217
const BASE = process.env.SCW_BASE || `http://localhost:${PORT}`
const falhas = []
const confere = (cond, m) => { if (!cond) { falhas.push(m); console.log(`  ✗ ${m}`) } }
if (!process.env.SCW_BASE) try { await fetch(BASE, { signal: AbortSignal.timeout(1500) }); console.error(`✗ a porta ${PORT} já está ocupada`); process.exit(1) } catch { /* livre */ }
const args = ['vite', 'preview', '--port', String(PORT), '--strictPort']
if (process.env.SCW_DIST) args.push('--outDir', `"${process.env.SCW_DIST}"`)
const servidor = process.env.SCW_BASE ? null : spawn('npx', args, { shell: true, stdio: 'ignore' })
const parar = () => { if (servidor) try { process.platform === 'win32' ? execSync(`taskkill /pid ${servidor.pid} /T /F`, { stdio: 'ignore' }) : servidor.kill() } catch { /* já morto */ } }
for (let t = 0; t < 80; t++) { try { if ((await fetch(BASE)).ok) break } catch { await new Promise((r) => setTimeout(r, 350)) } }

const navegador = await chromium.launch()
async function pagina (w, h, reducedMotion = 'no-preference') {
  const ctx = await navegador.newContext({ viewport: { width: w, height: h }, reducedMotion })
  await ctx.addInitScript(() => localStorage.setItem('scw_privacidade', JSON.stringify({ v: 1, analise: false, em: Date.now(), ate: Date.now() + 864e5 * 180 })))
  const page = await ctx.newPage()
  page.setDefaultTimeout(8000)
  page.setDefaultNavigationTimeout(20000)
  page.on('pageerror', (e) => falhas.push(`${w}×${h}: ${e.message}`))
  return page
}

/* Texto que passa da caixa que o recorta, ou página que rola de lado. */
const medir = () => {
  const fora = []
  document.querySelectorAll('.scw-pg :is(h1, h2, h3, p, dt, dd, b, strong, .scw-bt)').forEach((e) => {
    const r = e.getBoundingClientRect()
    // Fora da conta: o que não está à vista (o momento fechado, medido aberto em `caminho`) e o título só para leitor de tela.
    if (r.width < 2 || getComputedStyle(e).visibility === 'hidden' || e.closest('[inert], .scw-nv')) return
    for (let a = e.parentElement; a && !a.matches('.scw-pg'); a = a.parentElement) {
      const o = getComputedStyle(a).overflowX
      if (/auto|scroll/.test(o)) return
      const q = a.getBoundingClientRect()
      if (o !== 'visible' && (r.right > q.right + 1 || r.bottom > q.bottom + 1 || r.left < q.left - 1)) { fora.push(e.textContent.trim().slice(0, 30)); return }
    }
    if (getComputedStyle(e).display !== 'inline' && e.scrollWidth > e.clientWidth + 2) fora.push(e.textContent.trim().slice(0, 30))
  })
  return { fora, lado: document.documentElement.scrollWidth - innerWidth, h1: document.querySelectorAll('h1').length }
}
async function telas ([w, h, reduz]) {
  await Promise.all(['', '/casas', '/marcas'].map(async (r) => {
    const p = await pagina(w, h, reduz ? 'reduce' : undefined)
    await p.goto(`${BASE}/participar${r}`)
    await p.waitForSelector('.scw-pg h1')
    await p.evaluate(() => document.fonts.ready)
    await p.waitForTimeout(700)
    const m = await p.evaluate(medir)
    const rot = `${w}×${h}${reduz ? ' reduzido' : ''} /participar${r}`
    confere(m.h1 === 1, `${rot}: ${m.h1} h1`)
    confere(m.lado <= 0, `${rot}: rola de lado ${m.lado}px`)
    confere(!m.fora.length, `${rot}: texto cortado: ${m.fora.join(' | ')}`)
    // A nota do combo nunca cobre o valor movimentado.
    if (r === '/marcas') confere(await p.evaluate(() => { const c = document.querySelector('.scw-nv__caixa').getBoundingClientRect(); return [...document.querySelectorAll('.scw-nv__card--valor .scw-nv__texto [aria-hidden], .scw-nv__card--valor .scw-nv__texto > span')].every((e) => { const g = document.createRange(); g.selectNodeContents(e); const t = g.getBoundingClientRect(); return t.right < c.left || t.bottom < c.top }) }), `${rot}: a nota cobre o número`)
    await p.context().close()
  }))
}

async function caminho ([w, h]) {
  const p = await pagina(w, h)
  const rota = () => new URL(p.url()).hash.replace('#', '') || new URL(p.url()).pathname
  const foco = () => p.evaluate(() => [document.activeElement?.tagName, scrollY])
  await p.goto(`${BASE}/participar`)
  await p.click('.qp-porta--casas .qp-porta__foto', { force: true }) // a porta inteira é o link
  await p.waitForSelector('.qp-casas')
  await p.waitForTimeout(150)
  confere(rota() === '/participar/casas', `${w}: a porta das casas levou a ${rota()}`)
  confere(String(await foco()) === 'H1,0', `${w}: foco/topo ao entrar em casas: ${await foco()}`)
  confere(!(await p.locator('#proposta, .scw-creditos').count()), `${w}: conteúdo de marca na página das casas`)
  confere((await p.getAttribute('#registro .scw-bt', 'href')) === '/quero-participar/#formulario', `${w}: registro sem a barra final ou fora do formulário`)
  await p.goBack()
  await p.waitForSelector('.qp-entrada').catch(() => falhas.push(`${w}: voltar não trouxe a escolha`))
  await p.goForward()
  await p.waitForSelector('.qp-casas')
  // Dois assuntos por tela: lado a lado no computador; no celular, em abas que trocam sem rolar.
  for (const dupla of ['.qp-aparece', '.qp-final']) {
    await p.evaluate((s) => document.querySelector(s).scrollIntoView({ behavior: 'instant' }), dupla)
    await p.waitForTimeout(400)
    const ver = () => p.evaluate((s) => { const d = document.querySelector(s); return { y: Math.round(scrollY), abas: [...d.querySelectorAll('[role=tab][id$="-aba"]')].map((x) => x.ariaSelected).join(), lados: [...d.querySelectorAll('.scw-dupla__lado')].filter((x) => x.offsetHeight).map((x) => x.id).join() } }, dupla)
    const antes = await ver()
    if (w > 900) { confere(!antes.abas && antes.lados.includes(','), `${w}: ${dupla} sem os dois painéis à vista: ${JSON.stringify(antes)}`); continue }
    await p.locator(`${dupla} [role=tab][aria-selected=true][id$="-aba"]`).focus()
    await p.keyboard.press('ArrowRight')
    await p.waitForTimeout(500)
    const depois = await ver()
    confere(antes.y === depois.y && antes.abas !== depois.abas && antes.lados !== depois.lados && !depois.lados.includes(','), `${w}: ${dupla} aba: ${JSON.stringify([antes, depois])}`)
  }
  // Cada momento da campanha, aberto, mostra o texto inteiro.
  if (w > 900) {
    for (let i = 0; i < await p.locator('.scw-abertas__lista li').count(); i++) {
      await p.locator('.scw-abertas__lista button').nth(i).focus()
      await p.waitForTimeout(700)
      const m = await p.evaluate(medir)
      confere(!m.fora.length, `${w}: momento ${i + 1} cortado: ${m.fora.join(' | ')}`)
    }
  }
  // O botão da abertura vai direto ao primeiro campo do pré-cadastro.
  confere(await p.locator('.scw-abre__texto .scw-bt[href="/quero-participar/#formulario"]').count() === 1, `${w}: o botão da abertura não leva ao formulário`)
  await p.click('.qp-troca .scw-bt')
  await p.waitForSelector('.qp-marcas')
  await p.waitForTimeout(150)
  confere(rota() === '/participar/marcas', `${w}: a troca levou a ${rota()}`)
  confere(String(await foco()) === 'H1,0', `${w}: foco/topo ao trocar: ${await foco()}`)
  confere(!(await p.locator('#registro, .scw-passos').count()), `${w}: conteúdo de casa na página das marcas`)
  confere(/Patrocinar ou apoiar/.test(await p.title()), `${w}: título da aba "${await p.title()}"`)

  // Onde a marca aparece: quatro abas, três exemplos cada, toda imagem abre; seta do teclado troca.
  for (let i = 0; i < 4; i++) {
    if (i) await p.keyboard.press('ArrowRight')
    else await p.locator('.scw-ex [role=tab]').first().click()
    await p.waitForTimeout(900)
    const e = await p.evaluate(async () => {
      const im = [...document.querySelectorAll('.scw-ex__lista img')]
      await Promise.all(im.map((x) => { x.loading = 'eager'; return x.decode().catch(() => {}) }))
      return { n: document.querySelectorAll('.scw-ex__lista li').length, aba: [...document.querySelectorAll('.scw-ex [role=tab]')].findIndex((t) => t.ariaSelected === 'true'), quebradas: im.filter((x) => !x.naturalWidth).length }
    })
    confere(e.n === 3 && e.aba === i && !e.quebradas, `${w}: exemplos da aba ${i}: ${JSON.stringify(e)}`)
  }

  let enviado = null
  await p.route('**/functions/v1/enviar-formulario', (r) => { enviado = r.request().postDataJSON(); return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"ok":true}' }) })
  await p.click('#proposta button[type=submit]')
  await p.waitForTimeout(150)
  confere((await p.locator('#proposta [aria-invalid=true]').count()) >= 3 && !enviado, `${w}: proposta vazia não foi barrada`)
  confere((await p.evaluate(() => document.activeElement?.id)) === 'cv-nome', `${w}: o erro não levou o foco ao primeiro campo`)
  await p.fill('#cv-nome', 'Teste'); await p.fill('#cv-empresa', 'Empresa Teste'); await p.fill('#cv-email', 'teste@exemplo.com')
  await p.click('#proposta button[type=submit]')
  // No celular a proposta tem duas partes: a primeira só avança, a segunda envia.
  if (w <= 900) {
    await p.waitForSelector('#proposta form[data-parte="1"]')
    confere(!enviado && await p.isVisible('#cv-mensagem'), `${w}: a primeira parte da proposta enviou ou não avançou`)
    await p.click('#proposta button[type=submit]')
  }
  await p.waitForSelector('#proposta [role=status]', { timeout: 4000 }).catch(() => falhas.push(`${w}: sem a confirmação do envio`))
  confere(enviado?.formulario === 'apoio', `${w}: a proposta foi para "${enviado?.formulario}"`)
  await p.context().close()
}

try {
  // De três em três: 21 páginas de uma vez estouravam o tempo de carregamento.
  const tamanhos = [[1440, 900], [1280, 720], [1024, 768], [1920, 1080], [768, 1024], [390, 844], [360, 740], [390, 844, true]]
  for (let i = 0; i < tamanhos.length; i += 3) await Promise.all(tamanhos.slice(i, i + 3).map(telas))
  await Promise.all([[1440, 900], [390, 844]].map(caminho))
} catch (e) { falhas.push(e.message) } finally { await navegador.close(); parar() }
console.log(falhas.length ? `\n${falhas.length} falha(s):\n- ${falhas.join('\n- ')}` : '\n✓ Quero participar: três telas em oito tamanhos e os dois caminhos')
process.exit(falhas.length ? 1 : 0)
