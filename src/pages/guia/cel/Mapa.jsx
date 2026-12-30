/* O mapa no celular é a tela inteira: a busca flutua no alto, as cidades logo abaixo e as casas passam num trilho em cima do
   mapa. O cartão que para no meio acende o pino; tocar no pino traz o cartão. `?lista=1` abre só as casas guardadas. */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { APP, MAPA as T } from '../../../data/conteudo/guiaApp'
import { usePosicao, distancia, porBairro, gravarFiltro, link, semMovimento } from '../nucleo'
import { CartaoCasa, Ir, CHOCO, DET } from '../partes'
import { Ficha } from '../filtros'
import MapaGoogle from '../MapaGoogle'

const MapaReserva = React.lazy(() => import('../MapaGuia'))
const FOLGA = { top: 150, right: 40, bottom: 190, left: 40 } // a busca e as cidades em cima, o trilho embaixo

export default function Mapa({ dados, endereco, lista, alternar }) {
  const cidades = [...new Set(dados.casas.map((c) => c.cidade))]
  const [foco, setFoco] = React.useState(() => (endereco.q.has('lista') ? 'lista' : cidades[0]))
  const [sel, setSel] = React.useState(null)
  const [reserva, setReserva] = React.useState(false)
  const trilho = React.useRef(null)
  const { pos, falhou, pedir } = usePosicao()
  const falhouMapa = React.useCallback(() => setReserva(true), [])

  const casas = React.useMemo(() => {
    const r = porBairro(dados.casas.filter((c) => (foco === 'lista' ? lista.includes(c.id) : c.cidade === foco)))
    return pos ? r.map((c) => ({ ...c, _d: distancia(pos, c) })).sort((a, b) => a._d - b._d) : r
  }, [dados.casas, foco, lista, pos])
  const chave = casas.map((c) => c.id).join()
  const escolher = (f) => { setFoco(f); setSel(null); trilho.current.scrollTo({ left: 0 }); gravarFiltro(link('mapa', { lista: f === 'lista' ? 1 : '' })) }
  const aoTocarPino = React.useCallback((id) => {
    setSel(id)
    trilho.current?.querySelector(`[data-casa="${id}"]`)?.scrollIntoView({ behavior: semMovimento() ? 'instant' : 'smooth', inline: 'center', block: 'nearest' })
  }, [])
  /* Só depois que a pessoa passa o trilho: ao abrir, o mapa mostra a cidade inteira. */
  const passou = React.useRef(false)
  React.useEffect(() => {
    const io = new IntersectionObserver((es) => { const meio = es.find((e) => e.intersectionRatio > 0.9); if (meio && passou.current) setSel(meio.target.dataset.casa) }, { root: trilho.current, threshold: [0.92] })
    trilho.current.querySelectorAll('[data-casa]').forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [chave])

  return (
    <div className="gc-mapa">
      <h1 className="gd-sr">{T.titulo}</h1>
      <div className="gc-mapa__caixa">
        {reserva ? <React.Suspense fallback={null}><MapaReserva casas={casas} aoAbrir={aoTocarPino} /></React.Suspense>
          : <MapaGoogle todas={dados.casas} casas={casas} selecionada={sel} aoSelecionar={aoTocarPino} aoFalhar={falhouMapa} eu={pos} folga={FOLGA} />}
      </div>
      <div className="gc-mapa__alto">
        <Ir tela="explorar" params={{ foco: 1 }} className="gd-busca"><IconeSCW nome="busca" cor={CHOCO} cor2={DET} tamanho={24} /><span>{APP.buscar}</span></Ir>
        <div>{cidades.map((c) => <Ficha key={c} on={foco === c} onClick={() => escolher(c)}>{c}</Ficha>)}<Ficha on={foco === 'lista'} onClick={() => escolher('lista')}>{`${T.minha}${lista.length ? ` (${lista.length})` : ''}`}</Ficha></div>
      </div>
      <div className="gc-mapa__pe">
        {!reserva && <button type="button" className="gc-redondo" onClick={pedir} aria-label={T.eu}><IconeSCW nome="pin" cor={CHOCO} cor2={DET} tamanho={26} /></button>}
        {falhou && <p className="gd-aviso" role="status">{T.semPosicao}</p>}
        <ul ref={trilho} onPointerDown={() => { passou.current = true }}>
          {casas.map((c) => <li key={c.id} data-casa={c.id} className={sel === c.id ? 'is-sel' : ''}><CartaoCasa casa={c} titulo="h2" linha salva={lista.includes(c.id)} alternar={alternar} dist={c._d} /></li>)}
          {!casas.length && <li className="gc-mapa__vazia">{T.vazia}</li>}
        </ul>
      </div>
    </div>
  )
}
