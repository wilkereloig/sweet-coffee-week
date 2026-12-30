/* A nota do Guia em rosquinhas: o desenho é o mesmo da logo (logo.gerado.js), escrito uma vez por página e repetido com `<use>`. */
import React from 'react'
import { AVAL as T } from '../../data/conteudo/guiaApp'
import { emTexto } from './notas'
import { LOGO_GUIA as L } from './logo.gerado.js'

/** O desenho das rosquinhas, uma vez por página; cada nota usa `<use>`. */
export const DesenhoDasRosquinhas = () => (
  <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
    <symbol id="gd-rosq" viewBox="-102 -102 204 204"><path fill="#FDBB1A" d={L.massa} /><path fill="#F10767" d={L.cobertura} /><g fill="#FEF0DD" dangerouslySetInnerHTML={{ __html: L.marcasPequeno.join('') }} /></symbol>
    <symbol id="gd-rosq-v" viewBox="-102 -102 204 204"><path fill="currentColor" d={L.massa} /></symbol>
  </svg>
)
export const Uma = ({ cheia, tamanho }) => <svg width={tamanho} height={tamanho} aria-hidden="true"><use href={cheia ? '#gd-rosq' : '#gd-rosq-v'} /></svg>

/** Cinco rosquinhas, cheias até a nota (4,7 = quatro inteiras e um pedaço). */
export function Rosquinhas({ nota, tamanho = 20 }) {
  const cinco = (cheia) => [0, 1, 2, 3, 4].map((i) => <Uma key={i} cheia={cheia} tamanho={tamanho} />)
  return <span className="gd-rosqs" aria-hidden="true" style={{ '--nota': `${nota * 20}%` }}><span>{cinco(false)}</span><span>{cinco(true)}</span></span>
}
/** A nota em linha: uma rosquinha, o número e quantas pessoas. */
export const Nota = ({ nota, n, tamanho = 20 }) => (
  <span className="gd-nota" role="img" aria-label={T.nota(emTexto(nota), n)}><Uma cheia tamanho={tamanho} /><b>{emTexto(nota)}</b><small>({n})</small></span>
)
