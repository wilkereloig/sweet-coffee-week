/* Curiosidades: contas puras sobre as marcas (src/pages/curiosidades/consulta.js). */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { marcasDoFestival, maisParticiparam, buscar, historiaDaMarca, temasDiferentes, totalEdicoes, teste } from '../src/pages/curiosidades/consulta.js'
import festivalFacts from '../src/data/festivalFacts.js'
import { AWARDS_DADOS } from '../src/data/handoff/awardsData.js'
import { CARTAS, TESTE } from '../src/data/conteudo/curiosidades.js'
import { fotosCuriosidades } from '../src/data/imageLibrary.js'
import { EDICOES } from '../src/pages/edicoes/acervo.js'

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
    else assert.equal(top[i].pos, top[i - 1].pos + 1, 'lugar pulado')
  assert.ok(MARCAS.every((m) => m.n < totalEdicoes))
})

test('busca sem acento', () => {
  assert.ok(buscar(MARCAS, 'patisserie').some((m) => m.nome === 'Jolie Café Pâtisserie'))
  assert.equal(temasDiferentes(), 16)
})

test('teste: dez perguntas, quatro opções e uma resposta só em cada', () => {
  const perguntas = teste(MARCAS)
  assert.equal(perguntas.length, 10)
  for (const p of perguntas) {
    assert.equal(p.opcoes.length, 4, p.id)
    assert.equal(new Set(p.opcoes.map((o) => o.nome)).size, 4, p.id)
    assert.equal(p.opcoes.filter((o) => o.certa).length, 1, p.id)
    assert.ok(TESTE.perguntas[p.id], p.id)
  }
  const certa = (id) => perguntas.find((p) => p.id === id).opcoes.find((o) => o.certa)
  assert.equal(certa('ano').nome, '2016')
  assert.equal(certa('tema').nome, 'Páscoa')
  assert.equal(certa('pontas').nome, 'Jolie Café Pâtisserie')
  assert.equal(certa('awards').edicao, AWARDS_DADOS.edicoes.map((e) => e.code).sort()[0])
  assert.equal(certa('combos').nome, String(festivalFacts.participations.value))
  const temas = EDICOES.map((e) => e.tema)
  const falso = perguntas.find((p) => p.id === 'falso').opcoes
  assert.ok(falso.every((o) => temas.includes(o.nome) === !o.certa))
})

test('uma história por edição que existe, com foto e na ordem dos objetos desenhados', () => {
  const fotos = fotosCuriosidades('cartas')
  assert.equal(CARTAS.itens.length, 12)
  for (const c of CARTAS.itens) { assert.ok(EDICOES.some((e) => e.code === c.edicao)); assert.ok(fotos[c.edicao]?.src, c.edicao) }
  /* A tira de objetos (quadros-curiosidades.mjs) segue a ordem das edições: a lista tem que seguir a mesma. */
  const codigos = CARTAS.itens.map((c) => c.edicao)
  assert.deepEqual(codigos, codigos.slice().sort((a, b) => a.localeCompare(b, 'pt-BR', { numeric: true })))
  const desenhos = readFileSync(new URL('../docs/manual-marca/motion/curiosidades/objetos.js', import.meta.url), 'utf8')
  for (const c of codigos) assert.ok(desenhos.includes(`'${c}'`) || new RegExp(`\\b${c}:`).test(desenhos), `falta o objeto de ${c}`)
})

test('ache a sua casa: uma entrada por edição, foto só quando o acervo liga a marca', () => {
  for (const m of MARCAS) assert.deepEqual(historiaDaMarca(m).map((x) => x.code).reverse(), m.edicoes)
  const comFoto = MARCAS.filter((m) => historiaDaMarca(m).some((x) => x.foto)).length
  assert.ok(comFoto >= 120, `só ${comFoto} marcas com foto`)
})
