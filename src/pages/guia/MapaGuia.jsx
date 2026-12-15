import React from 'react'
import * as maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
/* O MapLibre 6 acha o próprio worker por `new URL('./maplibre-gl-worker.mjs', import.meta.url)`,
   que o Vite não empacota (no dev dá 404 e o mapa fica sem fundo). O Vite empacota o worker
   e entrega o endereço. */
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'

maplibregl.setWorkerUrl(workerUrl)

/* Mapa do Guia (carregado sob demanda): o mesmo provedor do mapa da edição
   (OpenFreeMap, sem chave; ver src/edicao/componentes/mapa/MapaUnidades.jsx),
   mas separado dele: o Guia vale o ano inteiro. Cada casa é um <button> com o
   nome; tocar abre a ficha. O mapa é complementar: tudo existe na lista. */
const ESTILO = 'https://tiles.openfreemap.org/styles/liberty'

export default function MapaGuia({ casas, foco, aoAbrir }) {
  const caixa = React.useRef(null)
  const mapa = React.useRef(null)
  const [erro, setErro] = React.useState(false)

  React.useEffect(() => {
    let m
    try {
      m = new maplibregl.Map({ container: caixa.current, style: ESTILO, center: [-35.2, -5.82], zoom: 11.3, cooperativeGestures: true, attributionControl: { compact: true } })
    } catch { setErro(true); return undefined }
    mapa.current = m
    m.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right')
    m.on('error', (e) => { if (e?.error?.status >= 400 && !m.loaded()) setErro(true) })
    casas.forEach((c) => {
      const el = document.createElement('button')
      el.type = 'button'
      el.className = 'gd-pin'
      el.setAttribute('aria-label', `${c.nome}, ${c.bairro}`)
      el.innerHTML = `<span>${c.nome.split(' ').map((p) => p[0]).filter((l) => /[A-ZÁÉÓ]/.test(l)).slice(0, 2).join('')}</span>`
      el.addEventListener('click', () => aoAbrir(c.id))
      new maplibregl.Marker({ element: el, anchor: 'bottom' }).setLngLat([c.lng, c.lat]).addTo(m)
    })
    return () => m.remove()
  }, [casas, aoAbrir])

  React.useEffect(() => {
    const m = mapa.current
    if (!m || !foco) return
    const pts = casas.filter((c) => c.cidade === foco)
    if (!pts.length) return
    const b = new maplibregl.LngLatBounds()
    pts.forEach((c) => b.extend([c.lng, c.lat]))
    m.fitBounds(b, { padding: 60, maxZoom: 14, duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 900 })
  }, [foco, casas])

  if (erro) return <div className="gd-mapa__erro">O mapa não carregou agora. Todas as casas estão na lista acima.</div>
  return <div ref={caixa} className="gd-mapa__mapa" />
}
