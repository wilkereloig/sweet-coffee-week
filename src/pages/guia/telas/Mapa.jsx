/* Mapa em tela cheia: cidade no topo, faixa de casas embaixo. Tocar num pin traz a
   casa na faixa; tocar no cartão abre a casa. Google Maps; sem ele, o mapa reserva. */
import React from 'react'
import { APP } from '../../../data/conteudo/guia'
import IconeSCW from '../../../components/IconeSCW'
import { estaAberta, usePosicao } from '../nucleo'
import { CartaoCasa, CHOCO } from '../partes'
import MapaGoogle from '../MapaGoogle'

const MapaReserva = React.lazy(() => import('../MapaGuia'))

export default function Mapa({ dados, lista, alternar }) {
  const cidades = [...new Set(dados.casas.map((c) => c.cidade))]
  const [cidade, setCidade] = React.useState(cidades[0] || 'Natal')
  const [soAbertas, setSoAbertas] = React.useState(false)
  const [sel, setSel] = React.useState(null)
  const [reserva, setReserva] = React.useState(false)
  const trilho = React.useRef(null)
  const { pos, falhou, pedir } = usePosicao()

  const casas = React.useMemo(() => dados.casas.filter((c) => !soAbertas || estaAberta(c)), [dados.casas, soAbertas])
  const naCidade = casas.filter((c) => c.cidade === cidade)
  const escolher = React.useCallback((id) => setSel(id), [])
  const falhouMapa = React.useCallback(() => setReserva(true), [])

  React.useEffect(() => {
    if (!sel) return
    trilho.current?.querySelector(`[data-casa="${sel}"]`)?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }, [sel])

  // Rolar a faixa escolhe a casa do meio (o mapa acompanha).
  React.useEffect(() => {
    const el = trilho.current
    if (!el) return undefined
    const io = new IntersectionObserver((es) => {
      const meio = es.filter((e) => e.isIntersecting && e.intersectionRatio > 0.9)[0]
      if (meio) setSel(meio.target.dataset.casa)
    }, { root: el, threshold: [0.9] })
    el.querySelectorAll('[data-casa]').forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [naCidade.length, cidade])

  if (!dados.casas.length) return <div className="gd-tela"><h1 className="gd-h1 gd-h1--tela">{APP.mapa.titulo}</h1><p className="gd-vazio">{APP.vazioReal}</p></div>

  return (
    <div className="gd-tela gd-mapa">
      <h1 className="gd-sr">{APP.mapa.titulo}</h1>
      <div className="gd-mapa__topo gd-chips gd-chips--trilho">
        {cidades.map((c) => <button key={c} type="button" className="gd-chip" aria-pressed={cidade === c} onClick={() => { setCidade(c); setSel(null) }}>{c}</button>)}
        <button type="button" className="gd-chip" aria-pressed={soAbertas} onClick={() => setSoAbertas((v) => !v)}>{APP.abertoPerto}</button>
      </div>
      <div className="gd-mapa__caixa">
        {reserva ? (
          <React.Suspense fallback={null}><MapaReserva casas={naCidade} foco={cidade} aoAbrir={escolher} /></React.Suspense>
        ) : (
          <MapaGoogle casas={casas} selecionada={sel} aoSelecionar={escolher} foco={cidade} aoFalhar={falhouMapa} eu={pos} />
        )}
        {!reserva && (
          <button type="button" className="gd-mapa__eu" onClick={pedir} aria-label={APP.mapa.perto}>
            <IconeSCW nome="pin" cor={CHOCO} cor2="#F10767" tamanho={22} />
          </button>
        )}
        {falhou && <p className="gd-mapa__aviso" role="status">{APP.mapa.semPosicao}</p>}
      </div>
      <div ref={trilho} className="gd-mapa__faixa">
        {naCidade.map((c) => (
          <div key={c.id} data-casa={c.id} className={`gd-mapa__item${sel === c.id ? ' is-sel' : ''}`}>
            <CartaoCasa casa={c} linha salva={lista.includes(c.id)} alternar={alternar} />
          </div>
        ))}
      </div>
    </div>
  )
}
