/* Mapa do Guia no Google Maps (Wilker, 15/12/2026: "é para usar o mapa do Google"),
   com a mesma chave e o mesmo carregador do mapa da edição
   (src/edicao/componentes/mapa/MapaGoogle.jsx). Sem chave, ou chave recusada,
   avisa `aoFalhar` e a tela usa o mapa reserva (MapaGuia, MapLibre).
   O marcador é o botão (gmpClickable): o Google engole clique de filho focável. */
import React from 'react'
import { createRoot } from 'react-dom/client'
import IconeSCW from '../../components/IconeSCW'
import { APP } from '../../data/conteudo/guia'
import { estaAberta } from './nucleo'

const DESENHO = Object.fromEntries(APP.categorias.lista.map((c) => [c.id, c.desenho]))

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

const umaVez = (fazer) => { let ultimo = 0; return () => { const t = performance.now(); if (t - ultimo < 400) return; ultimo = t; fazer() } }

export default function MapaGoogle({ casas, selecionada, realce, aoSelecionar, foco, aoFalhar, eu }) {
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
      // Longe (cidade inteira), os pinos viram pontos para não se amontoarem; perto, o ícone do tipo.
      const densidade = () => caixa.current?.classList.toggle('is-longe', (m.getZoom() ?? 12) < 14)
      m.addListener('zoom_changed', densidade)
      densidade()
      casas.forEach((c) => {
        // Pino = selo redondo com o ícone do tipo da casa; o nome aparece quando escolhida.
        const el = document.createElement('span')
        el.className = `gd-pin${estaAberta(c) ? ' is-aberta' : ''}`
        const raiz = createRoot(el)
        raiz.render(<><span className="gd-pin__selo"><IconeSCW nome={DESENHO[c.tipo] || 'guia-docura'} cor="#FEF0DD" cor2="#FEF0DD" tamanho={20} /></span><span className="gd-pin__nome">{c.nome}</span></>)
        const mk = new AdvancedMarkerElement({ map: m, position: { lat: c.lat, lng: c.lng }, content: el, title: `${c.nome}, ${c.bairro}`, gmpClickable: true })
        const tocar = umaVez(() => aoSelecionar(c.id))
        mk.addListener('click', tocar)
        mk.addEventListener?.('gmp-click', tocar)
        marcadores.current.set(c.id, { mk, el, raiz })
      })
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
  }, [casas, aoSelecionar, aoFalhar])

  // Realce (mouse sobre o cartão, no computador) acende o pino sem mexer no mapa; escolher centraliza.
  React.useEffect(() => {
    const ativo = realce || selecionada
    marcadores.current.forEach(({ el, mk }, id) => {
      el.classList.toggle('is-sel', id === ativo)
      mk.zIndex = id === ativo ? 10 : 1
    })
  }, [realce, selecionada, pronto])

  React.useEffect(() => {
    const c = casas.find((x) => x.id === selecionada)
    if (c && mapa.current) mapa.current.panTo({ lat: c.lat, lng: c.lng })
  }, [selecionada, casas, pronto])

  React.useEffect(() => {
    const m = mapa.current
    const g = window.google?.maps
    if (!m || !g || !foco) return
    const alvo = casas.filter((c) => c.cidade === foco)
    if (!alvo.length) return
    const b = new g.LatLngBounds()
    alvo.forEach((c) => b.extend({ lat: c.lat, lng: c.lng }))
    // Celular: folga embaixo para a faixa de casas e em cima para os botões. Computador: a lista fica fora do mapa.
    if (alvo.length === 1) { m.setCenter(b.getCenter()); m.setZoom(15) } else m.fitBounds(b, window.matchMedia('(max-width: 900px)').matches ? { top: 72, right: 32, bottom: 170, left: 32 } : 64)
  }, [foco, casas, pronto])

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
