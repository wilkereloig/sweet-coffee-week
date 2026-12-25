/* Registro da casa na tela (/quero-participar/), com verificação e envio FALSOS dentro do
   navegador: nada sai para a rede. Uso: SCW_BASE=http://localhost:3000 node tests/registro-navegador.mjs */
import { chromium } from 'playwright'
import assert from 'node:assert/strict'

const BASE = process.env.SCW_BASE || 'http://localhost:3000'
const PORTA = '**/functions/v1/enviar-formulario'
const TELAS = [[1440, 810], [1366, 650], [390, 664], [375, 553]]
const navegador = await chromium.launch()

async function abrir([w, h], { responde = 200, robo = true, caminho = '/quero-participar/' } = {}) {
  const c = await navegador.newContext({ viewport: { width: w, height: h }, isMobile: w < 900, hasTouch: w < 900 })
  const pedidos = []
  await c.route('**/*', (r) => (r.request().method() === 'GET' ? r.continue() : r.abort()))
  await c.route('https://challenges.cloudflare.com/**', (r) => r.fulfill({ contentType: 'text/javascript', body: robo ? 'window.turnstile={render:(e,o)=>{setTimeout(()=>o.callback("codigo-"+o.action),30);return 1},reset(){},remove(){}}' : '' }))
  await c.route(PORTA, (r) => { pedidos.push(r.request().postDataJSON()); return r.fulfill({ status: responde, contentType: 'application/json', body: JSON.stringify({ ok: responde === 200 }) }) })
  const p = await c.newPage()
  await p.goto(BASE + caminho)
  await p.waitForSelector('#f-nome')
  await p.waitForTimeout(250)
  return { c, p, pedidos }
}
const enviar = (p) => p.locator('form [type="submit"]').click()
async function preencher(p) {
  for (const [k, v] of Object.entries({ casa: 'Doceria da Ana', instagram: '@doceriadaana', cidade: 'Natal', nome: 'Ana Souza', whatsapp: '84999998888', email: 'ana@exemplo.com.br' })) await p.fill(`#f-${k}`, v)
  await p.selectOption('#f-tipo', 'Outro')
  await p.fill('#f-outro', 'Clube de assinatura')
}

await Promise.all(TELAS.map(async (tela) => {
  const nome = tela.join('x')
  { // vazio: não envia e leva ao primeiro campo
    const { c, p, pedidos } = await abrir(tela)
    await enviar(p)
    assert.equal(await p.evaluate(() => document.activeElement.id), 'f-casa', nome)
    assert.equal(pedidos.length, 0)
    /* certo: um envio, com o pacote de sempre, e a confirmação à vista, com foco */
    await preencher(p)
    await enviar(p)
    await p.waitForSelector('#enviado')
    await p.waitForTimeout(400)
    assert.equal(pedidos.length, 1)
    assert.equal(pedidos[0].formulario, 'quero_participar')
    assert.equal(pedidos[0].token, 'codigo-quero_participar')
    assert.deepEqual(pedidos[0].corpo.p_payload, { nome: 'Ana Souza', telefone: '(84) 99999-8888', email: 'ana@exemplo.com.br', empresa: 'Doceria da Ana', tipo: 'Outro: Clube de assinatura', instagram: '@doceriadaana', cidade: 'Natal' })
    const fim = await p.evaluate(() => { const r = document.getElementById('enviado').getBoundingClientRect(); return { foco: document.activeElement.id, a: r.top, b: r.bottom, h: innerHeight } })
    assert.equal(fim.foco, 'enviado', nome)
    assert.ok(fim.a >= 0 && fim.b <= fim.h, `${nome}: a confirmação ficou fora da tela ${JSON.stringify(fim)}`)
    await c.close()
  }
  for (const caso of [{ responde: 500 }, { robo: false }]) { // falhou: avisa, guarda as respostas e não diz que chegou
    const { c, p, pedidos } = await abrir(tela, caso)
    await preencher(p)
    await enviar(p)
    await p.waitForSelector('.pp-aviso')
    assert.equal(await p.locator('#enviado').count(), 0)
    assert.equal(await p.inputValue('#f-nome'), 'Ana Souza')
    assert.equal(pedidos.length, caso.robo === false ? 0 : 1, 'sem o código, nada é enviado')
    await c.close()
  }
  console.log('✓', nome)
}))
{
  const { c, p, pedidos } = await abrir([390, 844], { caminho: '/quero-participar/?demo' })
  await preencher(p); await enviar(p); await p.waitForSelector('#enviado')
  assert.equal(pedidos.length, 0, 'a demonstração não envia')
  await c.close(); console.log('✓ demonstração')
}
await navegador.close()
