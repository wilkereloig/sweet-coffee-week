import React from 'react'
import { CARTOON_AWARDS } from '../../../data/cartoonAwardsResults'
import { CARTOON_PARTICIPANTES, logoCartoon } from '../../../data/cartoonParticipantes'
import { EDICAO_EM_DESTAQUE } from '../../../data/resultadosEdicao'
import { fotoPremiado } from '../../../data/imageLibrary'
import { ULTIMA_EDICAO as T } from '../../../data/conteudo/home'
import { Botao } from '../../../components/Botao'

/* ============================================================================
   02 A última edição (reestruturação, 12/12): o agradecimento ao público e o
   pódio completo do Sweet Awards, cada colocação com a foto do que ganhou.
   Seção fixa: troca de edição por EDICAO_EM_DESTAQUE (resultadosEdicao.js).
   Os pódios vêm de cartoonAwardsResults.js.
   ========================================================================= */

export function UltimaEdicao({ ir }) {
  if (CARTOON_AWARDS.code !== EDICAO_EM_DESTAQUE) return null
  const { cats } = CARTOON_AWARDS

  return (
    <section id="ultima-edicao" className="hm-ult" aria-labelledby="hm-ult-titulo">
      <header className="hm-ult__topo">
        <h2 id="hm-ult-titulo" className="hm-ult__titulo" tabIndex={-1}>{T.titulo}</h2>
        <p className="hm-ult__apoio">{T.apoio}</p>
      </header>

      <div className="hm-ult__cats">
        {cats.map((c) => (
          <article key={c.nome} className="hm-ult__cat">
            <h3 className="hm-ult__nome">{c.nome}</h3>
            <ol className="hm-ult__podio">
              {c.pod.flatMap((p) => p.nomes.map((marca) => {
                const foto = fotoPremiado(EDICAO_EM_DESTAQUE, c.nome, marca)
                const casa = CARTOON_PARTICIPANTES.find((x) => x.nome === marca)
                return (
                  <li key={marca} className={p.pos === 1 ? 'hm-ult__item is-primeiro' : 'hm-ult__item'}>
                    {foto && (
                      <div className="hm-ult__foto">
                        <img src={foto.src} srcSet={foto.srcSet} sizes="(min-width: 1000px) 18vw, 45vw"
                          width="960" height="1200" alt={foto.alt} loading="lazy" decoding="async" />
                        {casa && (
                          <img className="hm-ult__logo" src={logoCartoon(casa.slug)} alt="" width="320" height="320" loading="lazy" decoding="async" />
                        )}
                      </div>
                    )}
                    <p><span className="hm-ult__lugar">{p.pos}<span className="scw-sr">º lugar</span></span> {marca}</p>
                  </li>
                )
              }))}
            </ol>
          </article>
        ))}
      </div>

      <p className="hm-ult__lovers"><strong>{T.lovers.titulo}</strong> {T.lovers.texto}</p>
      <p className="hm-ult__nota">{T.nota}</p>

      <div className="hm-acoes">
        <Botao desenho="laco" claro href="/edicoes/2026.2" onClick={ir('/edicoes/2026.2')}>{T.secundaria}</Botao>
      </div>

      <div className="hm-ult__casas">
        <h3 className="hm-ult__casas-titulo">{T.casas.titulo(CARTOON_PARTICIPANTES.length)}</h3>
        <p className="hm-ult__casas-texto">{T.casas.texto}</p>
        <ul className="hm-ult__fila">
          {CARTOON_PARTICIPANTES.map((c) => (
            <li key={c.slug}>
              <a href={`https://www.instagram.com/${c.instagram}/`} target="_blank" rel="noopener noreferrer"
                title={c.nome} aria-label={`${c.nome} no Instagram (abre em nova aba)`}>
                <img src={logoCartoon(c.slug)} alt="" width="320" height="320" loading="lazy" decoding="async" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default UltimaEdicao
