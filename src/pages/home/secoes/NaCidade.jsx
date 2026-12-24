import React from 'react'
import { festivalFacts as F, partesDoFato } from '../../../data/festivalFacts'
import { NATAL as T } from '../../../data/conteudo/home'
import { TituloSecao } from '../../../components/TituloSecao'
import { Botao } from '../../../components/Botao'
import { Dado } from '../../../components/blocos/Dado'

/* ============================================================================
   Os números do festival, na faixa embaixo dos selos (Wilker, 24/12: duas linhas,
   sem card colorido, com ícone). Número por extenso, com todos os zeros; ícone e
   animação do bloco Dado. A volta das marcas (66%) saiu: não interessa ao público.
   Dado de festivalFacts (fonte única). CSS: `.hm-gr*` em scw-home.css.
   ========================================================================= */
const MIL = { mil: 1e3, milhões: 1e6 }
const ITENS = T.numeros
  .map((n) => ({ ...n, fato: F[n.chave], partes: partesDoFato(F[n.chave] || null) }))
  .filter((n) => n.partes)
  .map((n) => ({ ...n, antes: n.partes.antes.trim(), inteiro: (n.fato.value * (MIL[n.fato.unit] || 1)).toLocaleString('pt-BR') }))

export function NaCidade({ ir }) {
  return (
    <section className="scw-secao hm-gr" aria-labelledby="hm-natal-titulo">
      <TituloSecao id="hm-natal-titulo" desenho="historico" cor="#FEF0DD" det="#F10767">{T.titulo}</TituloSecao>
      <ul className="hm-gr__lista">
        {ITENS.map((n, i) => <Dado key={n.chave} className={`hm-gr__dado--${n.chave}`} ordem={i} icone={n.icone} tinta="#FEF0DD" viva={n.cor} antes={n.antes} inteiro={n.inteiro} frase={n.mede} texto={n.escala} />)}
      </ul>
      <p className="hm-gr__nota">{T.nota}</p>
      <Botao desenho="estrela" className="d-curiosidades" href="/curiosidades" onClick={ir('/curiosidades')}>{T.botao}</Botao>
    </section>
  )
}

export default NaCidade
