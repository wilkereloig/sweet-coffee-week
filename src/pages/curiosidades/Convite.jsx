import React from 'react'
import { Botao } from '../../components/Botao'
import { FotoAcervo } from '../../components/FotoAcervo'
import { fotosCuriosidades } from '../../data/imageLibrary'
import { CONVITE as T } from '../../data/conteudo/curiosidades'

/* A entrada de Curiosidades (Wilker 22/12): convida ao teste e deixa passar
   direto. Dois caminhos, na mesma tela. CSS: `.cu-convite*` em scw-blocos.css. */
const FOTOS = fotosCuriosidades('convite')

export function Convite({ ir }) {
  return (
    <section className="cu-tela cu-convite" aria-labelledby="cu-titulo">
      <div className="cu-convite__teste">
        <div className="cu-convite__texto">
          <h1 id="cu-titulo">{T.titulo}</h1>
          <p>{T.lead}</p>
          <Botao desenho="duvidas" claro href="/curiosidades/teste" onClick={ir('/curiosidades/teste')}>{T.fazer}</Botao>
        </div>
        <div className="cu-convite__fotos">{FOTOS.teste.map((f, i) => <FotoAcervo key={f.src} foto={f} prioridade={i === 0} />)}</div>
      </div>
      <a className="cu-convite__direto" href="/curiosidades/todas" onClick={ir('/curiosidades/todas')}>
        <FotoAcervo foto={FOTOS.direto} />
        <span><b>{T.direto}</b><small>{T.diretoTexto}</small></span>
      </a>
    </section>
  )
}

export default Convite
