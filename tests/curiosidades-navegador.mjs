/*
 * Curiosidades no navegador: no celular tudo se lê descendo o dedo (sem carta para
 * virar, carrossel ou lista escondida); no computador, tela a tela.
 *   SCW_DIST=<pasta> node tests/curiosidades-navegador.mjs   (build fora do projeto)
 *   SCW_BASE=http://localhost:3000 node tests/curiosidades-navegador.mjs   (servidor já no ar)
 * O celular roda no WebKit, o motor do iPhone.
 */
import { chromium, webkit } from 'playwright'
import { spawn, execSync } from 'node:child_process'

const PORT = 5237
const BASE = process.env.SCW_BASE || `http://localhost:${PORT}`
const falhas = []
const confere = (cond, m) => { if (!cond) { falhas.push(m); console.log(`  ✗ ${m}`) } }
if (!process.env.SCW_BASE) try { await fetch(BASE, { signal: AbortSignal.timeout(1500) }); console.error(`✗ a porta ${PORT} já está ocupada`); process.exit(1) } catch { /* livre */ }
const args = ['vite', 'preview', '--port', String(PORT), '--strictPort']
if (process.env.SCW_DIST) args.push('--outDir', `"${process.env.SCW_DIST}"`)
const servidor = process.env.SCW_BASE ? null : spawn('npx', args, { shell: true, stdio: 'ignore' })
const parar = () => { if (servidor) try { process.platform === 'win32' ? execSync(`taskkill /pid ${servidor.pid} /T /F`, { stdio: 'ignore' }) : servidor.kill() } catch { /* já morto */ } }
for (let t = 0; t < 80; t++) { try { if ((await fetch(BASE)).ok) break } catch { await new Promise((r) => setTimeout(r, 350)) } }

const [safari, chrome] = await Promise.all([webkit.launch(), chromium.launch()])
async function pagina (motor, w, h, toque) {
  const ctx = await motor.newContext({ viewport: { width: w, height: h }, ...(toque ? { isMobile: true, hasTouch: true } : {}) })
  await ctx.addInitScript(() => localStorage.setItem('scw_privacidade', JSON.stringify({ v: 1, analise: false, em: Date.now(), ate: Date.now() + 864e5 * 180 })))
  const p = await ctx.newPage()
  p.setDefaultTimeout(8000)
  p.on('pageerror', (e) => falhas.push(`${w}x${h}: ${e.message}`))
  await p.goto(`${BASE}/curiosidades`, { timeout: 30000 })
  await p.waitForSelector('#cu-titulo')
  return p
}

/* As fileiras de combos: foto inteira (sem corte) e mesma altura em cada fileira. */
const grade = () => {
  const ruins = []
  document.querySelectorAll('.cu-casa__grade ul').forEach((ul, i, todas) => {
    const cx = [...ul.querySelectorAll('.cu-casa__foto')].map((f) => f.getBoundingClientRect())
    if (Math.max(...cx.map((c) => c.height)) - Math.min(...cx.map((c) => c.height)) > 2) ruins.push(`fileira ${i} desigual`)
    if (cx.length > 1 && Math.abs(cx.at(-1).right - ul.getBoundingClientRect().right) > 2) ruins.push(`fileira ${i} não fecha a largura`)
    ul.querySelectorAll('.cu-casa__foto:not([data-tema]) img').forEach((im) => { const c = im.getBoundingClientRect(); if (Math.abs(c.width / c.height - im.naturalWidth / im.naturalHeight) > .03) ruins.push(`foto cortada na fileira ${i}`) })
  })
  return ruins
}
/* Só as à vista (a escondida nunca carrega), com prazo: `decode` pode não responder no WebKit. */
const imagens = (p, sel) => p.evaluate(async (s) => {
  const im = [...document.querySelectorAll(s)].filter((x) => x.offsetParent)
  await Promise.race([Promise.all(im.map((x) => { x.loading = 'eager'; return x.complete ? null : new Promise((r) => { x.onload = x.onerror = r }) })), new Promise((r) => setTimeout(r, 8000))])
  return im.filter((x) => !x.naturalWidth).length
}, sel)

async function celular (w, h) {
  const p = await pagina(safari, w, h, true)
  const c = `${w}x${h}`
  const m = await p.evaluate(() => {
    const vis = (e) => e.getBoundingClientRect().height > 1 && getComputedStyle(e).visibility !== 'hidden'
    const pg = document.querySelector('.scw-pg--curiosidades')
    const pos = [...pg.querySelectorAll('.scw-ranking li')].map((e) => e.getBoundingClientRect())
    const secoes = [...pg.querySelectorAll('[data-tela]')].map((e) => e.getBoundingClientRect())
    const nomes = [...pg.querySelectorAll('.scw-ranking h3')].filter((e) => { const li = e.closest('li').getBoundingClientRect(), r = e.getBoundingClientRect(); return r.right > li.right || r.bottom > li.bottom || r.top < li.top })
    return {
      historias: [...pg.querySelectorAll('.cu-lida')].filter((li) => [...li.querySelectorAll('h2, .cu-lida__resposta, .cu-lida__texto, a')].filter(vis).length === 4).length,
      sobra: document.documentElement.scrollWidth - innerWidth,
      faixas: pg.querySelectorAll('.scw-faixa, .scw-faixa-controle').length,
      posicoes: pos.length, encavaladas: pos.filter((r, i) => i && r.top < pos[i - 1].bottom - 15) /* 14 px = a entrada da lista */.length, larguras: new Set(pos.map((r) => Math.round(r.width))).size, nomes: nomes.length,
      invade: secoes.filter((r, i) => i && r.top < secoes[i - 1].bottom - 1).length,
      toque: [...pg.querySelectorAll('a, button, input')].filter(vis).filter((e) => e.getBoundingClientRect().height < 43.5).map((e) => e.textContent.slice(0, 24)),
      letra: [...pg.querySelectorAll('h1, h2, h3, p, a, b, small, span')].filter((e) => vis(e) && !e.closest('.scw-sr') && [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()) && parseFloat(getComputedStyle(e).fontSize) < 15).length,
    }
  })
  confere(m.historias === 12, `${c}: ${m.historias} de 12 histórias abertas`)
  confere(m.posicoes === 10 && !m.encavaladas && m.larguras === 1 && !m.nomes, `${c}: ranking fora da lista: ${JSON.stringify(m)}`)
  confere(m.sobra <= 0 && !m.faixas && !m.invade, `${c}: rola de lado, tem carrossel ou uma seção invade a outra: ${JSON.stringify(m)}`)
  confere(!m.toque.length && !m.letra, `${c}: toque ou letra pequena: ${JSON.stringify(m)}`)
  confere(await p.evaluate(() => { const m = document.querySelector('.cu-chamada .scw-chamada__marca').getBoundingClientRect(), b = document.querySelector('.cu-chamada .scw-bt').getBoundingClientRect(); return !m.width || m.left >= b.right || m.bottom <= b.top }), `${c}: o ícone encosta no botão da chamada`)
  confere(!(await imagens(p, '.scw-pg--curiosidades img')), `${c}: imagem que não abre`)
  // Buscar e escolher: a lista rola para baixo, fecha ao tocar e a casa aparece à vista.
  for (const [termo, nome] of [['maestro', /Maestro/], ['adocee', /Adocee/], ['bocaditos', /Bocaditos/]]) {
    await p.locator('#cu-busca').tap()
    await p.waitForTimeout(350)
    const lista = await p.locator('.cu-casa__painel').evaluate((e) => ({ ve: getComputedStyle(e).visibility, rola: e.scrollHeight > e.clientHeight && e.scrollWidth <= e.clientWidth }))
    confere(lista.ve === 'visible' && lista.rola, `${c}: a lista de casas não abriu rolando para baixo`)
    await p.fill('#cu-busca', termo)
    await p.locator('.cu-casa__lista button').first().tap()
    await p.waitForTimeout(500)
    await imagens(p, '.cu-casa__grade img')
    await p.waitForTimeout(100)
    const e = await p.evaluate(() => ({ nome: document.querySelector('.cu-casa__cabeca h3').textContent, topo: document.querySelector('.cu-casa__cabeca').getBoundingClientRect().top, tela: innerHeight, painel: getComputedStyle(document.querySelector('.cu-casa__painel')).visibility }))
    confere(nome.test(e.nome) && e.topo > 0 && e.topo < e.tela && e.painel === 'hidden', `${c}: escolher "${termo}": ${JSON.stringify(e)}`)
    const g = await p.evaluate(grade)
    confere(!g.length, `${c}: criações de ${e.nome}: ${g.join(', ')}`)
  }
  await p.locator('.cu-convite li button').first().tap()
  await p.waitForSelector('.cu-teste')
  confere(!(await p.locator('[data-leitura]').count()), `${c}: o teste entrou no modo leitura`)
  await p.context().close()
}

async function computador (w, h) {
  const p = await pagina(chrome, w, h)
  const c = `${w}x${h}`
  confere((await p.locator('.cu-carta').count()) === 12 && !(await p.locator('.cu-lida, .cu-casa__grade').count()), `${c}: o computador perdeu as cartas ou as galerias`)
  await p.waitForTimeout(900)
  await p.locator('.cu-carta__frente').first().click()
  await p.waitForTimeout(900)
  confere(await p.evaluate(() => { const v = document.querySelector('.cu-carta__verso'); return getComputedStyle(v).visibility === 'visible' && v.contains(document.activeElement) }), `${c}: a carta não virou`)
  await p.context().close()
}

try {
  await Promise.all([[320, 568], [390, 664], [768, 1024]].map(([w, h]) => celular(w, h)))
  await Promise.all([celular(430, 932), computador(1440, 810), computador(1024, 768)])
} catch (e) { falhas.push(e.message) } finally { await Promise.all([safari.close(), chrome.close()]); parar() }
console.log(falhas.length ? `\n${falhas.length} falha(s):\n- ${falhas.join('\n- ')}` : '\n✓ Curiosidades: leitura no celular e telas no computador')
process.exit(falhas.length ? 1 : 0)
