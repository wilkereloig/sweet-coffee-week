import React from 'react'
import '../../styles/telas/home-a.css'

/* ============================================================================
   Pessoas em destaque (saiu da Home em 15/12/2026): os Super Sweet Lovers com
   o desenho e o nome, na Home. Os três sempre juntos e iguais, também no celular
   (Wilker, 24/12: nada de galeria para três pessoas).
   `pessoas` = [{ nome, src, srcSet, alt }].
   `registro` = { foto, titulo, texto, alt }: a foto real com a legenda (Wilker 22/12) vem
   depois deles; `children` (botões) fica com o título (Home, 24/12).
   ========================================================================= */
export function Pessoas({ titulo, texto, pessoas, nivel = 3, id, registro, children }) {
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
      <ul className="scw-pessoas__lista">
        {pessoas.map((p, n) => (
          <li key={p.nome} style={{ '--n': n }}>
            <img src={p.src} srcSet={p.srcSet} sizes="(min-width: 1000px) 320px, 33vw" width="960" height="960"
              loading="lazy" decoding="async" alt={p.alt} />
            <strong>{p.nome}</strong>
          </li>
        ))}
        {registro && <li className="is-registro"><Registro {...registro} /></li>}
      </ul>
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
