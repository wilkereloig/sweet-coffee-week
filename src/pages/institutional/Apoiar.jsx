/* `/apoiar` é endereço antigo: desde 23/12/2026 leva a "Patrocinar ou apoiar"
   (/participar/marcas), que fala do mesmo assunto. O histórico não guarda a
   passagem, para o botão voltar funcionar. */
import React from 'react'

export function ApoiarPage() {
  React.useEffect(() => {
    window.history.replaceState(null, '', `/participar/marcas${window.location.search}`)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }, [])
  return null
}
