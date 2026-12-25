import React, { useEffect, useId, useRef, useState } from 'react'
import { inicialDe } from './inicial'
import IconeSCW from '../IconeSCW'
import { Quadro, sobraUm } from './Quadro'

/* ============================================================================
   B9 · Pódio por categoria (manual §15, Regra; saiu da Home em 15/12/2026).
   Uma categoria por vez, em palco de altura fixa (nada pula na troca). A barra
   da aba marca o tempo e, ao terminar, passa para a próxima; qualquer toque do
   leitor para a troca automática. Sem movimento reduzido, não há troca.

   Cards do mesmo tamanho; o lugar aparece no número e na cor da base: 1º ouro,
   2º prata, 3º cobre (`--scw-lugar-*`). Entram do último para o primeiro (Wilker 22/12).

   cats       = [{ nome, trilha?, pod: [{ pos, nomes }] }] (awardsData / cartoonAwardsResults)
   categorias = { 'Melhor Doce': ['Doce', 'cupcake'], … } rótulo curto + ícone
   trilhas    = { juri_tecnico: 'Júri', sweet_lovers: 'Público' } (só onde a edição teve as duas;
                a página pode mostrar `.scw-podio__trilhas` e só as abas da trilha da vez)
   fotoDe(cat, marca) → { src, srcSet?, alt } | null · logoDe(marca) → url | null
   `chave` troca o conteúdo inteiro (ex.: outra edição) e volta para a 1ª aba.
   Uma categoria só: sem abas, sem pausa e sem arrasto (Home no celular, 24/12).
   nota = uma frase na linha dos dois júris (menção honrosa). acao = botão da linha do nome da categoria, antes da pausa.
   quadro / emPe = de ponta a ponta, sem vão (Quadro.jsx, Edições no computador). Com três casas de
   foto deitada, o nome da categoria, o ícone dela e o botão ocupam o quarto espaço.
   pedida / aoEscolher = { nome, trilha } da categoria que a pessoa escolheu, para vários
   pódios seguirem a mesma (Edições). Quem não a teve mostra a 1ª.
   ========================================================================= */
export function Podio({ cats, categorias, trilhas = {}, fotoDe, logoDe, chave = '', pedida = null, aoEscolher, acao = null, nota = null, quadro = false, emPe = false, rotulo = 'Categorias do Sweet Awards', pausar = 'Pausar a troca de categorias', passar = 'Passar as categorias sozinho' }) {
  const daPedida = () => {
    if (!pedida) return 0
    const n = cats.findIndex((c) => c.nome === pedida.nome && c.trilha === pedida.trilha)
    return Math.max(0, n >= 0 ? n : cats.findIndex((c) => c.nome === pedida.nome))
  }
  const [i, setI] = useState(daPedida)
  const uid = useId() // vários pódios na mesma página (Edições)
  const [auto, setAuto] = useState(!pedida)
  const [naTela, setNaTela] = useState(false)
  const ref = useRef(null)
  const toque = useRef(null)
  const faixa = useRef(null)

  useEffect(() => { setI(daPedida()); if (pedida) setAuto(false) }, [chave, pedida]) // eslint-disable-line react-hooks/exhaustive-deps
  // No celular as abas passam com o dedo: a ativa fica sempre no meio, sem mexer na página.
  useEffect(() => {
    const el = faixa.current
    const aba = el?.children[i]
    if (!aba || el.scrollWidth <= el.clientWidth) return
    const d = aba.getBoundingClientRect().left - el.getBoundingClientRect().left - (el.clientWidth - aba.offsetWidth) / 2
    el.scrollBy({ left: d, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [i])
  useEffect(() => {
    if (!window.IntersectionObserver) return undefined
    const io = new IntersectionObserver((lista) => setNaTela(lista.at(-1).isIntersecting), { threshold: 0.4 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  const total = cats.length
  const varias = total > 1
  const ir = (n) => {
    const alvo = (n + total) % total
    setAuto(false)
    setI(alvo)
    aoEscolher?.({ nome: cats[alvo].nome, trilha: cats[alvo].trilha })
  }
  const tecla = (e) => {
    const passo = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!passo) return
    e.preventDefault()
    const n = (i + passo + total) % total
    ir(n)
    requestAnimationFrame(() => ref.current?.querySelectorAll('[role="tab"]')[n].focus()) // a aba da outra trilha pode estar escondida até aqui
  }
  const arrasto = (e) => {
    if (!varias) return
    const dx = e.changedTouches[0].clientX - toque.current
    if (Math.abs(dx) > 48) ir(i + (dx < 0 ? 1 : -1))
  }

  const cat = cats[Math.min(i, total - 1)]
  const itens = cat.pod.flatMap((p) => (p.nomes || []).map((marca) => ({ pos: p.pos, marca })))
  const colunas = `repeat(${itens.length}, minmax(0, 1fr))`
  const trilha = (c) => trilhas[c.trilha]
  const quarto = quadro && sobraUm(itens, emPe)
  const icone = (c) => (categorias[c.nome] || [])[1] || 'medalha'
  const duas = Object.keys(trilhas).filter((t) => cats.some((c) => c.trilha === t))
  // Todas as categorias à vista (Wilker 23/12): passou de 8, duas fileiras.
  const porFileira = total > 8 ? Math.min(8, Math.ceil(total / 2)) : total

  return (
    <div ref={ref} className={`scw-podio${naTela ? ' is-na-tela' : ''}${quadro ? ' is-quadro' : ''}`} style={{ '--abas': porFileira }}>
      {duas.length > 1 && (
        <div className="scw-podio__trilhas" role="group" aria-label="Quem avaliou">
          {duas.map((t) => (
            <button key={t} type="button" aria-pressed={cat.trilha === t} onClick={() => ir(cats.findIndex((c) => c.trilha === t))}>{trilhas[t]}</button>
          ))}
        </div>
      )}
      {nota}
      {varias && <div ref={faixa} className="scw-podio__abas" role="tablist" aria-label={rotulo} onKeyDown={tecla}>
        {cats.map((c, n) => {
          const [curto] = categorias[c.nome] || [c.nome.replace(/^Melhor\s+/, '')]
          const ativa = n === i
          return (
            <button key={`${chave}-${n}`} type="button" role="tab" id={`${uid}aba-${n}`} aria-controls={`${uid}palco`}
              aria-selected={ativa} tabIndex={ativa ? 0 : -1} className={`scw-podio__aba${duas.length > 1 && c.trilha !== cat.trilha ? ' is-outra-trilha' : ''}`} onClick={() => ir(n)}>
              <IconeSCW nome={icone(c)} cor="currentColor" cor2={ativa ? 'var(--scw-magenta)' : 'currentColor'} tamanho={28} contorno={!ativa} />
              <span>{curto}{trilha(c) && <small>{trilha(c)}</small>}</span>
              {ativa && auto && <i className="scw-podio__tempo" onAnimationEnd={() => setI((n + 1) % total)} />}
            </button>
          )
        })}
      </div>}

      <div key={quarto ? `quarto-${i}` : 'linha'} className={`scw-podio__topo${quarto ? ' scw-quadro__quarto' : ''}`}>
        {quarto && <span className="scw-podio__icone" aria-hidden="true"><IconeSCW nome={icone(cat)} cor="var(--scw-creme)" cor2="var(--scw-magenta)" tamanho="100%" /></span>}
        <h3 className="scw-podio__nome">{cat.nome.replace(/\//g, '/\u200B')}{trilha(cat) && <span className="scw-podio__trilha"> · {trilha(cat)}</span>}</h3>
        {acao}
        {varias && <button type="button" className="scw-podio__pausa" onClick={() => setAuto(!auto)}
          aria-label={auto ? pausar : passar}>
          <IconeSCW nome={auto ? 'pausa' : 'play'} cor="currentColor" tamanho={24} contorno />
        </button>}
      </div>

      {quadro && <Quadro key={`${chave}-${cat.nome}-${i}`} id={`${uid}palco`} {...(varias ? { role: 'tabpanel', 'aria-labelledby': `${uid}aba-${i}` } : { 'aria-label': cat.nome })} emPe={emPe}
        itens={itens.map((x) => ({ ...x, foto: fotoDe?.(cat, x.marca), logo: logoDe?.(x.marca) }))} />}
      {!quadro && <ol key={`${chave}-${cat.nome}-${i}`} id={`${uid}palco`} {...(varias ? { role: 'tabpanel', 'aria-labelledby': `${uid}aba-${i}` } : { 'aria-label': cat.nome })}
        className={`scw-podio__palco is-${itens.length}`} style={{ '--colunas': colunas }}
        onTouchStart={(e) => { toque.current = e.touches[0].clientX }} onTouchEnd={arrasto}>
        {itens.map(({ pos, marca }, n) => {
          const foto = fotoDe?.(cat, marca)
          const logo = logoDe?.(marca)
          return (
            <li key={marca} className={`scw-podio__item is-lugar-${pos}`} style={{ '--n': itens.length - 1 - n }}>
              <div className={foto ? 'scw-podio__foto' : 'scw-podio__foto is-sem-foto'}>
                {foto && <img src={foto.src} srcSet={foto.srcSet} sizes="(min-width: 1000px) 34vw, 60vw"
                  width="960" height="1200" alt={foto.alt} loading="lazy" decoding="async" />}
                {logo ? <img className="scw-podio__logo" src={logo} alt="" width="320" height="320" loading="lazy" decoding="async" />
                  : <span className="scw-podio__logo scw-inicial" aria-hidden="true">{inicialDe(marca)}</span>}
              </div>
              <p className="scw-podio__degrau"><span className="scw-podio__lugar">{pos}º<span className="scw-sr"> lugar: </span></span><span>{marca}</span></p>
            </li>
          )
        })}
      </ol>}
    </div>
  )
}

export default Podio
