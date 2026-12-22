/* Curiosidades: contas puras sobre as marcas (src/pages/curiosidades/consulta.js). */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { marcasDoFestival, maisParticiparam, buscar, letraDe, temasDiferentes, totalEdicoes, jogos } from '../src/pages/curiosidades/consulta.js'
import festivalFacts from '../src/data/festivalFacts.js'

const MARCAS = marcasDoFestival()

test('as marcas batem com os números do site', () => {
  assert.equal(MARCAS.length, festivalFacts.brands.value)
  assert.equal(MARCAS.reduce((t, m) => t + m.n, 0), festivalFacts.participations.value)
})

test('quem mais participou: empate na mesma posição, nenhuma marca nas 17', () => {
  const top = maisParticiparam(MARCAS, 10)
  assert.equal(top[0].nome, 'Caroli Douces')
  assert.equal(top[0].n, 15)
  for (let i = 1; i < top.length; i++) if (top[i].n === top[i - 1].n) assert.equal(top[i].pos, top[i - 1].pos)
  assert.ok(MARCAS.every((m) => m.n < totalEdicoes))
})

test('busca sem acento e letra do índice', () => {
  assert.ok(buscar(MARCAS, 'patisserie').some((m) => m.nome === 'Jolie Café Pâtisserie'))
  assert.equal(letraDe('Ótimo'), 'O')
  assert.equal(letraDe('3 Irmãs'), '#')
  assert.equal(temasDiferentes(), 16)
})

test('joguinhos: três perguntas, quatro opções e uma resposta só em cada', () => {
  for (const j of jogos(marcasDoFestival())) {
    assert.equal(j.opcoes.length, 4, j.id)
    assert.equal(new Set(j.opcoes.map((o) => o.nome)).size, 4, j.id)
    assert.equal(j.opcoes.filter((o) => o.certa).length, 1, j.id)
  }
  const tema = jogos(marcasDoFestival())[2].opcoes
  const certa = tema.find((o) => o.certa)
  assert.ok(tema.every((o) => o === certa || o.edicao > certa.edicao))
})
