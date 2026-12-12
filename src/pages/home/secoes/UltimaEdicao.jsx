import React from 'react'
import { CARTOON_AWARDS } from '../../../data/cartoonAwardsResults'
import { CARTOON_PARTICIPANTES, logoCartoon } from '../../../data/cartoonParticipantes'
import { EDICAO_EM_DESTAQUE } from '../../../data/resultadosEdicao'
import { ULTIMA_EDICAO as T } from '../../../data/conteudo/home'
import { Botao } from '../../../components/Botao'
import { GaleriaPremiados } from './GaleriaPremiados'

/* ============================================================================
   02 A última edição (reestruturação, 12/12): obrigado ao público, vencedores
   do Sweet Awards em galeria por categoria, Super Sweet Lovers e as casas.
   Troca de edição por EDICAO_EM_DESTAQUE (resultadosEdicao.js).
   ========================================================================= */

const metade = Math.ceil(CARTOON_PARTICIPANTES.length / 2)
const FAIXAS = [CARTOON_PARTICIPANTES.slice(0, metade), CARTOON_PARTICIPANTES.slice(metade)]

/* A segunda cópia só fecha o laço da animação: fora da leitura e do teclado. */
function Faixa({ casas }) {
  return (
    <div className="hm-faixa">
      {[false, true].map((copia) => (
        <ul key={String(copia)} className={copia ? 'hm-faixa__trilho is-copia' : 'hm-faixa__trilho'} aria-hidden={copia || undefined}>
          {casas.map((c) => (
            <li key={c.slug}>
              <a href={`https://www.instagram.com/${c.instagram}/`} target="_blank" rel="noopener noreferrer"
                tabIndex={copia ? -1 : undefined} title={c.nome} aria-label={`${c.nome} no Instagram (abre em nova aba)`}>
                <img src={logoCartoon(c.slug)} alt="" width="320" height="320" loading="lazy" decoding="async" />
              </a>
            </li>
          ))}
        </ul>
      ))}
    </div>
  )
}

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
        <p className="hm-ult__nota">{T.nota}</p>

        <div className="hm-ult__lovers">
          <h3 className="hm-ult__sub">{T.lovers.titulo}</h3>
          <p>{T.lovers.texto}</p>
          <ul>
            {T.lovers.pessoas.map(([nome, slug], n) => (
              <li key={slug} style={{ '--n': n }}>
                <img src={`/images/awards-2026-2/lovers/${slug}-480.webp`}
                  srcSet={`/images/awards-2026-2/lovers/${slug}-480.webp 480w, /images/awards-2026-2/lovers/${slug}-960.webp 960w`}
                  sizes="(min-width: 1000px) 320px, 66vw" width="960" height="960" loading="lazy" decoding="async"
                  alt={`Desenho de ${nome} com o troféu de Super Sweet Lover`} />
                <strong>{nome}</strong>
              </li>
            ))}
          </ul>
        </div>

        <div className="hm-ult__casas">
          <h3 className="hm-ult__sub">{T.casas.titulo(CARTOON_PARTICIPANTES.length)}</h3>
          <p>{T.casas.texto}</p>
          {/* No celular as duas faixas viram uma fila só, que desliza (análise produto 12/12). */}
          <div className="hm-ult__faixas">{FAIXAS.map((casas, n) => <Faixa key={n} casas={casas} />)}</div>
        </div>

        <div className="hm-acoes">
          <Botao desenho="medalha" className="d-awards" href="/sweet-awards" onClick={ir('/sweet-awards')}>{T.podios}</Botao>
          <Botao desenho="laco" className="d-edicoes" href="/edicoes/2026.2" onClick={ir('/edicoes/2026.2')}>{T.secundaria}</Botao>
        </div>
      </div>
    </section>
  )
}

export default UltimaEdicao
