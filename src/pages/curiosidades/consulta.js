/*
 * CURIOSIDADES — contas puras sobre as marcas do festival (testadas em
 * tests/curiosidades.test.mjs). Mesma regra de festivalFacts.js: uma marca
 * conta UMA vez por edição (rede com várias unidades = 1), com os nomes
 * normalizados por normalizeParticipantName (aliases do acervo). Nada aqui é
 * digitado: tudo sai de sweetCoffeeHistory.js.
 */
import { SWEET_COFFEE_HISTORY } from '../../data/sweetCoffeeHistory.js'
import { normalizeParticipantName } from '../../data/sweetHistoryStats.js'
import { editionCombos } from '../../data/imageLibrary.js'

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

/* As que mais participaram, com posição: quem empata divide o lugar e o próximo
   número não é pulado (1º, 2º, 2º, 2º, 3º; Wilker 24/12: "cadê 3º e 4º lugar?").
   `limite` conta marcas, e o corte não separa empatadas. */
export function maisParticiparam(marcas, limite = 10) {
  const ordem = marcas.slice().sort((a, b) => b.n - a.n || a.nome.localeCompare(b.nome, 'pt-BR'))
  const lista = []
  ordem.forEach((m, i) => {
    const pos = i > 0 && m.n === ordem[i - 1].n ? lista[i - 1].pos : (lista[i - 1]?.pos || 0) + 1
    lista.push({ ...m, pos })
  })
  const corte = lista[limite - 1]?.n ?? 0
  return lista.filter((m) => m.n >= corte)
}

/* O teste (Wilker 22/12): dez perguntas, quatro opções, uma resposta só. As
   certas saem da base; tests/curiosidades.test.mjs confere cada uma. */
export function teste(marcas, edicoes = EDICOES) {
  const abc = (l) => l.slice().sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR', { numeric: true }))
  const tema = (id) => ({ nome: edicoes.find((e) => e.id === id).tema, edicao: id })
  const temas = (certa, ...outras) => abc([{ ...tema(certa), certa: true }, ...outras.map(tema)])
  const casa = (nome) => ({ ...marcas.find((m) => m.nome === nome), marca: true })
  const ordem = maisParticiparam(marcas, marcas.length)
  const [primeira, ultima] = [edicoes[0].id, edicoes[edicoes.length - 1].id]
  const pontas = marcas.filter((m) => m.edicoes.includes(primeira) && m.edicoes.includes(ultima))
  const ano = Number(String(primeira).slice(0, 4))
  const total = marcas.reduce((t, m) => t + m.n, 0)
  const numeros = (certo, difs) => abc([0, ...difs].map((d) => ({ nome: String(certo + d), certa: d === 0 })))
  const frases = (certa, ...outras) => abc([{ nome: certa, certa: true }, ...outras.map((nome) => ({ nome }))])
  return [
    { id: 'ano', opcoes: numeros(ano, [-4, -2, 2]) },
    { id: 'tema', opcoes: temas(edicoes.find((e) => e.tema).id, '2018.1', '2018.2', '2019.2') },
    { id: 'mesa', opcoes: temas('2019.2', '2018.1', '2024', '2026.1') },
    { id: 'mais', opcoes: abc(ordem.slice(0, 4).map((m) => ({ ...m, marca: true, certa: m.pos === 1 }))) },
    { id: 'coxinha', opcoes: temas('2025', '2018.2', '2017.1', '2021.2') },
    { id: 'pontas', opcoes: abc([...pontas.map((m) => ({ ...m, marca: true, certa: true })), ...['Bocaditos', 'Cecília Mindêlo', 'Mr. Cupcake Confeitaria'].map(casa)]) },
    { id: 'awards', opcoes: temas('2019.1', '2018.1', '2019.2', '2021.1') },
    { id: 'falso', opcoes: frases('Circo', 'Books', 'Séries', 'Trip') },
    { id: 'gift', opcoes: frases('O combo para presentear', 'Um cartão de pontos', 'Um concurso de bolos', 'Um sorteio de Natal') },
    { id: 'combos', opcoes: numeros(total, [-300, -200, 400]) },
  ]
}

/* A página ou o teste, pelo endereço. */
export function momentoDaRota(path = '') {
  return /^\/curiosidades\/teste\/?$/.test(String(path).split(/[?#]/)[0]) ? 'teste' : 'pagina'
}

/* O que uma marca criou, da edição mais recente para a primeira. Sem foto ligada
   à marca naquela edição, `foto` é null: nada é adivinhado (A4). */
export function historiaDaMarca(marca) {
  return marca.edicoes.slice().reverse().map((code) => ({
    code,
    foto: editionCombos(code).find((c) => normalizeParticipantName(c.marca) === marca.nome) || null,
  }))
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
