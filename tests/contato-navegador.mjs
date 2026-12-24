/*
 * Contato no navegador, contra o BUILD (vite preview). Computador: os seis assuntos
 * e o caminho (escolher, abrir resposta, buscar, escrever); assunto, busca e
 * respostas moram na mesma tela, trocar nunca rola a página. Celular (no WebKit, o
 * motor do iPhone): assuntos e busca à vista, tocar desce às respostas, que vêm
 * todas numa lista, e o formulário inteiro logo abaixo.
 * NENHUMA mensagem chega ao banco: a porta de envio é respondida aqui mesmo.
 *   SCW_DIST=<pasta> node tests/contato-navegador.mjs   (build fora do projeto)
 *   SCW_BASE=http://localhost:3000 node tests/contato-navegador.mjs   (servidor já no ar)
 */
import { chromium, webkit } from 'playwright'
import { spawn, execSync } from 'node:child_process'
import FAQ from '../src/data/faqCentral.js'
import { ASSUNTOS, COMECE } from '../src/data/conteudo/contato.js'

const PORT = 5219
const BASE = process.env.SCW_BASE || `http://localhost:${PORT}`
const falhas = []
const confere = (cond, m) => { if (!cond) { falhas.push(m); console.log(`  ✗ ${m}`) } }
if (!process.env.SCW_BASE) try { await fetch(BASE, { signal: AbortSignal.timeout(1500) }); console.error(`✗ a porta ${PORT} já está ocupada`); process.exit(1) } catch { /* livre */ }
const args = ['vite', 'preview', '--port', String(PORT), '--strictPort']
if (process.env.SCW_DIST) args.push('--outDir', `"${process.env.SCW_DIST}"`)
const servidor = process.env.SCW_BASE ? null : spawn('npx', args, { shell: true, stdio: 'ignore' })
const parar = () => { if (servidor) try { process.platform === 'win32' ? execSync(`taskkill /pid ${servidor.pid} /T /F`, { stdio: 'ignore' }) : servidor.kill() } catch { /* já morto */ } }
for (let t = 0; t < 80; t++) { try { if ((await fetch(BASE)).ok) break } catch { await new Promise((r) => setTimeout(r, 350)) } }

const [navegador, safari] = await Promise.all([chromium.launch(), webkit.launch()])
async function pagina (w, h) {
  const cel = w <= 900
  const ctx = await (cel ? safari : navegador).newContext({ viewport: { width: w, height: h }, ...(cel ? { isMobile: true, hasTouch: true } : {}) })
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
  await p.waitForSelector('.ctt-assuntos button, .ctt-escolha button')
  await p.evaluate(() => document.fonts.ready)
  return p
}

const escolher = (p, i) => p.locator('.ctt-assuntos button').nth(i).click()

async function telas ([w, h]) {
  const p = await pagina(w, h)
  for (let i = -1; i < 6; i++) {
    if (i >= 0) { await escolher(p, i); await p.waitForTimeout(700) }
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
        cortado: [...document.querySelectorAll('.ctt-assuntos b, .ctt-abre h1, .ctt-respostas h2, .ctt-temas button, .ctt-mensagem button')].filter((x) => x.clientWidth > 1 && x.scrollWidth > x.clientWidth + 1).map((x) => x.textContent),
        baixos: [...document.querySelectorAll('.ctt-abre button, .ctt-abre input, .ctt-abre select, .ctt-respostas button, .ctt-respostas a, .ctt-respostas input, .ctt-respostas select')].filter((x) => !x.closest('[inert]') && !x.closest('.ctt-mensagem__nota') && alvo(x)).map((x) => x.textContent.slice(0, 30)),
        saindo: [...document.querySelectorAll('.ctt-assuntos button')].filter((x) => { const g = document.createRange(); g.selectNodeContents(x.querySelector('b')); return g.getBoundingClientRect().right > x.getBoundingClientRect().right - 6 }).map((x) => x.textContent),
        iguais: cards.every((c) => Math.abs(c.height - cards[0].height) < 1),
        rolou: scrollY,
        painel: document.querySelector('#ctt-respostas').getBoundingClientRect(),
        central: document.querySelector('.ctt-central').offsetHeight,
        escolhido: document.querySelector('.ctt-assuntos [aria-selected=true]')?.textContent,
        dono: document.querySelector('#ctt-respostas').getAttribute('aria-labelledby'),
        envio: document.querySelector('#ctt-campo-subject').value,
        medida: [innerWidth, document.querySelector('.ctt-abre').offsetHeight, document.querySelector('.ctt-respostas').offsetHeight],
      }
    })
    const rot = `${w} assunto ${i}`
    if (process.env.MEDIR) console.log(rot, r.medida.join(' '), r.escolhido, r.envio)
    confere(r.h1 === 1, `${rot}: ${r.h1} h1`)
    confere(r.lado <= 0, `${rot}: rola de lado ${r.lado}px`)
    confere(!r.fotos.length, `${rot}: imagem que não abriu: ${r.fotos}`)
    confere(!r.cortado.length, `${rot}: texto cortado: ${r.cortado.join(' | ')}`)
    confere(!r.baixos.length, `${rot}: alvo de toque baixo: ${r.baixos.join(' | ')}`)
    confere(!r.saindo.length, `${rot}: nome encosta na borda do card: ${r.saindo.join(' | ')}`)
    confere(r.iguais, `${rot}: cards de alturas diferentes`)
    if (i >= 0) {
      confere(r.rolou === 0, `${rot}: trocar de assunto rolou a página (${r.rolou}px)`)
      confere(r.central <= h + 1 && r.painel.top < h * 0.45, `${rot}: assunto e respostas não cabem juntos (${r.central}px, painel em ${Math.round(r.painel.top)}px)`)
      confere(r.escolhido, `${rot}: o assunto escolhido não aparece marcado`)
      confere(/^ctt-aba-/.test(r.dono), `${rot}: o painel não aponta para a aba`)
      confere(r.envio !== '', `${rot}: o formulário não recebeu o assunto`)
    }
    if (process.env.CAPTURAS && (i === -1 || i === 0 || i === 1 || i === 5)) {
      await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(300)
      await p.evaluate(() => Promise.all([...document.querySelectorAll('.ctt-central img')].map((x) => x.decode().catch(() => {}))))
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
  // abas: as setas andam e escolhem
  await p.locator('.ctt-assuntos button').first().click()
  await p.keyboard.press('ArrowRight')
  confere(await p.evaluate(() => document.activeElement.id === 'ctt-aba-casa' && document.activeElement.ariaSelected === 'true' && document.querySelectorAll('.ctt-assuntos [tabindex="0"]').length === 1), `${w}: a seta não trocou a aba`)
  // busca
  await p.fill('#ctt-busca', 'patrocinio')
  confere(/respostas? para/.test(await p.textContent('.ctt-respostas__conta')), `${w}: a busca não contou`)
  confere((await p.evaluate(() => scrollY)) === 0, `${w}: a busca rolou a página`)
  await p.press('#ctt-busca', 'Enter')
  await p.waitForTimeout(700)
  await p.click('.ctt-respostas__fim >> text=Limpar busca')
  confere((await p.inputValue('#ctt-busca')) === '', `${w}: a busca não limpou`)
  // envio: vazio mostra erro e não envia; o escrito sobrevive à falha
  await escolher(p, 3)
  await escrever(p, w)
  await p.context().close()
}

/* O formulário, com o assunto Imprensa já escolhido. */
async function escrever (p, w) {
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
  await p.waitForTimeout(500)
  const c = await p.evaluate(() => { const b = document.querySelector('.scw-form__feito').getBoundingClientRect(); return [b.top, innerHeight - b.bottom] })
  confere(c[0] >= 0 && c[1] >= 0, `${w}: a confirmação ficou fora da tela (${c.map(Math.round)})`)
}

/* ---- Celular e tablet em pé: leitura contínua ------------------------------ */
const daLista = (a) => !a ? COMECE.perguntas.length : a.perguntas ? a.perguntas.length : FAQ.perguntas.filter((q) => a.cats.includes(q.cat)).length
/* Espera a rolagem parar e devolve onde o elemento ficou. */
async function parada (p, sel) {
  await p.waitForFunction((s) => { const t = Math.round(document.querySelector(s).getBoundingClientRect().top); const ok = window.__t === t; window.__t = t; return ok }, sel, { polling: 160 })
  return p.evaluate((s) => Math.round(document.querySelector(s).getBoundingClientRect().top), sel)
}
async function leitura ([w, h]) {
  const p = await pagina(w, h)
  for (let i = -1; i < 6; i++) {
    const a = ASSUNTOS[i]
    const rot = `${w} ${a?.id || 'começo'}`
    if (a) {
      await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })) // o encaixe tiraria o botão de baixo do toque
      await p.waitForTimeout(350)
      await p.locator('.ctt-escolha button').nth(i).tap()
      await p.waitForFunction((t) => document.querySelector('#ctt-respostas h2')?.textContent.trim() === t, a.titulo)
      await p.waitForTimeout(250)
      const y = await parada(p, '#ctt-respostas')
      confere(Math.abs(y) <= 4, `${rot}: tocar no assunto parou a ${y}px das respostas`)
    }
    const r = await p.evaluate(() => {
      const pg = document.querySelector('.scw-pg--contato'); const cx = (x) => x.getBoundingClientRect()
      const texto = (x) => { const g = document.createRange(); g.selectNodeContents(x); return g.getBoundingClientRect() }
      const nosso = (s) => [...pg.querySelectorAll(s)].filter((x) => x.offsetParent && !x.closest('.scw-f2, .scw-sr, [inert]'))
      return {
        lado: document.documentElement.scrollWidth - innerWidth,
        h1: document.querySelectorAll('h1').length,
        escondido: pg.querySelectorAll('.scw-faixa, [role="tab"], dialog, .ctt-lida select').length,
        assuntos: nosso('.ctt-escolha button').length,
        marcado: pg.querySelector('.ctt-escolha [aria-pressed="true"] b')?.textContent || '',
        perguntas: nosso('.scw-perguntas__lista h3').filter((x) => cx(x).height >= 44).length,
        temas: nosso('.ctt-tema').length,
        baixos: nosso('button, input, select, .ctt-indice a').filter((x) => cx(x).height < 43.5).map((x) => x.textContent.slice(0, 30)),
        fora: [...nosso('.ctt-escolha b').map((x) => [x, x.closest('button')]), ...nosso('.ctt-indice a, .scw-perguntas__lista button > span, h1, h2, h3').map((x) => [x, pg])].filter(([x, d]) => texto(x).right > cx(d).right - 3).map(([x]) => x.textContent),
        miudo: nosso('p, a, b, span, label, button, li').filter((x) => [...x.childNodes].some((n) => n.nodeType === 3 && n.data.trim()) && parseFloat(getComputedStyle(x).fontSize) < 15).length,
        ordem: cx(document.querySelector('.ctt-mensagem__balao')).top - cx(document.querySelector('#ctt-respostas')).bottom,
        envio: document.querySelector('#ctt-campo-subject').value,
        logo: cx(document.querySelector('.scw-header a')).bottom, titulo: cx(document.querySelector('#ctt-titulo')).top, y: scrollY,
        busca: cx(document.querySelector('.ctt-busca')).bottom, abas: cx(document.querySelector('.scw-abas')).top,
      }
    })
    confere(r.h1 === 1 && r.lado <= 0, `${rot}: ${r.h1} h1, rola de lado ${r.lado}px`)
    confere(!r.escondido, `${rot}: ${r.escondido} aba, seletor ou carrossel no caminho da leitura`)
    confere(r.assuntos === 6, `${rot}: ${r.assuntos} assuntos à vista`)
    confere(r.perguntas === daLista(a), `${rot}: ${r.perguntas} perguntas na lista, são ${daLista(a)}`)
    confere(r.temas === (a?.cats?.length > 1 ? a.cats.length : 0), `${rot}: ${r.temas} temas`)
    confere(!r.baixos.length, `${rot}: alvo de toque baixo: ${r.baixos.join(' | ')}`)
    confere(!r.fora.length, `${rot}: texto passa da borda: ${r.fora.join(' | ')}`)
    confere(!r.miudo, `${rot}: ${r.miudo} texto(s) com menos de 15 px`)
    confere(r.ordem >= 0 && r.ordem < 100, `${rot}: o formulário não vem logo depois das respostas (${Math.round(r.ordem)}px)`)
    if (a) confere(r.marcado === a.rotulo && r.envio === a.envio, `${rot}: marcado "${r.marcado}", formulário "${r.envio}"`)
    else {
      confere(r.y === 0 && r.titulo >= r.logo, `${rot}: a logo cobre o título (${Math.round(r.logo)} × ${Math.round(r.titulo)})`)
      if (h >= 660) confere(r.busca <= r.abas, `${rot}: os assuntos e a busca não cabem na primeira tela (${Math.round(r.busca - r.abas)}px)`)
    }
  }
  await p.context().close()
}

async function toque ([w, h]) {
  const p = await pagina(w, h)
  const perguntas = p.locator('.ctt-lida .scw-perguntas__lista button')
  await perguntas.nth(1).tap()
  confere((await p.locator('.ctt-lida [aria-expanded="true"]').count()) === 2, `${w}: abrir uma resposta fechou a outra`)
  await perguntas.nth(1).tap()
  confere((await p.locator('.ctt-lida [aria-expanded="true"]').count()) === 1, `${w}: a resposta não fechou`)
  /* Índice dos temas. */
  await p.locator('.ctt-escolha button').first().tap()
  await p.waitForSelector('.ctt-indice a')
  await parada(p, '#ctt-respostas')
  await p.locator('.ctt-indice a').nth(4).tap()
  await p.waitForTimeout(250)
  const tema = await parada(p, '.ctt-tema:nth-of-type(5) h3')
  confere(tema >= 0 && tema < 60, `${w}: o índice parou a ${tema}px do tema`)
  /* Busca: sobe para o alto, com o resultado logo embaixo. */
  await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
  await p.tap('#ctt-busca')
  await p.keyboard.type('patrocinio')
  await p.waitForTimeout(250)
  const campo = await parada(p, '.ctt-busca')
  confere(campo >= 0 && campo < 60, `${w}: a busca parou a ${campo}px do alto`)
  confere(/respostas? para/.test(await p.textContent('.ctt-respostas__conta')), `${w}: a busca não contou`)
  await p.keyboard.press('Enter')
  await p.waitForTimeout(250)
  confere(Math.abs(await parada(p, '#ctt-respostas')) <= 4, `${w}: Enter não desceu ao resultado`)
  await p.locator('.ctt-lida > .scw-saiba').tap()
  confere((await p.inputValue('#ctt-busca')) === '', `${w}: a busca não limpou`)
  /* Atalho da abertura para o formulário. */
  await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
  await p.tap('.ctt-inicio p a')
  await p.waitForTimeout(250)
  const f = await parada(p, '.ctt-mensagem__balao')
  confere(f >= -4 && f < 60, `${w}: o atalho parou a ${f}px do formulário`)
  await p.locator('.ctt-escolha button').nth(3).tap()
  await escrever(p, w)
  await p.context().close()
}

try {
  await Promise.all([telas([1440, 900]), telas([1024, 768]), leitura([390, 664]), toque([390, 664])])
  await Promise.all([telas([1180, 820]), caminho([1440, 900]), leitura([320, 568]), leitura([768, 1024])])
} catch (e) { falhas.push(e.message) } finally { await Promise.all([navegador.close(), safari.close()]); parar() }
console.log(falhas.length ? `✗ ${falhas.length} falha(s)\n${falhas.join('\n')}` : '✓ Contato: seis assuntos no computador e no celular, e o caminho inteiro')
process.exit(falhas.length ? 1 : 0)
