import React from 'react'
import { TituloSecao } from '../../../components/TituloSecao'
import { FALAS } from '../../../data/conteudo/participar'
import { VIVEU as T } from '../../../data/conteudo/home'
import { Conversa } from '../../../components/blocos/Conversa'

/* ============================================================================
   06 Quem viveu conta (Wilker 12/12: "melhorar e usar as logos das marcas"):
   o bloco B11 do sistema (components/blocos/Conversa.jsx). Falas reais e
   transcritas (participar.js); o vídeo de cada uma toca ao lado do balão (15/12).
   ========================================================================= */
export function QuemViveu() {
  return (
    <section className="scw-secao scw-secao--bege hm-viveu" aria-labelledby="hm-viveu-titulo">
      <TituloSecao id="hm-viveu-titulo" desenho="depoimento" det={'#01AFCC'}>{T.titulo}</TituloSecao>
      <Conversa id="hm-conversa-fala" falas={FALAS} rotulo={T.escolher} />
    </section>
  )
}

export default QuemViveu
