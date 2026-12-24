import React from 'react'
import { Botao } from '../../../components/Botao'
import { PAGINA } from '../../../data/conteudo/edicoes'
import { fotoAte } from '../../../data/imageLibrary'
import { EDICOES } from '../acervo'
import { useCelular } from '../useCelular'
import { CartaoEdicao } from './CartaoEdicao'

/*
 * ABERTURA. Computador: as 17 edições de pé sobre a linha dos anos, uma foto de
 * combo para cada uma, na mesma coluna do ponto dela na régua. Celular: as 17 num
 * mosaico de cartões, da mais nova à estreia. Tocar leva à edição.
 */
const H = PAGINA.heroi
const ULTIMA = EDICOES[EDICOES.length - 1]

export function Abertura({ ir }) {
  const celular = useCelular()
  return (
    <header className="ed-abre" data-tela="">
      <div className="ed-abre__texto">
        <h1 className="scw-h1" tabIndex={-1}>{H.titulo[0]}<em>{H.titulo[1]}</em>{H.titulo[2]}</h1>
        <div>
          <p>{celular ? PAGINA.celular.lead : H.lead}</p>
          {!celular && <div className="ed-abre__acoes">
            <Botao desenho="edicao" className="d-edicoes" href={`/edicoes/${EDICOES[0].code}`} onClick={ir(EDICOES[0].code)}>{H.comecar}</Botao>
            <Botao desenho="seta-direita" claro href={`/edicoes/${ULTIMA.code}`} onClick={ir(ULTIMA.code)}>{H.ultima(ULTIMA.tema)}</Botao>
          </div>}
        </div>
      </div>
      {celular ? (
        <nav aria-label={H.escolher}>
          <ul className="ed-mosaico">{[...EDICOES].reverse().map((e) => <li key={e.code}><CartaoEdicao e={e} ir={ir} largo={e === ULTIMA} /></li>)}</ul>
        </nav>
      ) : <nav className="ed-fila" aria-label={H.escolher}>
        <ol>
          {EDICOES.map((e, i) => (
            <li key={e.code} style={{ '--i': i, '--alto': (0.74 + 0.16 * Math.sin(i * 0.9)).toFixed(3) }}>
              <a href={`/edicoes/${e.code}`} onClick={ir(e.code)} aria-label={`${e.tema}, ${e.ano}`}>
                <b aria-hidden="true">{e.tema}</b>
                <img src={fotoAte(e.capa.src, 480)} alt="" decoding="async" style={{ objectPosition: e.capa.position }} />
                <span aria-hidden="true">{e.ano}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>}
    </header>
  )
}

export default Abertura
