/* Mapa do Guia no Google Maps (Wilker, 15/12/2026: "é para usar o mapa do Google"),
   com a mesma chave e o mesmo carregador do mapa da edição
   (src/edicao/componentes/mapa/MapaGoogle.jsx). Sem chave, ou chave recusada,
   avisa `aoFalhar` e a tela usa o mapa reserva (MapaGuia, MapLibre).
   O marcador é o botão (gmpClickable): o Google engole clique de filho focável. */
import React from 'react'
import { createRoot } from 'react-dom/client'
import IconeSCW from '../../components/IconeSCW'
import { TIPO } from '../../data/conteudo/guiaApp'
import { distancia } from './nucleo'
import { tintaSobre } from './partes'

const CHAVE = import.meta.env.VITE_GOOGLE_MAPS_KEY
const MAP_ID = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID || 'DEMO_MAP_ID'
export const TEM_GOOGLE = !!CHAVE

let carregando = null
let avisarFalha = null
if (typeof window !== 'undefined') {
  const anterior = window.gm_authFailure
  window.gm_authFailure = () => { anterior?.(); avisarFalha?.() }
}
function carregarGoogle() {
  if (window.google?.maps?.importLibrary) return Promise.resolve(window.google.maps)
  carregando ??= new Promise((resolve, reject) => {
    const cb = `__gdMapa${Date.now()}`
    window[cb] = () => { delete window[cb]; resolve(window.google.maps) }
    const s = document.createElement('script')
    s.src = `https://maps.googleapis.com/maps/api/js?${new URLSearchParams({ key: CHAVE, v: 'weekly', loading: 'async', language: 'pt-BR', region: 'BR', callback: cb })}`
    s.async = true
    s.onerror = () => { carregando = null; reject(new Error('google-maps')) }
    document.head.append(s)
  })
  return carregando
}

/* Longe, casas vizinhas caem uma em cima da outra: cada pino se afasta só o bastante para aparecer inteiro (no máximo FOLGA px). */
const LADO = 30
const FOLGA = 18
function afasta(casas, zoom) {
  const escala = 256 * 2 ** zoom
  const P = casas.map((c) => { const s = Math.sin((c.lat * Math.PI) / 180); return { x: (escala * c.lng) / 360, y: (-escala * Math.log((1 + s) / (1 - s))) / (4 * Math.PI), dx: 0, dy: 0 } })
  for (let n = 0; n < 40; n++) {
    let mexeu = false
    P.forEach((a, i) => P.slice(i + 1).forEach((b) => {
      const x = b.x + b.dx - a.x - a.dx, y = b.y + b.dy - a.y - a.dy, d = Math.hypot(x, y) || 0.01, falta = (LADO - d) / 2
      if (falta <= 0.2) return
      mexeu = true
      a.dx -= (x / d) * falta; a.dy -= (y / d) * falta; b.dx += (x / d) * falta; b.dy += (y / d) * falta
    }))
    if (!mexeu) break
  }
  return P.map(({ dx, dy }) => { const d = Math.hypot(dx, dy), k = d > FOLGA ? FOLGA / d : 1; return [dx * k, dy * k] })
}

const umaVez = (fazer) => { let ultimo = 0; return () => { const t = performance.now(); if (t - ultimo < 400) return; ultimo = t; fazer() } }

/* `todas` cria os pinos uma vez só (cada mapa aberto é cobrado pelo Google); `casas` diz quais aparecem.
   `folga` = quanto da tela está coberto em cada lado (busca, cartões): o enquadramento e a casa escolhida caem na parte livre. */
const SEM_FOLGA = { top: 48, right: 48, bottom: 48, left: 48 }
export default function MapaGoogle({ todas, casas, selecionada, realce, aoSelecionar, aoFalhar, eu, folga = SEM_FOLGA }) {
  const caixa = React.useRef(null)
  const mapa = React.useRef(null)
  const marcadores = React.useRef(new Map())
  const meu = React.useRef(null)
  const [pronto, setPronto] = React.useState(false)

  React.useEffect(() => {
    let vivo = true
    avisarFalha = () => aoFalhar?.()
    if (!CHAVE) { aoFalhar?.(); return undefined }
    carregarGoogle().then(async (g) => {
      if (!vivo) return
      const { Map } = await g.importLibrary('maps')
      const { AdvancedMarkerElement } = await g.importLibrary('marker')
      const m = new Map(caixa.current, {
        center: { lat: -5.82, lng: -35.2 }, zoom: 12, mapId: MAP_ID,
        disableDefaultUI: true, zoomControl: !window.matchMedia('(max-width: 900px)').matches, gestureHandling: 'greedy', clickableIcons: false,
      })
      mapa.current = m
      // Longe (cidade inteira), o pino encolhe e se afasta do vizinho; perto, volta ao tamanho e ao lugar exato.
      const densidade = () => {
        const zoom = m.getZoom() ?? 12
        caixa.current?.classList.toggle('is-longe', zoom < 14)
        const passo = zoom < 14 ? afasta(todas, zoom) : null
        todas.forEach((c, i) => { marcadores.current.get(c.id)?.el.style.setProperty('translate', passo ? passo[i].map((v) => `${v.toFixed(1)}px`).join(' ') : 'none') })
      }
      m.addListener('zoom_changed', densidade)
      todas.forEach((c) => {
        // Pino = selo redondo na cor e com o ícone do tipo da casa; o nome aparece quando escolhida.
        const { cor, desenho } = TIPO[c.tipo], [corpo, detalhe] = tintaSobre(cor)
        const el = document.createElement('span')
        el.className = 'gd-pin'
        el.style.setProperty('--tipo', `var(--scw-${cor})`)
        const raiz = createRoot(el)
        raiz.render(<><span className="gd-pin__selo"><IconeSCW nome={desenho} cor={corpo} cor2={detalhe} tamanho={26} /></span><span className="gd-pin__nome">{c.nome}</span></>)
        const mk = new AdvancedMarkerElement({ map: null, position: { lat: c.lat, lng: c.lng }, content: el, title: `${c.nome}, ${c.bairro}`, gmpClickable: true })
        const tocar = umaVez(() => aoSelecionar(c.id))
        mk.addListener('click', tocar)
        mk.addEventListener?.('gmp-click', tocar)
        marcadores.current.set(c.id, { mk, el, raiz })
      })
      densidade()
      const ponto = document.createElement('span')
      ponto.className = 'gd-eu'
      meu.current = new AdvancedMarkerElement({ map: null, position: { lat: 0, lng: 0 }, content: ponto, title: 'Você está aqui', zIndex: 20 })
      setPronto(true)
    }).catch(() => aoFalhar?.())
    return () => {
      vivo = false
      marcadores.current.forEach(({ mk, raiz }) => { mk.map = null; setTimeout(() => raiz.unmount()) })
      if (meu.current) meu.current.map = null
      marcadores.current.clear()
      avisarFalha = null
    }
  }, [todas, aoSelecionar, aoFalhar])

  // Realce (mouse sobre o cartão, no computador) acende o pino sem mexer no mapa; escolher centraliza.
  React.useEffect(() => {
    const ativo = realce || selecionada
    marcadores.current.forEach(({ el, mk }, id) => {
      el.classList.toggle('is-sel', id === ativo)
      mk.zIndex = id === ativo ? 10 : 1
    })
  }, [realce, selecionada, pronto])

  React.useEffect(() => {
    const c = todas.find((x) => x.id === selecionada)
    if (!c || !mapa.current) return
    const m = mapa.current, mundo = 256 * 2 ** (m.getZoom() ?? 12)
    m.panTo({ lat: c.lat - ((folga.bottom - folga.top) / 2 / mundo) * 360 * Math.cos((c.lat * Math.PI) / 180), lng: c.lng + ((folga.right - folga.left) / 2 / mundo) * 360 })
  }, [selecionada, todas, pronto, folga])

  // Mudou o grupo (cidade ou minha lista): mostra só os pinos dele e enquadra todos.
  const chave = casas.map((c) => c.id).sort().join()
  React.useEffect(() => {
    const m = mapa.current
    const g = window.google?.maps
    if (!m || !g || !pronto) return
    const ids = new Set(chave.split(','))
    marcadores.current.forEach(({ mk }, id) => { mk.map = ids.has(id) ? m : null })
    const alvo = todas.filter((c) => ids.has(c.id))
    if (!alvo.length) return
    /* Uma casa bem longe das outras (Pipa, por exemplo) fica no mapa, mas não encolhe a cidade inteira para caber. */
    const meio = (k) => alvo.map((c) => c[k]).sort((x, y) => x - y)[Math.floor(alvo.length / 2)]
    const perto = alvo.filter((c) => distancia(c, { lat: meio('lat'), lng: meio('lng') }) < 25)
    const b = new g.LatLngBounds()
    ;(perto.length > alvo.length * 0.6 ? perto : alvo).forEach((c) => b.extend({ lat: c.lat, lng: c.lng }))
    if (alvo.length === 1) { m.setCenter(b.getCenter()); m.setZoom(15) } else m.fitBounds(b, folga)
  }, [chave, todas, pronto, folga])

  React.useEffect(() => {
    const m = mapa.current
    if (!m || !meu.current || !eu) return
    meu.current.position = eu
    meu.current.map = m
    m.panTo(eu)
    if (m.getZoom() < 14) m.setZoom(14)
  }, [eu, pronto])

  return <div ref={caixa} className="gd-mapa__mapa" role="region" aria-label="Mapa das casas do Guia" />
}
