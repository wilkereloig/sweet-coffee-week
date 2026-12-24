import React from 'react'
import { QUEM_FAZ as T } from '../../../data/conteudo/home'
import { CARTOON_PARTICIPANTES, logoCartoon } from '../../../data/cartoonParticipantes'
import { CREDITOS_ULTIMA_EDICAO } from '../../../data/imageLibrary'
import { Casas } from '../../../components/blocos/Casas'
import { GradeCreditos } from '../../../components/blocos/Creditos'
import { useCelular } from '../useHome'

/* ============================================================================
   Quem fez a Cartoon acontecer: fecha a seção 02 (UltimaEdicao), no mesmo roxo.
   As casas empilhadas (blocos/Casas) e, num painel branco, Patrocinador, Apoio
   e Realização (B14). Tudo numa tela, no computador e no celular.
   Refeito em 22/12/2026, a pedido do Wilker.
   ========================================================================= */
const CASAS = CARTOON_PARTICIPANTES.map((c) => ({ ...c, logo: logoCartoon(c.slug) }))

export function Agradecimento() {
  const celular = useCelular()
  return (
    <div className="hm-grato" role="group" aria-labelledby="hm-grato-titulo" data-tela="coluna">
      <div className="hm-grato__casas">
        <h3 id="hm-grato-titulo" className="scw-pessoas__tit">{T.titulo}</h3>
        <p className="hm-grato__texto">{T.texto(CASAS.length)}</p>
        <Casas lista={CASAS} dica={T.dica} />
      </div>
      <div className="hm-grato__parceiros">
        <GradeCreditos creditos={CREDITOS_ULTIMA_EDICAO(T.creditos)} className="hm-grato__marcas" porte={celular ? 1.35 : 1} />
      </div>
    </div>
  )
}

export default Agradecimento
