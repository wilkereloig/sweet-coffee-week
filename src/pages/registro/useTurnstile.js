/* A verificação anti-robô do registro da casa (Turnstile): a mesma chave e a mesma ação de sempre,
   que o servidor confere. `token()` é o código do momento; `renovar()` pede outro (cada um vale um envio). */
import React from 'react'

const CHAVE = '0x4AAAAAAEbvMJDSlYJpLY3b' // pública
const API = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

export function useTurnstile() {
  const alvo = React.useRef(null)
  const codigo = React.useRef('')
  const peca = React.useRef(null)
  React.useEffect(() => {
    const guarda = (t) => { codigo.current = t }
    let vivo = true
    const desenhar = () => {
      if (!vivo || !window.turnstile || peca.current != null || !alvo.current) return
      peca.current = window.turnstile.render(alvo.current, {
        sitekey: CHAVE, action: 'quero_participar', language: 'pt-br',
        callback: guarda, 'expired-callback': () => guarda(''),
        'error-callback': (erro) => { guarda(''); console.error('[Turnstile] erro', String(erro).slice(0, 40)) },
      })
    }
    let script = document.getElementById('cf-turnstile-api')
    if (!script) {
      script = Object.assign(document.createElement('script'), { id: 'cf-turnstile-api', src: API, async: true })
      document.head.append(script)
    }
    script.addEventListener('load', desenhar)
    desenhar()
    return () => {
      vivo = false
      script.removeEventListener('load', desenhar)
      if (peca.current != null) { try { window.turnstile.remove(peca.current) } catch { /* já saiu */ } peca.current = null }
    }
  }, [])
  const renovar = React.useCallback(() => { codigo.current = ''; try { window.turnstile?.reset(peca.current) } catch { /* sem peça */ } }, [])
  return { alvo, token: React.useCallback(() => codigo.current, []), renovar }
}
