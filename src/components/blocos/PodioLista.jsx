import React from 'react'
import { CardGaleria } from './CardGaleria'
import '../../styles/telas/podio-lista.css'

/* ============================================================================
   PÓDIO EM LISTA (24/12/2026, celular): todas as categorias uma embaixo da outra,
   sem aba. Cada uma é um CardGaleria: a foto, o lugar, o nome e a logo passam
   sozinhos do 1º ao 3º (Wilker, 24/12). No computador, Podio.

   cats · trilhas · fotoDe(cat, marca) · logoDe(marca): os mesmos do Podio. Com duas
   trilhas (Júri Técnico e Sweet Lovers), um bloco para cada uma, na ordem de `trilhas`.
   `nivel` = o do título das categorias (ou das trilhas, e o das categorias logo abaixo).
   `deitada` = fotos 5:4 (todas as edições antes da Cartoon).
   ========================================================================= */
export function PodioLista({ cats, trilhas = {}, fotoDe, logoDe, nivel = 4, deitada = false }) {
  const Trilha = `h${nivel}`
  const duas = Object.keys(trilhas).filter((t) => cats.some((c) => c.trilha === t))
  const grupos = duas.length > 1 ? duas.map((t) => [trilhas[t], cats.filter((c) => c.trilha === t)]) : [[null, cats]]
  return grupos.map(([nome, lista]) => {
    const Titulo = `h${nivel + (nome ? 1 : 0)}`
    return (
      <React.Fragment key={nome || 'todas'}>
        {nome && <Trilha className="scw-podios__trilha">{nome}</Trilha>}
        <ul className="scw-podios">
          {lista.map((cat, n) => (
            <li key={`${cat.nome}-${n}`} className="scw-podios__cat">
              <Titulo className="scw-podios__nome">{cat.nome}</Titulo>
              <CardGaleria deitada={deitada} nome={`Pódio de ${cat.nome}`}
                itens={cat.pod.flatMap((p) => (p.nomes || []).map((marca) => ({ ...fotoDe?.(cat, marca), lugar: p.pos, nome: marca, logo: logoDe?.(marca) })))} />
            </li>
          ))}
        </ul>
      </React.Fragment>
    )
  })
}

export default PodioLista
