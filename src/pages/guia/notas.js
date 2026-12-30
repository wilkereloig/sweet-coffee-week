/* Avaliações do público no Guia (Wilker, 30/12/2026): a casa e cada item, de 1 a 5 rosquinhas. Só avalia quem tem o carimbo.
   Na demonstração, a avaliação da pessoa fica neste aparelho e soma com as fictícias de guiaDemo.js. A nota nunca ordena lista (sem ranking). */
import { AVAL } from '../../data/conteudo/guiaApp'
import { guardada } from './nucleo'

const MINHAS = guardada('scw-guia-demo-avaliacoes')
export const avaliar = (id, minha) => MINHAS.gravar({ ...MINHAS.ler(), [id]: { ...minha, em: Date.now() } })
export const apagarAvaliacao = (id) => { const { [id]: _, ...resto } = MINHAS.ler() || {}; MINHAS.gravar(resto) }

/** O que se avalia na casa: quem só atende por encomenda não tem ambiente. */
export const criterios = (casa) => (casa.ambiente.includes('Só encomenda') ? AVAL.criterios.slice(0, 1) : AVAL.criterios)
const media = (l) => { const n = l.reduce((s, x) => s + x.n, 0); return n ? l.reduce((s, x) => s + x.nota * x.n, 0) / n : 0 }
const comMinha = (nota, n, v) => (v ? { nota: (nota * n + v) / (n + 1), n: n + 1 } : { nota, n })
export const emTexto = (nota) => nota.toFixed(1).replace('.', ',')
export const diasDesde = (ms) => Math.floor((Date.now() - ms) / 864e5)

/** Tudo o que a tela mostra de uma casa: nota geral, a de cada item, a do lugar e as falas (a da pessoa vem primeiro). */
export function resumo(casa, minha) {
  const { p, itens, casa: lugar, falas } = casa.aval
  const pedir = casa.pedir.map(([nome, desenho], i) => ({ nome, desenho, ...comMinha(...itens[i], minha?.itens[nome]) }))
  const aCasa = criterios(casa).map((nome, i) => ({ nome, ...comMinha(lugar[i], p, minha?.casa[nome]) }))
  const dadas = minha ? [...Object.entries(minha.itens), ...Object.entries(minha.casa)] : []
  const minhaFala = minha && { minha: true, quem: AVAL.voce, dias: diasDesde(minha.em), nota: dadas.reduce((s, [, v]) => s + v, 0) / dadas.length, item: Object.keys(minha.itens).join(', '), texto: minha.texto }
  return {
    nota: media([...pedir, ...aCasa]), pessoas: p + (minha ? 1 : 0), pedir, aCasa, minha,
    falas: [minhaFala, ...falas.map(([quem, dias, nota, item, texto]) => ({ quem, dias, nota, item, texto }))].filter(Boolean),
  }
}
/** `de(casa)` = o resumo dela; `minhas` = o que a pessoa já avaliou. */
export function useAvaliacoes() {
  const minhas = MINHAS.useValor() || {}
  return { minhas, de: (casa) => resumo(casa, minhas[casa.id]) }
}
/** As falas mais novas do Guia, uma por casa. */
export const recentes = (casas, de, quantas) => casas.map((casa) => ({ casa, ...de(casa).falas.find((f) => f.texto) })).sort((a, b) => a.dias - b.dias).slice(0, quantas)
