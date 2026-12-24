/*
 * Abas de uma edição e o endereço que chega nelas. Puro, sem React
 * (tests/edicoes.test.mjs).
 *
 *   /edicoes/2023                 → a edição, na aba "A edição"
 *   /edicoes/2023?aba=podio       → a mesma edição, em "Quem venceu"
 *   /edicoes/2023#podio-2023      → âncora de quando cada capítulo era uma tela
 */
import { EDICOES, codigoDaRota } from './acervo.js'

export const PADRAO = 'edicao'
export const ORDEM = [PADRAO, 'combos', 'podio', 'marcas', 'lancamento']

/** Só as abas que a edição tem. */
export const abasDe = (d) => ORDEM.filter((a) => (a !== 'podio' || d.premiacao.teve) && (a !== 'lancamento' || !!d.lancamento))

/* Capítulo antigo → aba que hoje guarda o conteúdo. */
const ANCORA = { ed: PADRAO, marcou: PADRAO, historias: PADRAO, ficou: PADRAO, sugestao: PADRAO, gal: 'combos', combos: 'combos', podio: 'podio', marcas: 'marcas', apoio: 'marcas', lancamento: 'lancamento' }

/** { code, aba } do endereço; `aba` nula quando ele não pede nenhuma. */
export function destinoDe(path = '', busca = '', hash = '') {
  const [, capitulo, codigo] = /^#([a-z]+)-(\d{4}(?:\.\d)?)(?:-t)?$/.exec(hash) || []
  const daAncora = ANCORA[capitulo] && EDICOES.some((e) => e.code === codigo) ? codigo : null
  const code = daAncora || codigoDaRota(path)
  const pedida = new URLSearchParams(busca).get('aba')
  return { code, aba: daAncora ? ANCORA[capitulo] : code && ORDEM.includes(pedida) ? pedida : null }
}

/** O endereço de uma edição na aba dada, com os outros parâmetros preservados. */
export function enderecoDe(code, aba, busca = '') {
  const q = new URLSearchParams(busca)
  q.delete('aba')
  if (code && aba && aba !== PADRAO) q.set('aba', aba)
  const s = q.toString()
  return (code ? `/edicoes/${code}` : '/edicoes') + (s ? `?${s}` : '')
}
