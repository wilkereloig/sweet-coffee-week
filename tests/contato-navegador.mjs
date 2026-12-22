/*
 * Contato no navegador, contra o BUILD (vite preview): os seis assuntos em
 * cinco telas e o caminho (escolher, abrir resposta, buscar, escrever).
 * NENHUMA mensagem chega ao banco: a porta de envio é respondida aqui mesmo.
 *   SCW_DIST=<pasta> node tests/contato-navegador.mjs   (build fora do projeto)
 */
import { chromium } from 'playwright'
import { spawn, execSync } from 'node:child_process'

const PORT = 5219
const BASE = `http://localhost:${PORT}`
const falhas = []
const confere = (cond, m) => { if (!cond) { falhas.push(m); console.log(`  ✗ ${m}`) } }
try { await fetch(BASE, { signal: AbortSignal.timeout(1500) }); console.error(`✗ a porta ${PORT} já está ocupada`); process.exit(1) } catch { /* livre */ }
const args = ['vite', 'preview', '--port', String(PORT), '--strictPort']
if (process.env.SCW_DIST) args.push('--outDir', `"${process.env.SCW_DIST}"`)
const servidor = spawn('npx', args, { shell: true, stdio: 'ignore' })
const parar = () => { try { process.platform === 'win32' ? execSync(`taskkill /pid ${servidor.pid} /T /F`, { stdio: 'ignore' }) : servidor.kill() } catch { /* já morto */ } }
for (let t = 0; t < 80; t++) { try { if ((await fetch(BASE)).ok) break } catch { await new Promise((r) => setTimeout(r, 350)) } }

const navegador = await chromium.launch()
async function pagina (w, h) {
  const ctx = await navegador.newContext({ viewport: { width: w, height: h } })
  await ctx.addInitScript(() => localStorage.setItem('scw_privacidade', JSON.stringify({ v: 1, analise: false, em: Date.now(), ate: Date.now() + 864e5 * 180 })))
  const p = await ctx.newPage()
  p.setDefaultTimeout(10000)
  p.on('pageerror', (e) => falhas.push(`${w}: ${e.message}`))
  p.enviados = []
  p.resposta = 200
  await p.route(/supabase\.co/, (r) => {
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' } })
    if (/enviar-formulario/.test(r.request().url())) p.enviados.push(r.request().postDataJSON())
    return r.fulfill({ status: p.resposta, headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: p.resposta === 200 ? '{"ok":true}' : '{"error":"x"}' })
  })
  await p.goto(`${BASE}/contato`)
  await p.waitForSelector('.ctt-assuntos button')
  await p.evaluate(() => document.fonts.ready)
  return p
}

async function telas ([w, h]) {
  const p = await pagina(w, h)
  for (let i = -1; i < 6; i++) {
    if (i >= 0) { await p.locator('.ctt-assuntos button').nth(i).click(); await p.waitForTimeout(900) }
    const r = await p.evaluate(async () => {
      const fotos = [...document.querySelectorAll('.scw-pg--contato img')]
      fotos.forEach((x) => { x.loading = 'eager' })
      await Promise.all(fotos.map((x) => x.complete ? 0 : new Promise((ok) => { x.onload = x.onerror = ok; setTimeout(ok, 6000) })))
      const alvo = (x) => { const b = x.getBoundingClientRect(); return b.height && b.height < 43.5 }
      const cards = [...document.querySelectorAll('.ctt-assuntos button')].map((x) => x.getBoundingClientRect())
      return {
        h1: document.querySelectorAll('h1').length,
        lado: document.documentElement.scrollWidth - innerWidth,
        fotos: fotos.filter((x) => !x.naturalWidth).map((x) => x.src),
        cortado: [...document.querySelectorAll('.ctt-assuntos b, .ctt-abre h1, .ctt-respostas h2, .ctt-temas button, .ctt-mensagem button')].filter((x) => x.scrollWidth > x.clientWidth + 1).map((x) => x.textContent),
        baixos: [...document.querySelectorAll('.ctt-abre button, .ctt-abre input, .ctt-respostas button, .ctt-respostas a, .ctt-respostas input, .ctt-respostas select')].filter((x) => !x.closest('[inert]') && !x.closest('.ctt-mensagem__nota') && alvo(x)).map((x) => x.textContent.slice(0, 30)),
        saindo: [...document.querySelectorAll('.ctt-assuntos button')].filter((x) => { const g = document.createRange(); g.selectNodeContents(x.querySelector('b')); return g.getBoundingClientRect().right > x.getBoundingClientRect().right - 6 }).map((x) => x.textContent),
        iguais: cards.every((c) => Math.abs(c.height - cards[0].height) < 1),
        fim: cards.at(-1).bottom,
        topo: document.querySelector('#ctt-respostas-titulo').getBoundingClientRect().top,
        envio: document.querySelector('#ctt-campo-subject').value,
        medida: [innerWidth, Math.round(document.querySelector('.ctt-abre').offsetHeight), Math.round(document.querySelector('.ctt-respostas').offsetHeight)],
      }
    })
    const rot = `${w} assunto ${i}`
    if (process.env.MEDIR) console.log(rot, r.medida.join(' '), Math.round(r.topo), r.envio)
    confere(r.h1 === 1, `${rot}: ${r.h1} h1`)
    confere(r.lado <= 0, `${rot}: rola de lado ${r.lado}px`)
    confere(!r.fotos.length, `${rot}: imagem que não abriu: ${r.fotos}`)
    confere(!r.cortado.length, `${rot}: texto cortado: ${r.cortado.join(' | ')}`)
    confere(!r.baixos.length, `${rot}: alvo de toque baixo: ${r.baixos.join(' | ')}`)
    confere(!r.saindo.length, `${rot}: nome encosta na borda do card: ${r.saindo.join(' | ')}`)
    confere(r.iguais, `${rot}: cards de alturas diferentes`)
    if (i < 0 && w === 360) confere(r.fim <= h - 60, `${rot}: os seis assuntos passam da primeira tela (${Math.round(r.fim)}px)`)
    if (i >= 0) {
      confere(r.topo > 60 && r.topo < h * 0.6, `${rot}: o título das respostas ficou em ${Math.round(r.topo)}px`)
      confere(r.envio !== '', `${rot}: o formulário não recebeu o assunto`)
    }
    if (process.env.CAPTURAS && (i === -1 || i === 0 || i === 1 || i === 5)) {
      await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(300)
      await p.evaluate(() => Promise.all([...document.querySelectorAll('.ctt-assuntos img')].map((x) => x.decode())))
      await p.screenshot({ path: `${process.env.CAPTURAS}/contato-${w}-${i}.png`, fullPage: true })
    }
  }
  await p.context().close()
}

async function caminho ([w, h]) {
  const p = await pagina(w, h)
  // resposta abre e fecha a anterior
  await p.locator('.scw-perguntas__lista button').nth(0).click()
  await p.locator('.scw-perguntas__lista button').nth(1).click()
  confere((await p.locator('.scw-perguntas__lista [aria-expanded="true"]').count()) === 1, `${w}: duas respostas abertas`)
  // busca
  await p.fill('#ctt-busca', 'patrocinio')
  confere(/respostas? para/.test(await p.textContent('.ctt-respostas__conta')), `${w}: a busca não contou`)
  await p.press('#ctt-busca', 'Enter')
  await p.waitForTimeout(700)
  await p.click('.ctt-respostas__fim >> text=Limpar busca')
  confere((await p.inputValue('#ctt-busca')) === '', `${w}: a busca não limpou`)
  // envio: vazio mostra erro e não envia; o escrito sobrevive à falha
  await p.locator('.ctt-assuntos button').nth(3).click()
  await p.waitForTimeout(2600) // a porta recusa envio em menos de 3 s
  await p.click('.ctt-mensagem button[type=submit]')
  confere((await p.locator('.ctt-mensagem [aria-invalid]').count()) === 3, `${w}: faltou erro por campo`)
  await p.waitForFunction(() => document.activeElement.id === 'ctt-campo-message', null, { timeout: 2000 }).catch(() => confere(false, `${w}: o foco não foi ao primeiro erro`))
  confere(p.enviados.length === 0, `${w}: enviou vazio`)
  await p.fill('#ctt-campo-message', 'Teste')
  await p.fill('#ctt-campo-name', 'Teste')
  await p.fill('#ctt-campo-email', 'teste@example.com')
  p.resposta = 500
  await p.click('.ctt-mensagem button[type=submit]')
  await p.waitForSelector('.ctt-mensagem [role=alert]').catch(async () => { throw new Error(`${w}: sem aviso de falha: ${p.enviados.length} envio(s), foco em ${await p.evaluate(() => document.activeElement.id)}, ${(await p.textContent('.ctt-mensagem')).slice(0, 200)}`) })
  confere((await p.inputValue('#ctt-campo-message')) === 'Teste', `${w}: a mensagem se perdeu na falha`)
  p.resposta = 200
  await p.click('.ctt-mensagem button[type=submit]')
  await p.waitForSelector('.scw-form__feito')
  confere(JSON.stringify(p.enviados.at(-1)).includes('Imprensa e entrevistas'), `${w}: o assunto não foi no envio`)
  await p.context().close()
}

try {
  await Promise.all([[1440, 900], [1024, 768], [768, 1024], [360, 740], [1180, 820]].map(telas))
  await Promise.all([[1440, 900], [390, 844]].map(caminho))
} catch (e) { falhas.push(e.message) } finally { await navegador.close(); parar() }
console.log(falhas.length ? `✗ ${falhas.length} falha(s)\n${falhas.join('\n')}` : '✓ Contato: seis assuntos em cinco telas e o caminho inteiro')
process.exit(falhas.length ? 1 : 0)
