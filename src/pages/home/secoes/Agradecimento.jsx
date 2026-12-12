import React from 'react'
import { TituloSecao } from '../TituloSecao'
import { AGRADECIMENTO, QUEM_FAZ as T } from '../../../data/conteudo/home'
import { LOGO_F2, MARCAS_PARCEIROS as M } from '../../../data/imageLibrary'

/* ============================================================================
   08 Quem faz o festival (site cinza, 12/12). Manual B14 (Regra): Patrocinador,
   Apoio e Realização, nessa ordem, em fundo branco, logos na cor original,
   soltas, na mesma altura. Depois, quem idealizou e quem realiza.
   ========================================================================= */
const C = AGRADECIMENTO.creditos
const Logo = ({ marca }) => (
  <img className="hm-grato__logo" src={marca.src} alt={marca.alt}
    width={marca.largura} height={marca.altura} loading="lazy" decoding="async" />
)

export function Agradecimento() {
  return (
    <section className="hm-grato" aria-labelledby="hm-grato-titulo">
      <TituloSecao id="hm-grato-titulo" desenho="coracao" det={'#F10767'} className="hm-grato__titulo">{T.titulo}</TituloSecao>
      <p className="hm-grato__edicao">{T.edicao}</p>
      <dl className="hm-grato__creditos">
        <div><dt>{C.patrocinador}</dt><dd><Logo marca={M.sicredi} /></dd></div>
        <div><dt>{C.apoio}</dt><dd><Logo marca={M.senac} /><Logo marca={M.espacoReduzido} /></dd></div>
        <div><dt>{C.realizacao}</dt><dd><Logo marca={LOGO_F2} /></dd></div>
      </dl>
      <p className="hm-grato__ideia">{T.idealizacao}</p>
    </section>
  )
}

export default Agradecimento
