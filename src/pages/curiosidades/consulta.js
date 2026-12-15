/*
 * CURIOSIDADES — contas puras sobre as marcas do festival (testadas em
 * tests/curiosidades.test.mjs). Mesma regra de festivalFacts.js: uma marca
 * conta UMA vez por edição (rede com várias unidades = 1), com os nomes
 * normalizados por normalizeParticipantName (aliases do acervo). Nada aqui é
 * digitado: tudo sai de sweetCoffeeHistory.js.
 */
import { SWEET_COFFEE_HISTORY } from '../../data/sweetCoffeeHistory.js'
import { normalizeParticipantName } from '../../data/sweetHistoryStats.js'

const EDICOES = SWEET_COFFEE_HISTORY.edicoes || []

/* Todas as marcas, em ordem alfabética: { nome, edicoes: [código], n }. */
export function marcasDoFestival(edicoes = EDICOES) {
  const porMarca = new Map()
  for (const e of edicoes) {
    const nomes = new Set((e.participantes || []).map(normalizeParticipantName))
    for (const nome of nomes) {
      if (!porMarca.has(nome)) porMarca.set(nome, [])
      porMarca.get(nome).push(e.id)
    }
  }
  return [...porMarca.entries()]
    .map(([nome, codigos]) => ({ nome, edicoes: codigos, n: codigos.length }))
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR', { sensitivity: 'base' }))
}

/* As que mais participaram, com posição: empate fica na mesma posição e o
   corte não separa empatados (o 10º lugar leva todos os que empatam nele). */
export function maisParticiparam(marcas, limite = 10) {
  const ordem = marcas.slice().sort((a, b) => b.n - a.n || a.nome.localeCompare(b.nome, 'pt-BR'))
  const lista = []
  ordem.forEach((m, i) => {
    const pos = i > 0 && m.n === ordem[i - 1].n ? lista[i - 1].pos : i + 1
    lista.push({ ...m, pos })
  })
  return lista.filter((m) => m.pos <= limite)
}

/* Letra do índice: sem acento, maiúscula; número ou símbolo vai para "#". */
export function letraDe(nome) {
  const l = (nome || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').charAt(0).toUpperCase()
  return /[A-Z]/.test(l) ? l : '#'
}

/* Busca por parte do nome, sem acento e sem caixa. */
export function buscar(marcas, termo) {
  const t = (termo || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
  if (!t) return marcas
  return marcas.filter((m) => m.nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().includes(t))
}

/* Temas: a primeira edição (2016) não teve tema. */
export const temasDiferentes = (edicoes = EDICOES) => new Set(edicoes.map((e) => e.tema).filter(Boolean)).size
export const totalEdicoes = EDICOES.length
