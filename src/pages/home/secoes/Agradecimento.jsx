import React from 'react'
import { AGRADECIMENTO, QUEM_FAZ as T, ULTIMA_EDICAO } from '../../../data/conteudo/home'
import { CARTOON_PARTICIPANTES, logoCartoon } from '../../../data/cartoonParticipantes'
import { CREDITOS_ULTIMA_EDICAO } from '../../../data/imageLibrary'
import { Creditos } from '../../../components/blocos/Creditos'

/* ============================================================================
   08 Quem faz o festival (site cinza, 12/12): o bloco B14 do sistema
   (components/blocos/Creditos.jsx). As 27 casas abrem a seção (crítica 12/12:
   vieram do obrigado do topo); depois Patrocinador, Apoio e Realização.
   ========================================================================= */
const CASAS = {
  titulo: ULTIMA_EDICAO.casas.titulo(CARTOON_PARTICIPANTES.length),
  texto: ULTIMA_EDICAO.casas.texto,
  lista: CARTOON_PARTICIPANTES.map((c) => ({ ...c, logo: logoCartoon(c.slug) })),
}

export function Agradecimento() {
  return (
    <Creditos
      id="hm-grato-titulo"
      titulo={T.titulo}
      edicao={T.edicao}
      casas={CASAS}
      creditos={CREDITOS_ULTIMA_EDICAO(AGRADECIMENTO.creditos)}
      rodape={T.idealizacao}
    />
  )
}

export default Agradecimento
