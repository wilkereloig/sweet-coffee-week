import React from 'react'
import { festivalFacts as F, partesDoFato } from '../../../data/festivalFacts'
import { NATAL as T } from '../../../data/conteudo/home'
import { Numeros } from '../../../components/blocos/Numeros'

/* ============================================================================
   05 O festival em Natal: os números do festival inteiro no bloco B6 do
   sistema (components/blocos/Numeros.jsx), cards com gráfico na faixa chocolate.
   Dado de festivalFacts (fonte única); nunca misturado com os de uma edição.
   ========================================================================= */
const NUMEROS = [
  ...T.numeros
    .map(([chave, mede, icone]) => ({ chave, mede, icone, partes: partesDoFato(F[chave] || null, { longo: true }) }))
    .filter((n) => n.partes)
    .map((n) => ({ chave: n.chave, mede: n.mede, icone: n.icone, antes: n.partes.antes, valor: n.partes.valor, depois: n.partes.depois })),
  { chave: 'voltam', valor: F.returnRate.value, depois: '%', mede: T.voltam, grafico: { tipo: 'anel', pct: F.returnRate.value } },
]

export function NaCidade() {
  return <Numeros id="hm-natal-titulo" titulo={T.titulo} numeros={NUMEROS} nota={T.nota} />
}

export default NaCidade
