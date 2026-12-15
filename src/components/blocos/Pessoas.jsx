import React from 'react'

/* ============================================================================
   Pessoas em destaque (saiu da Home em 15/12/2026): os Super Sweet Lovers com
   o desenho e o nome. Na Home e no Sweet Awards. Três por linha; no celular,
   faixa que desliza com a próxima aparecendo.
   `pessoas` = [{ nome, src, srcSet, alt }].
   ========================================================================= */
export function Pessoas({ titulo, texto, pessoas, nivel = 3, id }) {
  const Tit = `h${nivel}`
  return (
    <div className="scw-pessoas">
      {titulo && <Tit id={id} className="scw-pessoas__tit">{titulo}</Tit>}
      {texto && <p>{texto}</p>}
      <ul>
        {pessoas.map((p, n) => (
          <li key={p.nome} style={{ '--n': n }}>
            <img src={p.src} srcSet={p.srcSet} sizes="(min-width: 1000px) 320px, 66vw" width="960" height="960"
              loading="lazy" decoding="async" alt={p.alt} />
            <strong>{p.nome}</strong>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Pessoas
