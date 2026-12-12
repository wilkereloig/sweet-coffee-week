import React from 'react'
import { IconeDuplo } from './IconeSCW'

/* Botão do manual (§06): pílula de 54 px, ícone solto à esquerda, contorno em
   repouso e cheio no mouse, sem gesto. CSS em scw-2026.css (.scw-bt).
   `claro` = creme, para a ação secundária no fundo escuro. `escuro` = o botão
   está sobre fundo escuro: o amarelo vira creme no mouse (chocolate sumiria). */
export function Botao({ desenho, claro = false, escuro = false, children, ...resto }) {
  return (
    <a className={`scw-bt${claro ? ' scw-bt--claro' : ''}${escuro ? ' scw-bt--escuro' : ''}`} {...resto}>
      <IconeDuplo nome={desenho} cor="currentColor" cor2="var(--bt-ic2)" tamanho={26} />
      {children}
    </a>
  )
}

export default Botao
