import React from 'react'
import { TituloSecao } from '../../../components/TituloSecao'
import { Botao } from '../../../components/Botao'
import { IconeParado } from '../../../components/IconeSCW'
import { AWARDS_DADOS } from '../../../data/handoff/awardsData'
import { logoDaMarca } from '../../../data/imageLibrary'
import { ESTANTE as T } from '../../../data/conteudo/home'
import { ranking } from '../../sweet-awards/consulta'

/* ============================================================================
   Prévia do Sweet Awards (Wilker 22/12): a estante de troféus. Cada troféu
   desenhado é um lugar no pódio de verdade, na cor do pódio do site (1º
   amarelo, 2º creme, 3º laranja), somando as edições com premiação. Conta de
   sweet-awards/consulta.js. CSS: `.hm-est*` em scw-home.css.
   ========================================================================= */
const CORES = { 1: '#FDBB1A', 2: '#FEF0DD', 3: '#FF4810' }
const CASAS = ranking(AWARDS_DADOS.edicoes, 4)
  .map((r) => ({ ...r, trofeus: [...Array(r.p1).fill(1), ...Array(r.p2).fill(2), ...Array(r.p3).fill(3)] }))
const MAIOR = Math.max(...CASAS.map((r) => r.total))
const Trofeu = ({ lugar }) => <IconeParado nome="trofeu" cor={`color-mix(in srgb, ${CORES[lugar]} 58%, #4D257E)`} cor2={CORES[lugar]} />

export function Estante({ ir }) {
  const lista = React.useRef(null)
  const [visto, setVisto] = React.useState(false)
  React.useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') { setVisto(true); return undefined }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisto(true); io.disconnect() } }, { threshold: 0.2 })
    io.observe(lista.current)
    return () => io.disconnect()
  }, [])
  return (
    <section className="scw-secao hm-est" aria-labelledby="hm-est-titulo">
      <TituloSecao id="hm-est-titulo" desenho="medalha" cor="#FEF0DD" det="#FDBB1A">{T.titulo}</TituloSecao>
      <p className="hm-est__legenda">{T.legenda} {[1, 2, 3].map((l) => <span key={l}><Trofeu lugar={l} />{T.lugar(l)}</span>)}</p>
      <ol className="hm-est__lista" data-visto={visto || undefined} ref={lista} style={{ '--maior': MAIOR }}>
        {CASAS.map((r) => (
          <li key={r.nome}>
            <img src={logoDaMarca(r.nome)} alt="" width="160" height="160" loading="lazy" decoding="async" />
            <div>
              <h3>{r.nome}</h3>
              <span className="hm-est__total">{T.total(r.total)}</span>
              <span className="scw-sr">{T.detalhe(r)}</span>
              <div className="hm-est__trofeus" aria-hidden="true">
                {r.trofeus.map((l, i) => <span key={i} style={{ '--i': i }}><Trofeu lugar={l} /></span>)}
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div className="scw-acoes"><Botao desenho="medalha" claro href="/sweet-awards" onClick={ir('/sweet-awards')}>{T.botao}</Botao></div>
    </section>
  )
}

export default Estante
