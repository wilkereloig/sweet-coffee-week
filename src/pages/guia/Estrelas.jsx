/* A nota do Guia em estrelas (Wilker, 30/12/2026: "avaliação como estrela mesmo"). O desenho é o do ícone `estrela` do site, escrito uma vez por página e repetido com `<use>`.
   A vazia é só contorno: cheia e vazia se separam pela forma, não só pela cor. */
import React from 'react'
import { AVAL as T } from '../../data/conteudo/guiaApp'
import { emTexto } from './notas'

const D = 'M24 6.6L30.25 16.99L42.07 19.73L34.12 28.89L35.17 40.97L24 36.24L12.83 40.97L13.88 28.89L5.93 19.73L17.75 16.99Z'

/** O desenho das estrelas, uma vez por página; cada nota usa `<use>`. */
export const DesenhoDasEstrelas = () => (
  <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
    <symbol id="gd-estrela" viewBox="2 2.4 44 44"><path d={D} fill="var(--estrela)" stroke="var(--estrela)" strokeWidth="5" strokeLinejoin="round" /></symbol>
    <symbol id="gd-estrela-v" viewBox="2 2.4 44 44"><path d={D} fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinejoin="round" /></symbol>
  </svg>
)
export const Estrela = ({ cheia, tamanho }) => <svg width={tamanho} height={tamanho} aria-hidden="true"><use href={cheia ? '#gd-estrela' : '#gd-estrela-v'} /></svg>

/** Cinco estrelas, cheias até a nota (4,7 = quatro inteiras e um pedaço). */
export function Estrelas({ nota, tamanho = 20 }) {
  const cinco = (cheia) => [0, 1, 2, 3, 4].map((i) => <Estrela key={i} cheia={cheia} tamanho={tamanho} />)
  return <span className="gd-estrelas" aria-hidden="true" style={{ '--nota': `${nota * 20}%` }}><span>{cinco(false)}</span><span>{cinco(true)}</span></span>
}
/** A nota em linha: uma estrela, o número e quantas pessoas. */
export const Nota = ({ nota, n, tamanho = 20 }) => (
  <span className="gd-nota" role="img" aria-label={T.nota(emTexto(nota), n)}><Estrela cheia tamanho={tamanho} /><b>{emTexto(nota)}</b><small>({n})</small></span>
)
