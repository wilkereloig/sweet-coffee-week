/*
 * Quais respostas aparecem: as do assunto escolhido, as da busca ou, antes de
 * qualquer escolha, "Comece por aqui". Lógica pura (testada em
 * tests/faq-central.test.mjs); as perguntas são de src/data/faqCentral.js.
 */
import FAQ_DADOS from '../../data/faqCentral.js'
import { normalizeText } from '../../lib/contactRequest.js'
import { COMECE } from '../../data/conteudo/contato.js'

const { categorias: CATEGORIAS, perguntas: PERGUNTAS } = FAQ_DADOS

export const nomeDoTema = (id) => (CATEGORIAS.find((c) => c[0] === id) || ['', ''])[1]
const porIds = (ids) => ids.map((id) => PERGUNTAS.find((q) => q.id === id)).filter(Boolean)

export function respostasDoAssunto(assunto, tema) {
  if (!assunto) return porIds(COMECE.perguntas)
  if (assunto.perguntas) return porIds(assunto.perguntas)
  const cat = assunto.cats.includes(tema) ? tema : assunto.cats[0]
  return PERGUNTAS.filter((q) => q.cat === cat)
}

/* Ignora acento e caixa e exige TODOS os termos, em pergunta, resposta,
   palavras-chave e tema. */
export function buscarRespostas(busca) {
  const termos = normalizeText(busca).split(/\s+/).filter(Boolean)
  if (!termos.length) return []
  return PERGUNTAS.filter((q) => {
    const alvo = normalizeText([q.p, ...(q.r || []), ...(q.k || []), nomeDoTema(q.cat)].join(' '))
    return termos.every((t) => alvo.includes(t))
  })
}
