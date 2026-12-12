import React from 'react'
import { IconeDuplo } from './IconeSCW'

/* Botão do manual (§06): pílula de 54 px, ícone solto à esquerda, contorno em
   repouso e cheio no mouse, sem gesto. CSS em scw-2026.css (.scw-bt).
   `claro` = creme, para a ação secundária no fundo escuro. */
export function Botao({ icone, claro = false, children, ...resto }) {
  return (
    <a className={claro ? 'scw-bt scw-bt--claro' : 'scw-bt'} {...resto}>
      <IconeDuplo nome={icone} cor="currentColor" cor2="var(--bt-ic2)" tamanho={26} />
      {children}
    </a>
  )
}

export default Botao
