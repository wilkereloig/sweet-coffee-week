import React from 'react'
import { Botao } from '../../components/Botao'
import { FotoAcervo } from '../../components/FotoAcervo'
import { fotosCuriosidades } from '../../data/imageLibrary'
import { MURAL as T } from '../../data/conteudo/curiosidades'
import { EDICOES } from '../edicoes/acervo'

/* O mural: uma história por edição, com a foto dela; tocar leva à edição.
   No celular vira faixa que desliza. CSS: `.cu-mural*` em scw-blocos.css. */
const FOTOS = fotosCuriosidades('mural')
const TEMA = Object.fromEntries(EDICOES.map((e) => [e.code, e]))

export function Mural({ ir }) {
  return (
    <section className="scw-secao cu-tela cu-mural" aria-labelledby="cu-titulo">
      <div className="cu-mural__topo">
        <h1 id="cu-titulo" className="scw-h1">{T.titulo}</h1>
        <Botao desenho="duvidas" className="d-curiosidades" href="/curiosidades/teste" onClick={ir('/curiosidades/teste')}>{T.teste}</Botao>
      </div>
      <ul className="cu-mural__lista">
        {T.itens.map((c, i) => (
          <li key={c.edicao}>
            <a href={`/edicoes/${c.edicao}`} onClick={ir(`/edicoes/${c.edicao}`)}>
              <span className="cu-mural__foto"><FotoAcervo foto={FOTOS[c.edicao]} alt="" prioridade={i === 0} /></span>
              <span className="cu-mural__texto">
                <b>{c.titulo}</b>
                <span>{c.texto}</span>
                <small>{T.edicao(TEMA[c.edicao])}</small>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Mural
