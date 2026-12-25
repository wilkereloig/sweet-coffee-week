/* Mapa. Celular: o mapa em cima e a faixa de casas embaixo, sem cobrir o mapa; passar a faixa
   escolhe a casa. Computador: a lista à esquerda; o mouse no cartão acende o pino. `?lista=1`
   abre só as casas guardadas. Google Maps; sem ele, o mapa reserva (MapaGuia.jsx). */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { MAPA as T } from '../../../data/conteudo/guiaApp'
import { usePosicao, distancia, porBairro, gravarFiltro, link, semMovimento } from '../nucleo'
import { CartaoCasa, CHOCO, DET } from '../partes'
import MapaGoogle from '../MapaGoogle'

const MapaReserva = React.lazy(() => import('../MapaGuia'))
const estreito = () => window.matchMedia('(max-width: 900px)').matches

export default function Mapa({ dados, endereco, lista, alternar }) {
  const cidades = [...new Set(dados.casas.map((c) => c.cidade))]
  const [foco, setFoco] = React.useState(() => (endereco.q.has('lista') ? 'lista' : cidades[0]))
  const [sel, setSel] = React.useState(null)
  const [realce, setRealce] = React.useState(null)
  const [reserva, setReserva] = React.useState(false)
  const faixa = React.useRef(null)
  const { pos, falhou, pedir } = usePosicao()
  const falhouMapa = React.useCallback(() => setReserva(true), [])

  const casas = React.useMemo(() => {
    const r = porBairro(dados.casas.filter((c) => (foco === 'lista' ? lista.includes(c.id) : c.cidade === foco)))
    return pos ? r.map((c) => ({ ...c, _d: distancia(pos, c) })).sort((a, b) => a._d - b._d) : r
  }, [dados.casas, foco, lista, pos])
  const chave = casas.map((c) => c.id).join()
  const escolherFoco = (f) => { setFoco(f); setSel(null); faixa.current.scrollTo({ left: 0, top: 0 }); gravarFiltro(link('mapa', { lista: f === 'lista' ? 1 : '' })) }

  /* Pino tocado: o cartão dele vem para a vista. */
  const aoTocarPino = React.useCallback((id) => {
    setSel(id)
    faixa.current?.querySelector(`[data-casa="${id}"]`)?.scrollIntoView({ behavior: semMovimento() ? 'instant' : 'smooth', inline: 'center', block: 'nearest' })
  }, [])
  /* Celular: o cartão que parou no meio da faixa acende o pino. */
  React.useEffect(() => {
    if (!estreito()) return undefined
    const io = new IntersectionObserver((es) => { const meio = es.find((e) => e.intersectionRatio > 0.9); if (meio) setSel(meio.target.dataset.casa) }, { root: faixa.current, threshold: [0.92] })
    faixa.current.querySelectorAll('[data-casa]').forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [chave])

  const botao = (id, nome) => <button key={id} type="button" className="gd-ficha" aria-pressed={foco === id} onClick={() => escolherFoco(id)}>{nome}</button>
  return (
    <div className="gd-mapa">
      <div className="gd-mapa__topo">
        <h1>{T.titulo}</h1>
        <div>{cidades.map((c) => botao(c, c))}{botao('lista', `${T.minha}${lista.length ? ` (${lista.length})` : ''}`)}</div>
      </div>
      <ul ref={faixa} className="gd-mapa__faixa">
        {casas.map((c) => (
          <li key={c.id} data-casa={c.id} className={sel === c.id ? 'is-sel' : ''} onMouseEnter={() => setRealce(c.id)} onMouseLeave={() => setRealce(null)}>
            <CartaoCasa casa={c} titulo="h2" linha salva={lista.includes(c.id)} alternar={alternar} dist={c._d} />
          </li>
        ))}
        {!casas.length && <li className="gd-mapa__vazia">{T.vazia}</li>}
      </ul>
      <div className="gd-mapa__caixa">
        {reserva ? <React.Suspense fallback={null}><MapaReserva casas={casas} aoAbrir={aoTocarPino} /></React.Suspense>
          : <MapaGoogle todas={dados.casas} casas={casas} selecionada={sel} realce={realce} aoSelecionar={aoTocarPino} aoFalhar={falhouMapa} eu={pos} />}
        {!reserva && <button type="button" className="gd-mapa__eu" onClick={pedir} aria-label={T.eu}><IconeSCW nome="pin" cor={CHOCO} cor2={DET} tamanho={24} /></button>}
        {falhou && <p className="gd-mapa__aviso" role="status">{T.semPosicao}</p>}
      </div>
    </div>
  )
}
