/*
 * Registro do interesse de uma casa: o que vai para o banco (25/12/2026).
 *
 * O contrato é o da página antiga (docs/_arquivo/quero-participar-2026-08.html): RPC
 * `submit_quero_participar`, pela porta protegida, com sete campos. `nome`, `empresa` e
 * `email` são exigidos pela RPC: renomear um deles quebra o envio só em produção.
 */
export const VAZIO = { nome: '', whatsapp: '', email: '', casa: '', tipo: '', outro: '', instagram: '', cidade: '' }

/** As respostas da tela com os nomes que o banco espera, na ordem de sempre. */
export function dadosDoRegistro (r) {
  const t = (k) => String(r[k] || '').trim()
  const dados = {
    nome: t('nome'), telefone: t('whatsapp'), email: t('email'), empresa: t('casa'),
    tipo: t('tipo') === 'Outro' && t('outro') ? `Outro: ${t('outro')}` : t('tipo'),
    instagram: t('instagram'), cidade: t('cidade'),
  }
  return Object.fromEntries(Object.entries(dados).filter(([, v]) => v))
}

/** Só diz que foi quando a gravação confirma. `rpc` = criarEnvioProtegido(). */
export async function registrarCasa (r, rpc) {
  try {
    const { error } = await rpc('submit_quero_participar', { p_payload: dadosDoRegistro(r) })
    return !error
  } catch { return false }
}
