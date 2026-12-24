import React from 'react'
import { CARTOON_AWARDS } from '../../../data/cartoonAwardsResults'
import { EDICAO_EM_DESTAQUE } from '../../../data/resultadosEdicao'
import { ULTIMA_EDICAO as T } from '../../../data/conteudo/home'
import { Botao } from '../../../components/Botao'
import { Pessoas } from '../../../components/blocos/Pessoas'
import { fotoEntregaLovers, fotoSuperLover } from '../../../data/imageLibrary'
import { useCelular } from '../useHome'
import { GaleriaPremiados } from './GaleriaPremiados'
import { PodioGaleria } from './PodioGaleria'
import { Agradecimento } from './Agradecimento'

/* Celular: só o pódio de Melhor Combo, num card; os outros ficam a um toque (Wilker, 24/12). */
const MELHOR_COMBO = CARTOON_AWARDS.cats.find((c) => c.nome === 'Melhor Combo')
const LOVERS = T.lovers.pessoas.map(([nome, slug]) => fotoSuperLover(slug, nome))

/* ============================================================================
   02 A última edição (reestruturação, 12/12): obrigado ao público, vencedores
   do Sweet Awards em galeria por categoria e Super Sweet Lovers; logo
   abaixo, Quem fez a Cartoon acontecer (Wilker 22/12: uma seção só sobre a Cartoon).
   Tela a tela (24/12), três telas: obrigado com o pódio · Super Sweet Lovers com o
   encontro com a Eline · quem fez. A seção é uma só; cada bloco dela é uma tela.
   Troca de edição por EDICAO_EM_DESTAQUE (resultadosEdicao.js).
   ========================================================================= */

export function UltimaEdicao({ ir }) {
  const celular = useCelular()
  if (CARTOON_AWARDS.code !== EDICAO_EM_DESTAQUE) return null

  const verPodios = <Botao desenho="medalha" className="d-mesma" href="/sweet-awards" onClick={ir('/sweet-awards')}>{T.podios}</Botao>

  return (
    <section id="ultima-edicao" className="hm-ult" aria-labelledby="hm-ult-titulo">
      <div className="hm-ult__abre" data-tela="">
        <header className="hm-ult__topo">
          <h2 id="hm-ult-titulo" className="hm-ult__titulo" tabIndex={-1}>
            <span>{T.titulo}</span>{' '}
            <img src="/images/awards-2026-2/sweet-lovers.webp" alt="Sweet Lovers" width="720" height="566" />
          </h2>
          <p className="hm-ult__apoio">{T.apoio}</p>
        </header>

        <div className="hm-ult__palco is-podio" data-parada="">
          {celular ? <PodioGaleria cat={MELHOR_COMBO} code={EDICAO_EM_DESTAQUE} /> : <GaleriaPremiados cats={CARTOON_AWARDS.cats} code={EDICAO_EM_DESTAQUE} />}
          {celular && <div className="scw-acoes">{verPodios}</div>}
        </div>
      </div>

      <div className="hm-ult__palco is-lovers" data-tela="coluna">
        <Pessoas titulo={T.lovers.titulo} texto={T.lovers.texto} pessoas={LOVERS} registro={{ ...T.lovers.entrega, foto: fotoEntregaLovers }}>
          <div className="scw-acoes">
            {!celular && verPodios}
            <Botao desenho="laco" className="d-edicoes" href="/edicoes/2026.2" onClick={ir('/edicoes/2026.2')}>{T.secundaria}</Botao>
          </div>
        </Pessoas>
      </div>

      <Agradecimento />
    </section>
  )
}

export default UltimaEdicao
