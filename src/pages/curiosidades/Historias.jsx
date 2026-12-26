/* As doze histórias (Wilker, 25/12/2026: "planejar melhor a página inteira"): um objeto desenhado para cada uma, todos à vista.
   Tocar num deles abre a folha, com as fotos da edição, a resposta e a passagem para a próxima. */
import React from 'react'
import { GaleriaCard } from '../../components/GaleriaCard'
import IconeSite from '../../components/IconeSite'
import { Botao, CabecaDeSecao } from '../../components/pecas'
import { useArrastarFechar } from '../../hooks/useArrastarFechar'
import { fotosCuriosidades, objetosDasHistorias } from '../../data/imageLibrary'
import { curiosidades as T } from '../../data/conteudo/textos/curiosidades.js'
import { EDICOES } from '../edicoes/acervo'

const C = T.historias
const SAIDA = 260
const EDICAO = Object.fromEntries(EDICOES.map((e) => [e.code, e]))
const CAPAS = fotosCuriosidades('cartas')
const MAIS = fotosCuriosidades('maisCartas')
const fotosDa = (code) => [CAPAS[code], ...MAIS[code]].map((f) => ({ ...f, alt: f.alt || C.fotos(EDICAO[code].ano) }))
const Objeto = ({ n }) => <i className="pp-cur-objeto" aria-hidden="true" style={{ backgroundImage: `url(${objetosDasHistorias})`, backgroundPosition: `${(n / (C.itens.length - 1)) * 100}% 0`, backgroundSize: `${C.itens.length * 100}% 100%` }} />

function Folha({ n, trocar, fechar, ir }) {
  const caixa = React.useRef(null)
  const titulo = React.useRef(null)
  const [saindo, setSaindo] = React.useState(false)
  const sair = React.useCallback(() => setSaindo(true), [])
  const puxador = useArrastarFechar(sair)
  const total = C.itens.length
  const c = C.itens[n]
  const anda = (passo) => trocar((n + passo + total) % total)
  React.useEffect(() => {
    caixa.current.showModal()
    const antes = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = antes }
  }, [])
  React.useEffect(() => { titulo.current?.focus({ preventScroll: true }); if (caixa.current) caixa.current.scrollTop = 0 }, [n])
  React.useEffect(() => {
    if (!saindo) return undefined
    const t = setTimeout(fechar, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : SAIDA)
    return () => clearTimeout(t)
  }, [saindo, fechar])
  return (
    <dialog ref={caixa} className={`pp-cur-folha${saindo ? ' is-saindo' : ''}`} aria-labelledby="pp-cur-folha-t" onCancel={(e) => { e.preventDefault(); sair() }}
      onClick={(e) => { if (e.target === e.currentTarget) sair() }} onKeyDown={(e) => { const passo = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (passo) { e.preventDefault(); anda(passo) } }}>
      <div className="pp-cur-folha__corpo">
        <div className="pp-cur-folha__alto">
          <span className="scw-folha__puxador" aria-hidden="true" ref={puxador} />
          <Objeto key={c.edicao} n={n} />
          <p>{c.pergunta}</p>
          <button type="button" onClick={sair} aria-label={C.fechar}><IconeSite nome="fechar" tamanho={22} /></button>
        </div>
        <div key={c.edicao} className="pp-cur-folha__conta">
          <GaleriaCard pe papel="palco" fotos={fotosDa(c.edicao)} nome={C.fotos(EDICAO[c.edicao].ano)} prioridade />
          <div className="pp-cur-folha__texto">
            <h2 id="pp-cur-folha-t" ref={titulo} tabIndex={-1}>{c.titulo}</h2>
            <p>{c.texto}</p>
          </div>
        </div>
        <div className="pp-cur-folha__pe">
          <Botao tom="choco" onClick={() => anda(1)}>{C.proxima}</Botao>
          <a className="pp-link" href={`/edicoes/${c.edicao}`} onClick={ir(`/edicoes/${c.edicao}`)}>{c.link || C.link(EDICAO[c.edicao])}</a>
        </div>
      </div>
    </dialog>
  )
}

export function Historias({ ir }) {
  const [aberta, setAberta] = React.useState(null)
  const lista = React.useRef(null)
  const ultima = React.useRef(null)
  const fechar = React.useCallback(() => setAberta(null), [])
  /* Ao fechar, o foco volta ao objeto da história que estava aberta. */
  React.useEffect(() => {
    if (aberta === null && ultima.current !== null) lista.current.querySelectorAll('button')[ultima.current].focus({ preventScroll: true })
    ultima.current = aberta
  }, [aberta])
  return (
    <section id={C.ancora} className="pp-tela pp-cur-historias" data-tela="" data-fundo="choco" aria-labelledby="pp-cur-historias-tit">
      <CabecaDeSecao id="pp-cur-historias-tit" titulo={C.titulo} />
      <ul ref={lista} className="pp-cur-objetos">
        {C.itens.map((c, i) => (
          <li key={c.edicao} data-parada={i === 6 ? '' : undefined}>
            <button type="button" aria-haspopup="dialog" onClick={() => setAberta(i)}><Objeto n={i} /><span>{c.pergunta}</span></button>
          </li>
        ))}
      </ul>
      {aberta !== null && <Folha n={aberta} trocar={setAberta} fechar={fechar} ir={ir} />}
    </section>
  )
}

export default Historias
