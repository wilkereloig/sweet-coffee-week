/* Mapa do Guia no Google Maps (Wilker, 15/12/2026: "é para usar o mapa do Google"),
   com a mesma chave e o mesmo carregador do mapa da edição
   (src/edicao/componentes/mapa/MapaGoogle.jsx). Sem chave, ou chave recusada,
   avisa `aoFalhar` e a tela usa o mapa reserva (MapaGuia, MapLibre).
   O marcador é o botão (gmpClickable): o Google engole clique de filho focável. */
import React from 'react'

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

const iniciais = (nome) => nome.split(' ').map((p) => p[0]).filter((l) => /[A-ZÁÉÓ]/.test(l)).slice(0, 2).join('')
const umaVez = (fazer) => { let ultimo = 0; return () => { const t = performance.now(); if (t - ultimo < 400) return; ultimo = t; fazer() } }

export default function MapaGoogle({ casas, selecionada, aoSelecionar, foco, aoFalhar }) {
  const caixa = React.useRef(null)
  const mapa = React.useRef(null)
  const marcadores = React.useRef(new Map())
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
        disableDefaultUI: true, zoomControl: true, gestureHandling: 'greedy', clickableIcons: false,
      })
      mapa.current = m
      casas.forEach((c) => {
        const el = document.createElement('span')
        el.className = 'gd-pin'
        el.innerHTML = `<span>${iniciais(c.nome)}</span>`
        const mk = new AdvancedMarkerElement({ map: m, position: { lat: c.lat, lng: c.lng }, content: el, title: `${c.nome}, ${c.bairro}`, gmpClickable: true })
        const tocar = umaVez(() => aoSelecionar(c.id))
        mk.addListener('click', tocar)
        mk.addEventListener?.('gmp-click', tocar)
        marcadores.current.set(c.id, { mk, el })
      })
      setPronto(true)
    }).catch(() => aoFalhar?.())
    return () => {
      vivo = false
      marcadores.current.forEach(({ mk }) => { mk.map = null })
      marcadores.current.clear()
      avisarFalha = null
    }
  }, [casas, aoSelecionar, aoFalhar])

  React.useEffect(() => {
    marcadores.current.forEach(({ el, mk }, id) => {
      el.classList.toggle('is-sel', id === selecionada)
      mk.zIndex = id === selecionada ? 10 : 1
    })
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
    if (alvo.length === 1) { m.setCenter(b.getCenter()); m.setZoom(15) } else m.fitBounds(b, 56)
  }, [foco, casas, pronto])

  return <div ref={caixa} className="gd-mapa__mapa" role="region" aria-label="Mapa das casas do Guia" />
}
