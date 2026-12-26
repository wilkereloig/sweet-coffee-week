/*
 * SUGESTÃO DO PÚBLICO (fim de Edições): um tema ou uma casa, sem nome e sem e-mail (Wilker, 25/12/2026: "se ela
 * quiser dizer um tema, ela não precisa dizer o nome dela, o e-mail. Ela pode sugerir o tema e enviar").
 *
 * Lógica pura, sem React e sem rede: a página injeta `rpc(nome, payload)`, como em contactRequest.js.
 * Grava pela RPC `submit_pesquisa`, a única do site que aceita resposta anônima (e-mail e nome vazios). A linha se
 * reconhece por `respostas.sugestao`; a organização lê no painel, em Contatos › Recebidos do site › Sugestões.
 */
export const TIPOS = ['tema', 'casa']
export const MAXIMO = { texto: 80, detalhe: 300 }
const limpo = (v, n) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n)

/* Uma letra só não diz nada. */
export const valeEnviar = ({ texto } = {}) => limpo(texto, MAXIMO.texto).length > 1

export function montarSugestao({ tipo, texto, detalhe } = {}) {
  const respostas = { sugestao: TIPOS.includes(tipo) ? tipo : TIPOS[0], texto: limpo(texto, MAXIMO.texto) }
  const mais = limpo(detalhe, MAXIMO.detalhe)
  if (mais) respostas.detalhe = mais
  return { p_email: null, p_nome: null, p_respostas: respostas }
}

/** Só diz `ok` quando a gravação confirma. */
export async function enviarSugestao(form, rpc) {
  if (!valeEnviar(form)) return { ok: false, status: 'invalido' }
  try {
    const { error } = await rpc('submit_pesquisa', montarSugestao(form))
    return error ? { ok: false, status: 'erro', error } : { ok: true, status: 'enviado' }
  } catch (error) { return { ok: false, status: 'erro', error } }
}
