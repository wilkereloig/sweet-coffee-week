import React from 'react'
import { AGRADECIMENTO as T } from '../../../data/conteudo/home'
import { festivalFacts as F } from '../../../data/festivalFacts'
import { LOGO_F2, MARCAS_PARCEIROS as M } from '../../../data/imageLibrary'

/* 07 Agradecimento a quem fez a edição (reestruturação §7). Marcas sobre
   branco, na versão original: nenhuma é recolorida. */
const Logo = ({ marca, grande }) => (
  <img className={grande ? 'hm-grato__logo hm-grato__logo--grande' : 'hm-grato__logo'} src={marca.src} alt={marca.alt}
    width={marca.largura} height={marca.altura} loading="lazy" decoding="async" />
)

export function Agradecimento() {
  return (
    <section className="hm-grato" aria-labelledby="hm-grato-titulo">
      <h2 id="hm-grato-titulo" className="hm-grato__titulo">{T.titulo}</h2>
      <p className="hm-grato__texto">{T.casas(F.lastEdition.marcas)}</p>
      <dl className="hm-grato__creditos">
        <div><dt>{T.creditos.patrocinador}</dt><dd><Logo marca={M.sicredi} grande /></dd></div>
        <div><dt>{T.creditos.apoio}</dt><dd><Logo marca={M.senac} /><Logo marca={M.espacoReduzido} /></dd></div>
        <div><dt>{T.creditos.realizacao}</dt><dd><Logo marca={LOGO_F2} /></dd></div>
      </dl>
    </section>
  )
}

export default Agradecimento
