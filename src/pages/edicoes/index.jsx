/*
 * EDIÇÕES (`/edicoes`, laranja) — montada com os blocos do sistema em
 * 15/12/2026 (docs/manual-marca/SISTEMA.md; src/components/blocos/).
 * Página dinâmica e interativa com todas as edições, a história e tudo de
 * cada uma (Wilker, 15/12/2026).
 *
 *   /edicoes          → Herói (B2) · Números (B6, na cor da página) ·
 *                       Linha do tempo das 17 edições · Chamada final (B15)
 *   /edicoes/<código> → detalhe de uma edição (secoes/Detalhe.jsx)
 *
 * As duas moram na mesma rota do App ('edicoes'): ao voltar do detalhe, a
 * página rola até o capítulo da edição de onde o visitante saiu.
 *
 * Dados: ./acervo.js (funções puras, derivadas das fontes); números de
 * festivalFacts.js; texto em src/data/conteudo/edicoes.js (PAGINA).
 * scw-edicoes.css segue para a galeria do detalhe (.edx-gal, .edx-ampliada).
 */
import React from 'react'
import '../../styles/scw-edicoes.css'
import { Botao } from '../../components/Botao'
import { HeroiForma } from '../../components/blocos/HeroiForma'
import { Numeros } from '../../components/blocos/Numeros'
import { Chamada } from '../../components/blocos/Chamada'
import festivalFacts from '../../data/festivalFacts'
import { PAGINA } from '../../data/conteudo/edicoes'
import { EDICOES, codigoDaRota, fotosAbertura } from './acervo'
import { LinhaDoTempo } from './secoes/LinhaDoTempo'
import { Detalhe } from './secoes/Detalhe'

const H = PAGINA.heroi
const N = PAGINA.numeros
const ULTIMA = EDICOES[EDICOES.length - 1]
/* A lista começa pela edição mais recente. */
const RECENTES = EDICOES.slice().reverse()
const NUMEROS = [
  { chave: 'edicoes', valor: festivalFacts.editions.value, mede: N.edicoes, grafico: { tipo: 'pontos', total: festivalFacts.editions.value } },
  { chave: 'participacoes', valor: festivalFacts.participations.value, mede: N.participacoes, icone: 'manga-confeitar' },
  { chave: 'voltam', valor: festivalFacts.returnRate.value, depois: '%', mede: N.voltam, grafico: { tipo: 'anel', pct: festivalFacts.returnRate.value } },
]

/* A última edição aberta nesta visita. Fora do React de propósito: a página
   é remontada se o visitante passar por outra rota. */
let ultimaVista = null

/* Duas voltas de quadro: a primeira é a do roteador (scrollTo(0) depois da
   troca de caminho); só na segunda a linha do tempo pode rolar. */
const depoisDoRoteador = (fn) => requestAnimationFrame(() => requestAnimationFrame(fn))
const reduz = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function EdicoesPage({ path = '/edicoes', navigate }) {
  const code = codigoDaRota(path)
  const ir = (rota) => (e) => { e.preventDefault(); navigate?.(rota) }
  const abrir = (c) => ir(`/edicoes/${c}`)

  React.useEffect(() => {
    if (code) { ultimaVista = code; return undefined }
    if (!ultimaVista) return undefined
    const alvo = ultimaVista
    ultimaVista = null
    let vivo = true
    depoisDoRoteador(() => {
      const cap = vivo && document.getElementById(`ed-${alvo}`)
      if (!cap) return
      cap.scrollIntoView({ block: 'center' })
      cap.querySelector('h3')?.focus({ preventScroll: true })
    })
    return () => { vivo = false }
  }, [code])

  if (code) return <Detalhe key={code} code={code} navigate={navigate} />

  const comecar = (e) => {
    e.preventDefault()
    document.getElementById('linha')?.scrollIntoView({ behavior: reduz() ? 'auto' : 'smooth' })
  }

  return (
    <div className="scw-pg scw-pg--edicoes">
      <HeroiForma
        id="ed-titulo"
        fotos={fotosAbertura()}
        titulo={<>{H.titulo[0]}<em className="scw-abre__enfase">{H.titulo[1]}</em>{H.titulo[2]}</>}
        lead={H.lead}
        acoes={<>
          <Botao desenho="edicao" className="d-edicoes" href="#linha" onClick={comecar}>{H.comecar}</Botao>
          <Botao desenho="seta-direita" claro href={`/edicoes/${ULTIMA.code}`} onClick={abrir(ULTIMA.code)}>{H.ultima(ULTIMA.tema)}</Botao>
        </>}
      />

      <Numeros id="ed-numeros-titulo" titulo={N.titulo} desenho="edicao" numeros={NUMEROS} nota={N.nota} pagina />

      <LinhaDoTempo edicoes={RECENTES} abrir={abrir} />

      <Chamada
        id="ed-chamada-titulo"
        titulo={PAGINA.chamada.titulo}
        desenho="loja"
        tinta="#3D1308"
        det="#FEF0DD"
        acao={<Botao desenho="loja" claro href="/participar" onClick={ir('/participar')}>{PAGINA.chamada.acao}</Botao>}
      />
    </div>
  )
}

export default EdicoesPage
