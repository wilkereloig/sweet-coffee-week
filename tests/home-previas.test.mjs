// Prévias da Home (22/12/2026): o que elas afirmam sai do acervo e da central de dúvidas.
import test from 'node:test'
import assert from 'node:assert/strict'
import { ADIVINHE, PERGUNTE } from '../src/data/conteudo/home.js'
import { FAQ_DADOS } from '../src/data/faqCentral.js'
import { marcasDoFestival, maisParticiparam, totalEdicoes } from '../src/pages/curiosidades/consulta.js'

test('as perguntas da Home existem na central, com o mesmo texto', () => {
  for (const [id, texto] of PERGUNTE.perguntas) {
    assert.equal(FAQ_DADOS.perguntas.find((q) => q.id === id)?.p, texto, id)
  }
})

test('a pergunta de Curiosidades tem uma resposta só', () => {
  const topo = maisParticiparam(marcasDoFestival(), 2)
  assert.equal(topo.filter((m) => m.pos === 1).length, 1, 'empate no topo: a pergunta precisa mudar')
  assert.equal(topo.length, 4, 'as opções são a primeira e as empatadas em segundo')
  assert.match(ADIVINHE.titulo(topo[0].n, totalEdicoes), new RegExp(`${topo[0].n} das ${totalEdicoes} edições`))
})
