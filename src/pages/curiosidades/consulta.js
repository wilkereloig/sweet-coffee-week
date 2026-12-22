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

/* Os joguinhos (Wilker 22/12): três perguntas com quatro opções e uma resposta
   só, em ordem alfabética. tests/curiosidades.test.mjs confere a resposta única. */
export function jogos(marcas, edicoes = EDICOES) {
  const abc = (l) => l.slice().sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))
  const ordem = maisParticiparam(marcas, marcas.length).map((m) => ({ ...m, ano: String(m.edicoes[0]).slice(0, 4) }))
  const mais = ordem.slice(0, 4)
  const primeira = String(edicoes[0].id).slice(0, 4)
  const resto = ordem.slice(4)
  const temas = edicoes.filter((e) => e.tema).map((e) => ({ nome: e.tema, edicao: e.id, ano: String(e.id).slice(0, 4) }))
  return [
    { id: 'mais', opcoes: abc(mais.map((m) => ({ ...m, certa: m.pos === 1 }))) },
    { id: 'primeira', opcoes: abc([resto.find((m) => m.ano === primeira), ...resto.filter((m) => m.ano !== primeira).slice(0, 3)].map((m) => ({ ...m, certa: m.ano === primeira }))) },
    { id: 'tema', opcoes: abc([temas[0], ...['2018.1', '2018.2', '2019.2'].map((id) => temas.find((t) => t.edicao === id))].map((t, i) => ({ ...t, certa: i === 0 }))) },
  ]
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
