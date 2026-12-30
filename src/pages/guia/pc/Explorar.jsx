/* Lista e mapa numa tela só: a casa em que o mouse passa acende no mapa, o pino tocado traz a casa para a vista, e filtro muda
   os dois juntos. Os tipos ficam sempre à mão; o resto abre ao lado. `?lista=1` mostra só as casas guardadas. */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { EXPLORAR as T, MAPA } from '../../../data/conteudo/guiaApp'
import { semMovimento } from '../nucleo'
import { AcaoBt, CartaoCasa, Folha, CHOCO, DET } from '../partes'
import { Lugar } from '../Lugar'
import { Ficha, Nada, useFiltros } from '../filtros'
import MapaGoogle from '../MapaGoogle'

const MapaReserva = React.lazy(() => import('../MapaGuia'))
const FAIXA = { lado: 0.78, vaga: 0.62 }

export default function Explorar({ dados, endereco, lista, alternar }) {
  const x = useFiltros({ dados, endereco, lista })
  const [folha, setFolha] = React.useState(false)
  const [sel, setSel] = React.useState(null)
  const [realce, setRealce] = React.useState(null)
  const [reserva, setReserva] = React.useState(false)
  const caixa = React.useRef(null)
  const fechar = React.useCallback(() => setFolha(false), [])
  const falhouMapa = React.useCallback(() => setReserva(true), [])
  const aoTocarPino = React.useCallback((id) => {
    setSel(id)
    caixa.current?.querySelector(`[data-casa="${id}"]`)?.scrollIntoView({ behavior: semMovimento() ? 'instant' : 'smooth', block: 'center' })
  }, [])
  const outros = x.marcados.filter(([k]) => k !== 'tipo')
  return (
    <div className="gp-lista" ref={caixa}>
      <div className="gp-lista__filtros">
        {x.tipos}
        <button type="button" className="gd-ficha gp-lista__mais" onClick={() => setFolha(true)}><IconeSCW nome="filtro" cor={CHOCO} cor2={DET} tamanho={28} />{T.filtros}{outros.length > 0 && <b>{outros.length}</b>}</button>
      </div>
      <div className="gp-lista__res">
        {x.lugar && <Lugar {...x.lugar} topo className="gd-lugar--faixa" pc={FAIXA} />}
        <div className="gp-lista__topo">
          {x.lugar ? <p aria-live="polite">{x.quantas}</p> : <h1 aria-live="polite">{x.quantas}</h1>}
          <Ficha on={x.f.lista} desenho="pin-coracao" onClick={() => x.mudar('lista', !x.f.lista)}>{MAPA.minha}{lista.length ? ` (${lista.length})` : ''}</Ficha>
          {outros.map(([k, v, nome]) => <button key={k + v} type="button" className="gd-ficha" aria-pressed="true" aria-label={`Tirar ${nome}`} onClick={() => x.tirar(k, v)}>{nome}<IconeSCW nome="fechar" cor="#FEF0DD" tamanho={18} /></button>)}
          {(x.n > 0 || x.f.q) && <button type="button" className="gd-lk" onClick={x.limpar}>{T.limpar}</button>}
        </div>
        {x.perto && <p className="gd-aviso" role="status">{T.semGeo}</p>}
        {x.casas.length ? (
          <ul>{x.casas.map((c) => <li key={c.id} data-casa={c.id} className={sel === c.id ? 'is-sel' : ''} onMouseEnter={() => setRealce(c.id)} onMouseLeave={() => setRealce(null)}><CartaoCasa casa={c} titulo="h2" salva={lista.includes(c.id)} alternar={alternar} dist={c._d} sizes="26vw" /></li>)}</ul>
        ) : x.f.lista && !lista.length ? <p className="gd-nada">{MAPA.vazia}</p> : <Nada q={x.f.q} />}
      </div>
      <div className="gp-lista__mapa">
        {reserva ? <React.Suspense fallback={null}><MapaReserva casas={x.casas} aoAbrir={aoTocarPino} /></React.Suspense>
          : <MapaGoogle todas={dados.casas} casas={x.casas} selecionada={sel} realce={realce} aoSelecionar={aoTocarPino} aoFalhar={falhouMapa} eu={x.pos} />}
        {!reserva && <button type="button" className="gd-coracao gp-lista__eu" onClick={x.pedir} aria-label={MAPA.eu}><IconeSCW nome="pin" cor={CHOCO} cor2={DET} tamanho={24} /></button>}
        {x.semPosicao && !x.perto && <p className="gd-aviso" role="status">{MAPA.semPosicao}</p>}
      </div>
      {folha && <Folha titulo={T.filtros} fechar={fechar} rodape={<><button type="button" className="gd-lk" onClick={x.limpar}>{T.limpar}</button><AcaoBt onClick={fechar}>{T.ver(x.casas.length)}</AcaoBt></>}>{x.grupos(false)}</Folha>}
    </div>
  )
}
