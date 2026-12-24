import React from 'react'
import ScwIcon from '../../../components/IconeSite'
import { TEXTOS } from '../../../data/conteudo/edicoes'

/*
 * VÍDEO DE LANÇAMENTO — só nas edições em que o acervo guarda o vídeo (hoje, a
 * Cartoon: saiu da abertura da Home quando a edição encerrou, 16/11/2026).
 * Identificado como lançamento, para ninguém ler como campanha em curso.
 * Não toca sozinho: `preload="none"` e capa; o arquivo só baixa no play, com
 * controles nativos. Só existe com a aba aberta: trocar de aba para o vídeo.
 */
export function Lancamento({ video, tema, aberta }) {
  const L = TEXTOS.lancamento
  return (
    <div className="ed-lanc">
      <div className="ed-lanc__texto">
        <h3 className="scw-h2">{L.titulo}</h3>
        <p className="scw-corpo">{L.texto}</p>
        <a className="scw-btn edx-lanc__ir" href={video.instagram} target="_blank" rel="noopener noreferrer" aria-label={`${L.instagram} (abre em nova aba)`}>
          <ScwIcon nome="instagram" tamanho={24} /> {L.instagram}
        </a>
      </div>
      <figure className="ed-lanc__tela">
        {aberta && <video src={video.src} poster={video.capa} preload="none" controls playsInline aria-label={L.video(tema)} />}
      </figure>
    </div>
  )
}

export default Lancamento
