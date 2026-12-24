import React from 'react'
import { IconeDuplo } from './IconeSCW'

/* Botão do manual (§06): pílula de 54 px, ícone solto à esquerda, contorno em
   repouso e cheio no mouse, sem gesto. CSS em scw-2026.css (.scw-bt).
   `claro` = creme, para a ação secundária no fundo escuro. `escuro` = o botão
   está sobre fundo escuro: o amarelo vira creme no mouse (chocolate sumiria). */
/* `className` leva a cor do destino (manual §09): d-festival, d-edicoes,
   d-curiosidades, d-awards, d-participar, d-contato; d-mesma = creme. */
export function Botao({ desenho, claro = false, escuro = false, className = '', children, ...resto }) {
  return (
    <a className={`scw-bt${claro ? ' scw-bt--claro' : ''}${escuro ? ' scw-bt--escuro' : ''}${className ? ' ' + className : ''}`} {...resto}>
      {desenho && <IconeDuplo nome={desenho} cor="currentColor" cor2="var(--bt-ic2)" tamanho={26} />}
      <span className="scw-bt__texto">{children}</span>
    </a>
  )
}

export default Botao
