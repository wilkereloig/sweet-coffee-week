import React from 'react'
import IconeSite from '../../../components/IconeSite'
import { useArrastarFechar } from '../../../hooks/useArrastarFechar'
import { PAGINA } from '../../../data/conteudo/edicoes'
import { EDICOES } from '../acervo'
import { Objeto } from './Objeto'
import { BarraDosAnos } from './BarraDosAnos'

/*
 * TROCA DE EDIÇÃO NO CELULAR (Wilker, 25/12/2026: "muito ruim de navegar"), no lugar
 * da linha dos anos: o botão do meio diz em que edição se está, com o objeto desenhado dela, e
 * abre a folha com as 17; de cada lado, a seta com o nome da edição para onde ela leva, no mesmo assunto.
 * Em cima, a barra da linha do tempo, de 2016 até hoje, que anda enquanto se lê a edição (BarraDosAnos).
 */
const SAIDA = 260
/* Nome comprido em duas linhas parecidas ("Sabores / da Infância"): assim o botão fica
   do tamanho do texto. A partir do tablet cabe numa linha só (o <br> some no CSS). */
const Nome = ({ tema }) => {
  if (tema.length < 13) return tema
  const maior = (corte) => Math.max(corte, tema.length - corte - 1)
  const n = [...tema.matchAll(/ /g)].map((m) => m.index).reduce((a, b) => (maior(b) < maior(a) ? b : a))
  return <>{tema.slice(0, n)} <br />{tema.slice(n + 1)}</>
}
const T = PAGINA.troca

function Folha({ atual, ir, fechar, todas, rota }) {
  const caixa = React.useRef(null)
  const [saindo, setSaindo] = React.useState(false)
  const sair = React.useCallback(() => setSaindo(true), [])
  /* Fechar a folha devolve o foco ao botão que a abriu; quem escolheu uma edição vai para o título dela. */
  const escolhida = React.useRef(null)
  React.useEffect(() => () => { const c = escolhida.current; if (c) requestAnimationFrame(() => document.getElementById(`ed-${c}-t`)?.focus({ preventScroll: true })) }, [])
  const puxador = useArrastarFechar(sair)
  React.useEffect(() => {
    caixa.current.showModal()
    const antes = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = antes }
  }, [])
  React.useEffect(() => {
    if (!saindo) return undefined
    const t = setTimeout(fechar, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : SAIDA)
    return () => clearTimeout(t)
  }, [saindo, fechar])
  return (
    <dialog ref={caixa} className={`ed-folha${saindo ? ' is-saindo' : ''}`} aria-labelledby="ed-folha-t" onCancel={(e) => { e.preventDefault(); sair() }} onClick={(e) => { if (e.target === e.currentTarget) sair() }}>
      <div>
        <span className="scw-folha__puxador" aria-hidden="true" ref={puxador} />
        <header>
          <h2 id="ed-folha-t">{T.folha}</h2>
          <button type="button" onClick={sair} aria-label={T.fechar}><IconeSite nome="fechar" tamanho={22} /></button>
        </header>
        <ol>
          {todas.slice().reverse().map((e) => (
            <li key={e.code}>
              <a href={`${rota}/${e.code}`} aria-current={atual === e.code ? 'step' : undefined} aria-label={`${e.tema}, ${e.ano}`} onClick={(ev) => { sair(); if (atual === e.code) return ev.preventDefault(); escolhida.current = e.code; ir(e.code)(ev) }}>
                <Objeto code={e.code} /><span>{e.ano}</span><b>{e.tema}</b>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </dialog>
  )
}

export const Troca = React.forwardRef(function Troca({ atual, ir, anos, edicoes: todas = EDICOES, rota = '/edicoes', rotulo = T.navegar }, ref) {
  const [aberta, setAberta] = React.useState(false)
  const fechar = React.useCallback(() => setAberta(false), [])
  /* Na abertura a barra está fora da tela: guarda a última edição para não sumir vazia. */
  const ultima = React.useRef(todas.length - 1)
  const achada = todas.findIndex((e) => e.code === atual)
  if (achada >= 0) ultima.current = achada
  const i = ultima.current
  const e = todas[i]
  const seta = (outra, nome, rotulo) => (outra
    ? <a className={`ed-troca__seta is-${nome}`} href={`${rota}/${outra.code}`} aria-label={rotulo(outra.tema, outra.ano)} onClick={ir(outra.code, true)}><IconeSite nome={nome} tamanho={20} /><span><Nome tema={outra.tema} /></span></a>
    : <span aria-hidden="true" />)
  return (
    <nav ref={ref} className="ed-regua ed-troca" data-atual={achada >= 0 ? `${e.tema}, ${e.ano}` : undefined} aria-label={rotulo}>
      <div className="ed-troca__linha" aria-hidden="true"><span>{todas[0].ano}</span><BarraDosAnos anos={anos} edicoes={todas} /><span>{todas.at(-1).ano}</span></div>
      {seta(todas[i - 1], 'seta-esquerda', T.anterior)}
      <button type="button" className="ed-troca__nome" aria-haspopup="dialog" aria-expanded={aberta} onClick={() => setAberta(true)}>
        <Objeto code={e.code} /><b><Nome tema={e.tema} /></b>
        <span className="scw-sr">, {T.onde(e.ano, i + 1, todas.length)}. {T.folha}</span>
      </button>
      {seta(todas[i + 1], 'seta-direita', T.proxima)}
      {aberta && <Folha atual={atual} ir={ir} fechar={fechar} todas={todas} rota={rota} />}
    </nav>
  )
})

export default Troca
