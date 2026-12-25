import React from 'react'
import { trackPageView } from './lib/analytics'
import { applyPageMeta } from './lib/pageMeta'

/*
 * Roteador do site — endereço limpo desde 14/10/2026 (D-14, docs/cartoon-2026-2/).
 *
 * A rota mora no `pathname` (/edicoes, /cartoon/participantes/x). Navegar usa
 * `history.pushState`; o servidor serve o SPA nesses caminhos pelos rewrites do
 * vercel.json (e pelo fallback do Vite em DEV/preview).
 *
 * Links antigos com hash continuam valendo: `#/edicoes` (QR impresso, link
 * salvo, `href="#/..."` nos componentes) é lido e trocado no lugar pelo caminho
 * limpo. Um clique num `<a href="#/...">` sem onClick próprio também vira
 * pushState (ouvinte único no documento). Hash que não começa com `#/` — o
 * "pular para o conteúdo" (#conteudo), âncoras dos documentos legais — NÃO é
 * rota e não troca de página.
 */

/* Páginas que o React abre. Os links levam o endereço real (`/edicoes`), que buscadores
   e IAs conseguem seguir; `#/…` eles ignoram. */
const ROTAS_DO_SITE = /^\/((edicoes|curiosidades|sweet-awards|participar|contato|guia-da-docura|privacidade|cookies|termos|uso-de-imagem|festival|quero-participar)(\/[^/?#]+)*\/?)?([?#].*)?$/

const rotaDoHash = () => {
  const h = window.location.hash
  return h.startsWith('#/') ? h.slice(1) : ''
}

const caminhoAtual = () => rotaDoHash().split('?')[0] || window.location.pathname || '/'

// `?preview` liga a revisão em *.vercel.app; precisa sobreviver à navegação.
function buscaPreservada(busca = '') {
  const q = new URLSearchParams(busca)
  const atual = new URLSearchParams(window.location.search)
  if (atual.has('preview') && !q.has('preview')) q.set('preview', atual.get('preview'))
  const s = q.toString()
  return s ? `?${s}` : ''
}

/** Troca `/#/x?y` por `/x?y` sem nova entrada no histórico. */
function normalizarHash() {
  const h = rotaDoHash()
  if (!h) return
  const [caminho, busca = ''] = h.split('?')
  const q = new URLSearchParams(window.location.search)
  new URLSearchParams(busca).forEach((v, k) => q.set(k, v))
  const s = q.toString()
  window.history.replaceState(window.history.state, '', caminho + (s ? `?${s}` : ''))
}

/* Voltar do navegador devolve a pessoa à seção em que estava: a altura fica na
   entrada do histórico antes de sair, e só o "voltar" de verdade a usa. */
export const guardarAltura = () => window.history.replaceState({ ...window.history.state, altura: window.scrollY }, '')
function voltarParaAltura(y, prazo = performance.now() + 2500) {
  const caminho = window.location.pathname
  const tentar = () => {
    if (window.location.pathname !== caminho || performance.now() > prazo) return
    if (document.querySelector('main [data-tela], main [data-pagina-legal]') && document.documentElement.scrollHeight >= y + window.innerHeight) window.scrollTo({ top: y, behavior: 'instant' })
    else requestAnimationFrame(tentar)
  }
  requestAnimationFrame(tentar)
}

/** Navega para um caminho do site (com ou sem '#', com ou sem query). */
export function irPara(to) {
  const destino = String(to).replace(/^#/, '')
  const [caminho, busca = ''] = (destino.startsWith('/') ? destino : '/' + destino).split('?')
  const url = caminho + buscaPreservada(busca)
  if (url === window.location.pathname + window.location.search && !window.location.hash) return
  guardarAltura()
  window.history.pushState(null, '', url)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

export function useRoute() {
  const [path, setPath] = React.useState(() => {
    normalizarHash()
    return caminhoAtual()
  })
  React.useEffect(() => {
    applyPageMeta(caminhoAtual())
    trackPageView() // page_view da carga inicial (só envia se já houver consentimento)
    /* Atualizar a página (ou voltar de fora do site) reabre onde a pessoa estava. Uma
       edição (`/edicoes/<código>`) se acha sozinha no computador; no celular ela é longa. */
    const chegada = performance.getEntriesByType?.('navigation')[0]?.type
    const altura = window.history.state?.altura
    if (altura > 0 && (chegada === 'reload' || chegada === 'back_forward') && (window.innerWidth <= 900 || !/^\/edicoes\/./.test(window.location.pathname))) voltarParaAltura(altura)
    /* Guardada quando a rolagem para: no `pagehide` já é tarde para a entrada do histórico. */
    let espera = 0
    const aoRolar = () => { clearTimeout(espera); espera = setTimeout(guardarAltura, 250) }
    window.addEventListener('scroll', aoRolar, { passive: true })
    let atual = caminhoAtual()
    const onChange = (e) => {
      clearTimeout(espera)
      const guardada = e?.isTrusted ? window.history.state?.altura : 0
      normalizarHash()
      const next = caminhoAtual()
      // Âncora na mesma página (`#avaliacao`, `#conteudo`): o navegador já rolou até ela e dispara `popstate`;
      // voltar ao topo aqui desfazia o salto (o botão "Avaliar agora" parecia morto).
      if (next === atual && window.location.hash && !rotaDoHash()) return
      atual = next
      setPath(next)
      applyPageMeta(next) // título correto ANTES do page_view
      trackPageView()
      // Rola pro topo APÓS o novo conteúdo montar — senão páginas altas abrem no meio/fim.
      requestAnimationFrame(() => {
        window.scrollTo(0, 0)
        document.documentElement.scrollTop = 0
        if (document.body) document.body.scrollTop = 0
        if (guardada > 0) voltarParaAltura(guardada)
      })
    }
    const onHash = () => { if (rotaDoHash()) onChange() }
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target && e.target.closest ? e.target.closest('a[href^="#/"], a[href^="/"]') : null
      if (!a || (a.target && a.target !== '_self')) return
      const href = a.getAttribute('href')
      if (href.startsWith('/') && !ROTAS_DO_SITE.test(href)) return // painel, formulários e arquivos: navegação comum
      e.preventDefault()
      irPara(href)
    }
    window.addEventListener('hashchange', onHash)
    window.addEventListener('popstate', onChange)
    document.addEventListener('click', onClick)
    return () => {
      clearTimeout(espera)
      window.removeEventListener('scroll', aoRolar)
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener('popstate', onChange)
      document.removeEventListener('click', onClick)
    }
  }, [])
  return [path, irPara]
}
