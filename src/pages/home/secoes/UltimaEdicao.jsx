import React from 'react'
import { CARTOON_AWARDS } from '../../../data/cartoonAwardsResults'
import { EDICAO_EM_DESTAQUE } from '../../../data/resultadosEdicao'
import { ULTIMA_EDICAO as T } from '../../../data/conteudo/home'
import { Botao } from '../../../components/Botao'
import { Pessoas } from '../../../components/blocos/Pessoas'
import { fotoEntregaLovers, fotoSuperLover } from '../../../data/imageLibrary'
import { GaleriaPremiados } from './GaleriaPremiados'
import { Agradecimento } from './Agradecimento'

const LOVERS = T.lovers.pessoas.map(([nome, slug]) => fotoSuperLover(slug, nome))

/* ============================================================================
   02 A última edição (reestruturação, 12/12): obrigado ao público, vencedores
   do Sweet Awards em galeria por categoria e Super Sweet Lovers; logo
   abaixo, Quem fez a Cartoon acontecer (Wilker 22/12: uma seção só sobre a Cartoon).
   Troca de edição por EDICAO_EM_DESTAQUE (resultadosEdicao.js).
   ========================================================================= */

export function UltimaEdicao({ ir }) {
  if (CARTOON_AWARDS.code !== EDICAO_EM_DESTAQUE) return null

  return (
    <section id="ultima-edicao" className="hm-ult" aria-labelledby="hm-ult-titulo">
      <header className="hm-ult__topo">
        <h2 id="hm-ult-titulo" className="hm-ult__titulo" tabIndex={-1}>
          <span>{T.titulo}</span>{' '}
          <img src="/images/awards-2026-2/sweet-lovers.webp" alt="Sweet Lovers" width="720" height="566" />
        </h2>
        <p className="hm-ult__apoio">{T.apoio}</p>
      </header>

      <div className="hm-ult__palco">
        <GaleriaPremiados cats={CARTOON_AWARDS.cats} code={EDICAO_EM_DESTAQUE} />

        <Pessoas titulo={T.lovers.titulo} texto={T.lovers.texto} pessoas={LOVERS} registro={{ ...T.lovers.entrega, foto: fotoEntregaLovers }} />

        <div className="scw-acoes">
          <Botao desenho="medalha" className="d-awards" href="/sweet-awards" onClick={ir('/sweet-awards')}>{T.podios}</Botao>
          <Botao desenho="laco" className="d-edicoes" href="/edicoes/2026.2" onClick={ir('/edicoes/2026.2')}>{T.secundaria}</Botao>
        </div>

        <Agradecimento />
      </div>
    </section>
  )
}

export default UltimaEdicao
