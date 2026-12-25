/*
 * Registro do interesse da casa (/quero-participar/). Desde 25/12/2026 é página do site; o que
 * vai para o banco segue o contrato da página antiga, guardada em docs/_arquivo/.
 * Na tela, com envio falso dentro do navegador: tests/registro-navegador.mjs.
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { VAZIO, dadosDoRegistro, registrarCasa } from '../src/lib/registroDaCasa.js'
import { criarEnvioProtegido } from '../src/lib/enviarFormulario.js'
import { formulario } from '../src/data/conteudo/textos/formulario.js'

const ler = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8')
const ANTIGA = ler('docs/_arquivo/quero-participar-2026-08.html')
const PAGINA = ler('src/pages/registro/Pagina.jsx')
const ROBO = ler('src/pages/registro/useTurnstile.js')
const CHEIO = { ...VAZIO, nome: ' Ana Souza ', whatsapp: '(84) 99999-8888', email: 'ana@exemplo.com.br', casa: 'Doceria da Ana', tipo: 'Doceria', instagram: '@doceriadaana', cidade: 'Natal' }

test('os sete campos chegam com os nomes e na ordem da página antiga', () => {
  const ordem = [...ANTIGA.match(/const ORDEM = \[([^\]]*)\]/)[1].matchAll(/'(\w+)'/g)].map((m) => m[1])
  assert.deepEqual(Object.keys(dadosDoRegistro(CHEIO)), ordem)
  assert.equal(dadosDoRegistro(CHEIO).nome, 'Ana Souza')
})

test('"Outro" leva o que a pessoa escreveu', () => {
  assert.equal(dadosDoRegistro({ ...CHEIO, tipo: 'Outro', outro: 'Clube de assinatura' }).tipo, 'Outro: Clube de assinatura')
})

test('as opções de tipo são as mesmas, com o mesmo texto', () => {
  const antes = [...ANTIGA.match(/<select id="tipo"[\s\S]*?<\/select>/)[0].matchAll(/<option(?: data-abre="tipoOutro")?>([^<]+)</g)].map((m) => m[1])
  const agora = [...PAGINA.match(/const TIPOS = \[(.*)\]/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1])
  assert.deepEqual(agora, antes)
})

test('o pacote enviado é o mesmo: formulário, corpo, armadilha, hora e código', async () => {
  const antes = globalThis.fetch
  let pedido
  globalThis.fetch = async (url, op) => { pedido = { url, corpo: JSON.parse(op.body) }; return new Response('{"ok":true}', { status: 200 }) }
  try {
    assert.equal(await registrarCasa(CHEIO, criarEnvioProtegido({ token: () => 'codigo', armadilha: () => '' })), true)
  } finally { globalThis.fetch = antes }
  assert.equal(pedido.url, ANTIGA.match(/funcaoEnvio: '([^']+)'/)[1])
  assert.deepEqual(Object.keys(pedido.corpo), ['formulario', 'corpo', 'armadilha', 'aberto_em', 'token'])
  assert.equal(pedido.corpo.formulario, 'quero_participar')
  assert.deepEqual(pedido.corpo.corpo, { p_payload: dadosDoRegistro(CHEIO) })
  assert.equal(pedido.corpo.token, 'codigo')
})

test('só afirma que chegou quando a gravação confirma', async () => {
  assert.equal(await registrarCasa(CHEIO, async () => ({ error: new Error('x') })), false)
  assert.equal(await registrarCasa(CHEIO, async () => { throw new Error('rede') }), false)
  assert.equal(await registrarCasa(CHEIO, async () => ({ error: null })), true)
})

test('verificação anti-robô: a mesma chave e ação; sem código, não envia', () => {
  const chave = ANTIGA.match(/turnstileSiteKey: '([^']+)'/)[1]
  assert.ok(ROBO.includes(`'${chave}'`))
  assert.match(ROBO, /action: 'quero_participar'/)
  const semCodigo = PAGINA.indexOf("if (!token())"), envio = PAGINA.indexOf('await registrarCasa(')
  assert.ok(semCodigo > 0 && semCodigo < envio, 'a guarda vem antes do envio')
  assert.doesNotMatch(PAGINA + ROBO, /id="turnstile"/, 'esse id vira window.turnstile e mata a verificação')
})

test('toda pergunta tem rótulo e aviso de erro, e o texto não promete vaga', () => {
  for (const k of Object.keys(VAZIO)) assert.ok(formulario.campos.itens[k].rotulo && formulario.campos.itens[k].erro, k)
  assert.match(formulario.campos.aviso, /não garante vaga/)
})
