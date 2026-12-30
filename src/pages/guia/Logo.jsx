/* A logo do Guia da Doçura (Wilker, 30/12/2026): a rosquinha que é bússola. O granulado marca os pontos cardeais e a
   agulha atravessa o furo; no letreiro ela é o "o" de Doçura. Contornos em logo.gerado.js (scripts/logos/guia.mjs), os
   mesmos do desenho ilustrado. `pequeno` = menos de 40 px: menos granulado, agulha mais grossa. `escuro` = fundo escuro:
   a ponta norte clareia. A agulha gira por CSS (gd-logo__agulha, em scw-guia.css). */
import React from 'react'
import { LOGO_GUIA as L } from './logo.gerado.js'

const CREME = '#FEF0DD', CHOCO = '#3D1308', AMARELO = '#FDBB1A', MAGENTA = '#F10767'

function Rosquinha({ pequeno, escuro }) {
  const n = escuro ? CREME : CHOCO
  const s = escuro ? CHOCO : CREME
  return (
    <>
      <path fill={AMARELO} d={L.massa} /><path fill={MAGENTA} d={L.cobertura} />
      <g fill={CREME} dangerouslySetInnerHTML={{ __html: (pequeno ? L.marcasPequeno : L.marcas).join('') }} />
      <g transform={`rotate(${L.giro})`}><g className="gd-logo__agulha">
        <g fill={n} stroke={n} strokeWidth="5" strokeLinejoin="round"><path d={pequeno ? L.nortePequeno : L.norte} /><path transform="rotate(180)" fill={s} d={pequeno ? L.sulPequeno : L.sul} /></g>
        <circle r={pequeno ? 11 : 9.6} fill={AMARELO} />
      </g></g>
    </>
  )
}

/** Só o símbolo. Sem `nome`, é enfeite: quem lê a tela já ouviu o texto ao lado. */
export function SimboloGuia({ tamanho = 32, pequeno = tamanho < 40, escuro = false, nome, className = '' }) {
  return <svg className={`gd-logo ${className}`.trim()} width={tamanho} height={tamanho} viewBox="-122 -122 244 244" {...(nome ? { role: 'img', 'aria-label': nome } : { 'aria-hidden': true })}><Rosquinha pequeno={pequeno} escuro={escuro} /></svg>
}

/** O letreiro com a rosquinha no lugar do "o". `linhas` = 1 (barra) ou 2 (assinatura, sempre à esquerda). A letra segue `color`. */
export function LogoGuia({ linhas = 1, escuro = false, pequeno = linhas === 1, className = '' }) {
  const { caixa, letras, o: [x, y, k] } = linhas === 1 ? L.linha : L.duas
  return (
    <svg className={`gd-logo gd-logo--letreiro ${className}`.trim()} viewBox={caixa.join(' ')} role="img" aria-label="Guia da Doçura">
      <g fill="currentColor" dangerouslySetInnerHTML={{ __html: letras }} />
      <g transform={`translate(${x} ${y}) scale(${k})`}><Rosquinha pequeno={pequeno} escuro={escuro} /></g>
    </svg>
  )
}
