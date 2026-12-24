import React from 'react'
import { FotoAcervo } from '../../components/FotoAcervo'
import IconeSCW from '../../components/IconeSCW'
import { ControleFaixa } from '../../components/ControleFaixa'
import { useMidia } from '../../components/blocos/useMidia'
import { fotosCuriosidades } from '../../data/imageLibrary'
import { CARTAS as T } from '../../data/conteudo/curiosidades'
import { EDICOES } from '../edicoes/acervo'

/* As curiosidades (Wilker, 23/12/2026: "criar de forma legal as curiosidades
   para mostrar"): cada carta mostra a foto e uma pergunta; tocar vira a carta e
   conta a história. As duas faces ocupam o mesmo lugar, então nada empurra a
   página. Galeria de cartas inteiras, com controle: quatro por vez; a frente pergunta
   e o verso conta. No celular (24/12/2026) nada vira nem fica escondido: pergunta e
   história abertas, uma embaixo da outra (`Lida`), a cada três uma de foto larga.
   CSS: `.cu-carta*` em scw-curiosidades.css e telas/curiosidades.css; `.cu-lida*` em
   telas/curiosidades-celular.css. */
const FOTOS = fotosCuriosidades('cartas')
const TEMA = Object.fromEntries(EDICOES.map((e) => [e.code, e]))

function Carta({ c, i, ir }) {
  const [virada, setVirada] = React.useState(false)
  const frente = React.useRef(null)
  const verso = React.useRef(null)
  const mexeu = React.useRef(false)
  const id = `cu-carta-${i}`
  const virar = (v) => { mexeu.current = true; setVirada(v) }
  React.useEffect(() => {
    if (!mexeu.current) return undefined
    /* A face só aceita foco depois de aparecer, no meio do giro. */
    const t = setTimeout(() => (virada ? verso : frente).current?.focus({ preventScroll: true }), 240)
    return () => clearTimeout(t)
  }, [virada])
  return (
    <li className="cu-carta" data-virada={virada || undefined}>
      <div className="cu-carta__giro">
        <button ref={frente} type="button" className="cu-carta__frente" aria-expanded={virada} aria-controls={id} inert={virada ? '' : undefined} onClick={() => virar(true)}>
          <span className="cu-carta__foto"><FotoAcervo foto={FOTOS[c.edicao]} alt="" papel="cartao" prioridade={i < 4} /></span>
          <span className="cu-carta__pergunta"><b>{c.pergunta}</b><IconeSCW nome="virar" tamanho={30} cor="#3D1308" cor2="#F10767" /></span>
        </button>
        <div id={id} className="cu-carta__verso" inert={virada ? undefined : ''} onClick={(e) => { if (!e.target.closest('a')) virar(false) }}>
          <h3 ref={verso} tabIndex={-1}>{c.titulo}</h3>
          <p>{c.texto}</p>
          <div className="cu-carta__pe">
            <a href={`/edicoes/${c.edicao}`} onClick={ir(`/edicoes/${c.edicao}`)}>{T.edicao(TEMA[c.edicao])}</a>
            <button type="button" aria-label={T.voltar}><IconeSCW nome="virar" tamanho={30} cor="currentColor" cor2="currentColor" /></button>
          </div>
        </div>
      </div>
    </li>
  )
}

function Lida({ c, i, ir }) {
  return (
    <li className="cu-lida" data-larga={i % 3 === 0 || undefined}>
      <div className="cu-lida__foto"><FotoAcervo foto={FOTOS[c.edicao]} alt="" papel="cartao" prioridade={i === 0} /></div>
      <div className="cu-lida__titulos">
        <h2>{c.pergunta}</h2>
        <p className="cu-lida__resposta">{c.titulo}</p>
      </div>
      <p className="cu-lida__texto">{c.texto}</p>
      <a href={`/edicoes/${c.edicao}`} onClick={ir(`/edicoes/${c.edicao}`)}>{T.edicao(TEMA[c.edicao])}</a>
    </li>
  )
}

export function Cartas({ ir }) {
  const lista = React.useRef(null)
  const celular = useMidia('(max-width: 900px)')
  if (celular) {
    return (
      <section className="scw-secao cu-tela cu-lidas" data-tela="" aria-labelledby="cu-titulo">
        <h1 id="cu-titulo" className="scw-h1">{T.titulo}</h1>
        <ul>{T.itens.map((c, i) => <Lida key={c.edicao} c={c} i={i} ir={ir} />)}</ul>
      </section>
    )
  }
  return (
    <section className="scw-secao cu-tela cu-cartas" data-tela="" aria-labelledby="cu-titulo">
      <div className="cu-cartas__topo">
        <h1 id="cu-titulo" className="scw-h1">{T.titulo}</h1>
      </div>
      <ul ref={lista} className="scw-faixa cu-cartas__lista">{T.itens.map((c, i) => <Carta key={c.edicao} c={c} i={i} ir={ir} />)}</ul>
      <div className="cu-cartas__pe">
        <ControleFaixa alvo={lista} nome="cartas" />
        <p className="scw-lead cu-cartas__lead">{T.lead}</p>
      </div>
    </section>
  )
}

export default Cartas
