/*
 * EDIÇÕES (`/edicoes`, laranja) — uma linha do tempo que se percorre, e não
 * uma página de seções (Wilker, 22/12/2026).
 *
 *   /edicoes          → a linha inteira (secoes/LinhaDoTempo.jsx)
 *   /edicoes/<código> → a história de uma edição (secoes/Detalhe.jsx)
 *
 * As duas moram na mesma rota do App ('edicoes') e dividem a régua dos anos
 * (secoes/Regua.jsx): ao voltar do detalhe, a linha reabre na edição de onde
 * o visitante saiu.
 *
 * Dados: ./acervo.js (funções puras, derivadas das fontes); texto em
 * src/data/conteudo/edicoes.js (PAGINA). scw-edicoes.css: galeria do detalhe;
 * scw-edicoes-linha.css: a linha, a régua e os capítulos.
 */
import React from 'react'
import '../../styles/scw-edicoes.css'
import '../../styles/scw-edicoes-linha.css'
import { codigoDaRota } from './acervo'
import { LinhaDoTempo } from './secoes/LinhaDoTempo'
import { Detalhe } from './secoes/Detalhe'

/* A última edição aberta nesta visita. Fora do React de propósito: a página
   é remontada se o visitante passar por outra rota. */
let ultimaVista = null

export function EdicoesPage({ path = '/edicoes', navigate }) {
  const code = codigoDaRota(path)
  const ir = (rota) => (e) => { e.preventDefault(); navigate?.(rota) }

  if (code) { ultimaVista = code; return <Detalhe key={code} code={code} navigate={navigate} /> }

  return (
    <div className="scw-pg scw-pg--edicoes">
      <LinhaDoTempo abrir={(c) => ir(`/edicoes/${c}`)} ir={ir} voltarPara={ultimaVista} />
    </div>
  )
}

export default EdicoesPage
