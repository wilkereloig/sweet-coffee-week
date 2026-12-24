import React from 'react'
import '../../styles/telas/home-a.css'
import { ControleFaixa } from '../ControleFaixa'

/* ============================================================================
   Pessoas em destaque (saiu da Home em 15/12/2026): os Super Sweet Lovers com
   o desenho e o nome. Na Home e no Sweet Awards. Três por linha; no celular,
   um por vez, inteiro, com o controle da galeria.
   `pessoas` = [{ nome, src, srcSet, alt }].
   `registro` = { foto, titulo, texto, alt }: a foto real com a legenda (Wilker 22/12) vira o
   último cartão da galeria; `children` (botões) fica com o título (Home, 24/12).
   ========================================================================= */
export function Pessoas({ titulo, texto, pessoas, nivel = 3, id, registro, children }) {
  const lista = React.useRef(null)
  const Tit = `h${nivel}`
  const cabeca = (
    <>
      {titulo && <Tit id={id} className="scw-pessoas__tit">{titulo}</Tit>}
      {texto && <p>{texto}</p>}
      {children}
    </>
  )
  return (
    <div className="scw-pessoas">
      {registro ? <div className="scw-pessoas__cabeca">{cabeca}</div> : cabeca}
      <ul ref={lista} className="scw-faixa">
        {pessoas.map((p, n) => (
          <li key={p.nome} style={{ '--n': n }}>
            <img src={p.src} srcSet={p.srcSet} sizes="(min-width: 1000px) 320px, 66vw" width="960" height="960"
              loading="lazy" decoding="async" alt={p.alt} />
            <strong>{p.nome}</strong>
          </li>
        ))}
        {registro && <li className="is-registro"><Registro {...registro} /></li>}
      </ul>
      <ControleFaixa alvo={lista} nome="pessoas" />
    </div>
  )
}

function Registro({ foto, titulo, texto, alt }) {
  return (
    <figure className="scw-pessoas__registro">
      <img src={foto.src} srcSet={foto.srcSet} sizes="(min-width: 1000px) 60vw, 92vw"
        width={foto.largura} height={foto.altura} loading="lazy" decoding="async" alt={alt} />
      <figcaption><b>{titulo}</b><span>{texto}</span></figcaption>
    </figure>
  )
}

export default Pessoas
