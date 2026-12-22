import test from 'node:test'
import assert from 'node:assert/strict'
import FAQ_DADOS from '../src/data/faqCentral.js'

/*
 * Guarda da central de dúvidas (redesign 2026). A busca da página Contato casa
 * múltiplos termos contra pergunta + resposta + palavras-chave + rótulo do
 * assunto + id, e cada resposta pode apontar para uma chave de `links`. Se um
 * item quebrar esse contrato, a pergunta some do filtro ou o link vira ruído.
 */

const { categorias, perguntas, links } = FAQ_DADOS

test('85 perguntas em 9 assuntos (+ "todas" no índice), sem a Rota da Doçura', () => {
  assert.equal(perguntas.length, 85)
  assert.equal(categorias.length, 10)
  assert.ok(!perguntas.some((q) => q.cat === 'rota'), 'a Rota voltou sem revisão do texto')
  assert.equal(categorias[0][0], 'todas')
})

test('ids são únicos', () => {
  const ids = perguntas.map((q) => q.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('todo `cat` existe no índice de assuntos', () => {
  const conhecidas = new Set(categorias.map(([id]) => id))
  for (const q of perguntas) {
    assert.ok(conhecidas.has(q.cat), `assunto desconhecido em "${q.id}": ${q.cat}`)
  }
})

test('todo assunto tem pelo menos uma pergunta', () => {
  for (const [id] of categorias) {
    if (id === 'todas') continue
    assert.ok(perguntas.some((q) => q.cat === id), `assunto vazio: ${id}`)
  }
})

test('toda pergunta tem texto e ao menos um parágrafo de resposta', () => {
  for (const q of perguntas) {
    assert.ok(q.p && q.p.trim().length > 0, `pergunta sem texto: ${q.id}`)
    assert.ok(Array.isArray(q.r) && q.r.length > 0, `resposta vazia: ${q.id}`)
  }
})

test('`link` aponta para uma chave existente de `links`', () => {
  for (const q of perguntas) {
    if (!q.link) continue
    assert.ok(q.link in links, `link inexistente em "${q.id}": ${q.link}`)
  }
})

test('links pendentes seguem null — não viram link quebrado', () => {
  for (const chave of ['mapa', 'regulamentoRota', 'regulamentoAwards', 'areaAvaliacao', 'pressKit']) {
    assert.equal(links[chave], null, `${chave} deixou de ser null: confira se a rota existe mesmo`)
  }
})

test('imprensa aponta para uma rota que existe de verdade (contato)', () => {
  assert.equal(links.imprensa.rota, 'contato')
})

/* "Comece por aqui" (src/data/conteudo/contato.js) é uma seleção editorial por
   id. Um id errado não quebra nada visível: a pergunta só some da lista, em
   silêncio. Aqui ele reprova. */
test('"Comece por aqui" só aponta para perguntas que existem', async () => {
  const { COMECE } = await import('../src/data/conteudo/contato.js')
  const ids = new Set(perguntas.map((p) => p.id))
  assert.ok(COMECE.perguntas.length > 0, 'a seleção não pode ficar vazia')
  for (const id of COMECE.perguntas) assert.ok(ids.has(id), `id inexistente em COMECE: ${id}`)
  assert.equal(new Set(COMECE.perguntas).size, COMECE.perguntas.length, 'id repetido em COMECE')
})

/* Contato (22/12/2026): a página só mostra perguntas por assunto. Pergunta fora
   de todos os assuntos existiria no código e nunca na tela. */
test('toda pergunta aparece em um assunto do Contato, com envio aceito pelo banco', async () => {
  const { ASSUNTOS } = await import('../src/data/conteudo/contato.js')
  const { CONTACT_SUBJECTS } = await import('../src/data/contactFaq.js')
  const { respostasDoAssunto } = await import('../src/pages/contato/respostas.js')
  const vistas = new Set()
  for (const a of ASSUNTOS) {
    assert.ok(CONTACT_SUBJECTS.includes(a.envio), `envio desconhecido em "${a.id}": ${a.envio}`)
    if (a.perguntas) assert.equal(respostasDoAssunto(a).length, a.perguntas.length, `id inexistente em "${a.id}"`)
    for (const tema of a.cats || [null]) for (const q of respostasDoAssunto(a, tema)) vistas.add(q.id)
  }
  assert.deepEqual(perguntas.filter((q) => !vistas.has(q.id)).map((q) => q.id), [])
})

test('a busca do Contato ignora acento e exige todos os termos', async () => {
  const { buscarRespostas } = await import('../src/pages/contato/respostas.js')
  assert.ok(buscarRespostas('patrocinio').some((q) => q.id === 'como-patrocinar-ou-apoiar'))
  assert.equal(buscarRespostas('  ').length, 0)
  assert.equal(buscarRespostas('lactose zzz').length, 0)
})
