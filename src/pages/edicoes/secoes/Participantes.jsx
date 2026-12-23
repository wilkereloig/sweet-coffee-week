import React from 'react'
import { resolveParticipant } from '../../../data/participantAssets'
import { TEXTOS } from '../../../data/conteudo/edicoes'
import { rotuloMarcas } from '../acervo'
import { instagramDaMarca } from '../../../data/imageLibrary'

/*
 * MARCAS PARTICIPANTES — seção própria, lista tipográfica em colunas, nomes
 * canônicos em ordem alfabética (edicoesData.js). Todas à vista, sem botão de
 * abrir a lista (Wilker, 23/12/2026).
 *
 * Logo só onde o vínculo marca × edição está confirmado no acervo: a Lovers
 * (2026.1), a única edição com pasta por participante (imageLibrary.js). Nas
 * outras, o nome em tipografia — nunca a logo de hoje colada numa edição de
 * anos atrás, que pode ter tido outra marca.
 */
const COM_LOGO = new Set(['2026.1'])

export function Participantes({ participantes, n, code }) {
  const logos = COM_LOGO.has(code)

  return (
    <section className="scw-secao scw-secao--bege edx-marcas" aria-labelledby={`marcas-${code}-t`}>
      <h3 id={`marcas-${code}-t`} className="scw-h2 edx-marcas__titulo">
        {n != null ? `${rotuloMarcas(n)} participantes` : 'Marcas participantes'}
      </h3>
      {participantes.length ? (
        <ul className={`edx-marcas__lista${logos ? ' edx-marcas__lista--logos' : ''}`}>
          {participantes.map((nome) => {
            const p = logos ? resolveParticipant(nome) : null
            return (
              <li key={nome}>
                {p && (p.logo
                  ? <img className="edx-marcas__logo" src={p.logo} alt="" loading="lazy" decoding="async" />
                  : <span className="edx-marcas__logo edx-marcas__iniciais" aria-hidden="true">{p.fallback}</span>)}
                <span className="edx-marcas__nome">{nome}</span>
                {(() => { const ig = instagramDaMarca(nome); return ig && (
                  <a className="scw-ig scw-ig--so" href={ig.href} target="_blank" rel="noopener noreferrer">{ig.arroba}</a>
                ) })()}
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="scw-corpo">{TEXTOS.marcasPendentes}</p>
      )}
    </section>
  )
}
