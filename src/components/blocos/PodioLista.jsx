import React from 'react'
import { inicialDe } from './inicial'
import '../../styles/telas/podio-lista.css'

/* ============================================================================
   PÓDIO EM LISTA (24/12/2026, celular): todas as categorias à vista, uma embaixo
   da outra, sem aba nem carrossel. Em cada uma, a foto do item que venceu e os
   três lugares em barras do mesmo tamanho, nas cores do ranking. No computador, Podio.

   cats · trilhas · fotoDe(cat, marca) · logoDe(marca): os mesmos do Podio. Com duas
   trilhas (Júri Técnico e Sweet Lovers), um bloco para cada uma, na ordem de `trilhas`.
   `nivel` = o do título das categorias (ou das trilhas, e o das categorias logo abaixo).
   ========================================================================= */
function Categoria({ cat, fotoDe, logoDe, Titulo }) {
  const itens = cat.pod.flatMap((p) => (p.nomes || []).map((marca) => ({ pos: p.pos, marca })))
  const dona = itens.find((x) => fotoDe?.(cat, x.marca)) || itens[0]
  const foto = fotoDe?.(cat, dona.marca)
  const logo = logoDe?.(dona.marca)
  return (
    <li className="scw-podios__cat">
      <Titulo className="scw-podios__nome">{cat.nome}</Titulo>
      <div className={`scw-podios__corpo${itens.length > 4 ? ' is-muitos' : itens.length > 3 ? ' is-4' : ''}`}>
        <div className="scw-podios__foto">
          {foto ? <img src={foto.src} srcSet={foto.srcSet} sizes="(min-width: 600px) 36vw, 64vw" alt={foto.alt} loading="lazy" decoding="async" />
            : logo ? <img className="is-logo" src={logo} alt="" loading="lazy" decoding="async" />
              : <span className="scw-inicial" aria-hidden="true">{inicialDe(dona.marca)}</span>}
        </div>
        <ol>
          {itens.map(({ pos, marca }) => (
            <li key={marca} className={`is-lugar-${pos}`}><b>{pos}º<span className="scw-sr"> lugar: </span></b><span>{marca}</span></li>
          ))}
        </ol>
      </div>
    </li>
  )
}

export function PodioLista({ cats, trilhas = {}, fotoDe, logoDe, nivel = 4 }) {
  const Trilha = `h${nivel}`
  const duas = Object.keys(trilhas).filter((t) => cats.some((c) => c.trilha === t))
  const grupos = duas.length > 1 ? duas.map((t) => [trilhas[t], cats.filter((c) => c.trilha === t)]) : [[null, cats]]
  return grupos.map(([nome, lista]) => (
    <React.Fragment key={nome || 'todas'}>
      {nome && <Trilha className="scw-podios__trilha">{nome}</Trilha>}
      <ul className="scw-podios">
        {lista.map((c, n) => <Categoria key={`${c.nome}-${n}`} cat={c} fotoDe={fotoDe} logoDe={logoDe} Titulo={`h${nivel + (nome ? 1 : 0)}`} />)}
      </ul>
    </React.Fragment>
  ))
}

export default PodioLista
