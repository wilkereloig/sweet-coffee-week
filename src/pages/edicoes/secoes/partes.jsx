import React from 'react'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { GradeCreditos } from '../../../components/blocos/Creditos'
import { PAGINA } from '../../../data/conteudo/edicoes'
import { numero } from '../../../data/conteudo/sweetAwards'

/* Peças de uma edição que o computador (Edicao, AEdicao) e o celular (EdicaoLida) usam. */

/* Edições fotografadas em pé: palco 4:5. As outras são deitadas (3:2): palco 5:4. */
export const FOTOS_EM_PE = new Set(['2021.1', '2022', '2026.2'])

/* Números só da edição que os tem publicados (edicaoCartoon, festivalFacts). */
const NUMEROS_RECENTE = ['avaliacoes', 'avaliadores', 'notaMedia'].map(numero)
const escrito = (n) => n.valor.toLocaleString('pt-BR', { minimumFractionDigits: n.decimais || 0, maximumFractionDigits: n.decimais || 0 })

export const Historias = ({ itens }) => (
  <dl>{itens.map((c) => <div key={c.t} style={{ '--peso': Math.max(8, Math.sqrt(c.x.length)).toFixed(1) }}><dt>{c.t}</dt><dd>{c.x}</dd></div>)}</dl>
)
export const Numeros = () => (
  <ul className="ed-numeros">
    {NUMEROS_RECENTE.map((n) => <li key={n.chave}><b>{n.antes}{escrito(n)}{n.depois}</b><span>{n.mede}</span></li>)}
  </ul>
)

export function Apoio({ P, porte }) {
  const total = P.grupos.reduce((n, g) => n + g.marcas.length, 0)
  return (
    <div className={`ed-apoiou${P.foto ? ' tem-foto' : ''}${total === 1 ? ' is-uma' : ''}`}>
      <h3 className="scw-h2">{PAGINA.detalhe.apoiou}</h3>
      {P.foto && <figure className="ed-foto"><FotoAcervo foto={P.foto} papel="cartao" /></figure>}
      <GradeCreditos creditos={P.grupos} className="ed-apoio" porte={porte} />
      {P.texto && (
        <p className="ed-apoio__texto">
          {P.texto}
          {P.instagram && <a className="scw-ig" href={`https://www.instagram.com/${P.instagram}/`} target="_blank" rel="noopener noreferrer">@{P.instagram}</a>}
        </p>
      )}
    </div>
  )
}
