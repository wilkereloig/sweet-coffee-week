/*
 * Contato no navegador: os seis assuntos, a busca e o caminho até a mensagem, no computador e no
 * celular (WebKit). Trocar de assunto nunca rola a página no computador; no celular, desce às
 * respostas, todas numa lista, sem aba. NENHUMA mensagem chega ao banco (apoio-navegador.mjs).
 *   SCW_DIST=<pasta> node tests/contato-navegador.mjs · SCW_BASE=http://localhost:3000 node tests/contato-navegador.mjs
 */
import { abrirTeste } from './apoio-navegador.mjs'
import FAQ from '../src/data/faqCentral.js'
import { ASSUNTOS } from '../src/data/conteudo/contato.js'
import { contato } from '../src/data/conteudo/textos/contato.js'

const { confere, pagina, parada, geral, terminar } = await abrirTeste('Contato', 5219)
const LISTA = contato.assuntos.lista
const assunto = (id) => ASSUNTOS.find((a) => a.id === id)
const total = (a) => (a.perguntas ? a.perguntas.length : FAQ.perguntas.filter((q) => a.cats.includes(q.cat)).length)

async function assuntos(tela) {
  const p = await pagina(tela, '/contato')
  const cel = tela[0] <= 900
  await geral(p, `${tela} começo`)
  confere(await p.locator('.pp-contato-assuntos button').count() === 6, `${tela}: não são seis assuntos`)
  confere(await p.locator('.pp-contato-lista li').count() === contato.assuntos.perguntas.length, `${tela}: as perguntas de antes de escolher`)
  for (const [i, { id }] of LISTA.entries()) {
    if (id === 'opiniao') continue // vai direto à mensagem: ver `caminho`
    const rot = `${tela} ${id}`
    if (cel) { await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await p.waitForTimeout(150) }
    await p.locator('.pp-contato-assuntos button').nth(i).evaluate((b) => b.click())
    await p.waitForFunction((t) => document.querySelector('#ctt-painel-t')?.textContent.startsWith(t), (id === 'imprensa' ? contato.imprensa.titulo : assunto(id).titulo).slice(0, 12)).catch(() => confere(false, `${rot}: o painel não trocou`))
    const y = await parada(p, '#ctt-painel')
    if (cel) confere(Math.abs(y) <= 4, `${rot}: o toque parou a ${y}px das respostas`)
    else confere(await p.evaluate(() => scrollY) === 0, `${rot}: trocar de assunto rolou a página`)
    await geral(p, rot)
    const r = await p.evaluate(() => ({
      marcado: document.querySelectorAll('.pp-contato-assuntos [aria-pressed="true"]').length, envio: document.querySelector('#mensagem select').value, url: location.search,
      n: document.querySelectorAll('.pp-contato-lista li').length, abas: document.querySelectorAll('.pp-contato [role="tab"], .pp-contato .scw-faixa').length,
    }))
    confere(r.marcado === 1 && r.envio === assunto(id).envio && r.url === `?assunto=${id}`, `${rot}: assunto, mensagem ou endereço fora do lugar ${JSON.stringify(r)}`)
    if (cel) confere(r.abas === 0 && r.n === total(assunto(id)), `${rot}: ${r.n} perguntas à vista, são ${total(assunto(id))}; ${r.abas} aba`)
  }
  await p.context().close()
}

async function caminho(tela) {
  const p = await pagina(tela, '/contato')
  const bt = p.locator('.pp-contato-lista button.pp-contato-perg')
  await bt.nth(1).click()
  confere(await p.locator('.pp-contato-lista [aria-expanded="true"]').count() === 1, `${tela}: duas respostas abertas`)
  await p.fill('#ctt-busca', 'patrocinio')
  confere(/respostas? com/.test(await p.textContent('.pp-contato-painel__topo')), `${tela}: a busca sem acento não achou`)
  await p.fill('#ctt-busca', 'xyzxyz')
  confere((await p.textContent('.pp-contato-painel__topo')).includes(contato.assuntos.busca.vazio.slice(0, 12)), `${tela}: busca sem resultado não avisa`)
  await p.fill('#ctt-busca', '')
  /* Opinião vai direto à mensagem, com o assunto escolhido. */
  await p.locator('.pp-contato-assuntos button').nth(LISTA.findIndex((a) => a.id === 'opiniao')).click()
  const y = await parada(p, '#mensagem')
  confere(Math.abs(y) < 60, `${tela}: a mensagem parou a ${y}px`)
  confere(await p.inputValue('#mensagem select') === assunto('opiniao').envio, `${tela}: a opinião chegou sem assunto`)
  /* Vazio não envia; a falha guarda o texto; o envio confirma à vista. */
  await p.waitForTimeout(2700) // a porta recusa envio em menos de 3 s
  const enviar = p.locator('#mensagem button[type=submit]')
  await enviar.click()
  confere(await p.locator('#mensagem [aria-invalid="true"]').count() === 3 && p.enviados.length === 0, `${tela}: mensagem vazia não foi barrada`)
  await p.waitForFunction(() => document.activeElement.matches('#mensagem textarea'), null, { timeout: 1500 }).catch(() => confere(false, `${tela}: o foco não foi ao primeiro erro`)) // o foco vai no quadro seguinte ao clique
  await p.fill('#mensagem textarea', 'Teste'); await p.fill('#mensagem [name=name]', 'Teste'); await p.fill('#mensagem [name=email]', 'teste@example.com')
  p.resposta = 500
  await enviar.click()
  await p.waitForSelector('#mensagem [role=alert]')
  confere(await p.inputValue('#mensagem textarea') === 'Teste', `${tela}: a mensagem se perdeu na falha`)
  p.resposta = 200
  await enviar.click()
  await p.waitForFunction(() => !document.querySelector('#mensagem form'))
  await parada(p, '#ctt-form-t')
  const c = await p.evaluate(() => { const b = document.querySelector('#ctt-form-t').getBoundingClientRect(); return [b.top >= 0 && b.bottom <= innerHeight, document.activeElement.id] })
  confere(c[0] && c[1] === 'ctt-form-t', `${tela}: a confirmação ficou fora da tela ou sem foco ${c}`)
  confere(p.enviados.length === 2 && JSON.stringify(p.enviados.at(-1)).includes(assunto('opiniao').envio), `${tela}: o assunto não foi no envio`)
  await p.context().close()
}

async function links(tela) {
  for (const [rota, sel] of [['/contato?assunto=casa&guia', '#mensagem'], ['/contato#mensagem', '#mensagem'], ['/contato#imprensa', '#imprensa']]) {
    const p = await pagina(tela, rota)
    await p.waitForSelector(sel)
    await p.waitForTimeout(700)
    const y = await parada(p, sel)
    confere(Math.abs(y) < 60, `${tela} ${rota}: parou a ${y}px de ${sel}`)
    if (rota.includes('guia')) confere((await p.inputValue('#mensagem textarea')).length > 20, `${tela}: o pedido do Guia não veio começado`)
    await p.context().close()
  }
}

await terminar(async () => {
  await Promise.all([assuntos([1440, 900]), assuntos([390, 664]), caminho([1440, 900]), caminho([390, 664])])
  await Promise.all([assuntos([1024, 768]), assuntos([320, 568]), links([1440, 900]), links([390, 664])])
}, 'Contato: seis assuntos, busca, links e a mensagem, no computador e no celular')
