import React from 'react'
import IconeSCW from '../IconeSCW'
import { srcSet } from '../../data/imageLibrary'
import { useMovimentoReduzido } from '../../hooks/useCrossfade'
import { teclaDaGaleria } from '../../pages/edicoes/teclado'
import { inicialDe } from './inicial'
import '../../styles/telas/trilho-fotos.css'

/* ============================================================================
   TRILHO DE FOTOS (computador; Wilker, 24/12/2026, no lugar do card largo com bloco
   marrom e miniaturas). As fotos ocupam a altura toda e sangram até a borda, uma ao
   lado da outra, e deslizam juntas, sem fim. Logo, nome e @ andam embaixo da própria
   foto. Não há caixa em volta, miniatura nem texto sobre a foto.

   Passa sozinho; para no mouse, no foco, na pausa e fora da tela. Arrastar, setas do
   teclado (com o foco dentro) e clicar na foto vizinha também andam; clicar na foto da
   vez amplia (`aoAbrir`).

   A posição de cada foto é relativa à da vez: `vez` cresce sem parar e a foto é
   `vez % total`, então da última para a primeira o trilho segue no mesmo sentido.
   Mora num contêiner com `container-type: size`.
   ========================================================================= */
const ANTES = 2
const DEPOIS = 5
const resto = (k, n) => ((k % n) + n) % n

export function TrilhoFotos({ itens, nome, emPe = false, nota, aoAbrir }) {
  const reduzido = useMovimentoReduzido()
  const caixa = React.useRef(null)
  const dedo = React.useRef(null)
  const [vez, setVez] = React.useState(0)
  const [volta, setVolta] = React.useState(0)          // salto longo: o trilho acende de novo no lugar
  const [razoes, setRazoes] = React.useState({})       // largura ÷ altura de cada foto, lida ao carregar
  const [pausado, setPausado] = React.useState(false)
  const [naTela, setNaTela] = React.useState(false)
  const [foco, setFoco] = React.useState(false)
  const total = itens.length
  const atual = resto(vez, total)
  const item = itens[atual]
  const comNome = itens.some((x) => x.nome)
  const anda = total > 1 && !reduzido
  const tempo = anda && !pausado

  React.useEffect(() => {
    const io = new IntersectionObserver((v) => setNaTela(v.at(-1).isIntersecting), { rootMargin: '-45% 0px -45% 0px' })
    io.observe(caixa.current)
    return () => io.disconnect()
  }, [])

  const passa = (d) => { setPausado(true); setVez((v) => v + d) }
  const vai = (n) => {
    if (n === atual) return
    setPausado(true)
    setVolta((v) => v + 1)
    setVez(n)
  }
  const tecla = (e) => {
    const t = teclaDaGaleria(e)
    if (!t) return
    e.preventDefault()
    if (t === 'proxima') passa(1)
    else if (t === 'anterior') passa(-1)
    else vai(t === 'primeira' ? 0 : total - 1)
  }

  /* Arrastar com o mouse ou o dedo: o trilho acompanha e, ao soltar, anda uma foto. */
  const puxa = (x) => caixa.current.style.setProperty('--puxa', `${x}px`)
  const pega = (e) => { if (e.button === 0 && total > 1) dedo.current = { x: e.clientX, dx: 0 } }
  const move = (e) => {
    const d = dedo.current
    if (!d) return
    d.dx = e.clientX - d.x
    if (!d.puxando && Math.abs(d.dx) > 6) { d.puxando = true; caixa.current.dataset.puxando = ''; e.currentTarget.setPointerCapture(e.pointerId) }
    if (d.puxando) puxa(d.dx)
  }
  const solta = () => {
    const d = dedo.current
    dedo.current = null
    if (!d?.puxando) return
    delete caixa.current.dataset.puxando
    puxa(0)
    if (Math.abs(d.dx) > 60) passa(d.dx < 0 ? 1 : -1)
    caixa.current.dataset.soltou = ''                    // o clique que vem junto não amplia
    setTimeout(() => { if (caixa.current) delete caixa.current.dataset.soltou }, 0)
  }
  const clica = (k) => {
    if ('soltou' in caixa.current.dataset) return
    if (k !== vez) { passa(k - vez); return }
    setPausado(true)
    aoAbrir?.(atual)
  }

  /* Quanto a foto k está à direita (ou à esquerda) da foto da vez, em CSS puro. */
  const largura = (k) => `min(var(--alto) * ${(razoes[resto(k, total)] || (emPe ? 0.667 : 1.5)).toFixed(3)}, var(--max))`
  const distancia = (k) => {
    const [de, ate, sinal] = k < vez ? [k, vez, '-1'] : [vez, k, '1']
    const partes = Array.from({ length: ate - de }, (_, i) => `${largura(de + i)} + var(--vao)`)
    return partes.length ? `calc(${sinal} * (${partes.join(' + ')}))` : '0px'
  }
  const janela = total > 1 ? Array.from({ length: ANTES + DEPOIS + 1 }, (_, i) => vez - ANTES + i) : [0]

  return (
    <div ref={caixa} role="group" aria-roledescription="galeria" aria-label={nome} data-teclas-proprias="" onKeyDown={tecla}
      className={`scw-trilho${comNome ? '' : ' is-sem-nome'}${nota ? ' tem-nota' : ''}${naTela && !foco ? ' is-andando' : ''}`}
      onFocus={(e) => setFoco(e.target.matches(':focus-visible') && !e.target.closest('.scw-trilho__pausa'))} onBlur={() => setFoco(false)}>
      <p className="scw-sr" aria-live={tempo ? 'off' : 'polite'}>{item.nome ? `${item.nome}, ` : ''}foto {atual + 1} de {total}</p>

      <ul key={volta} className={`scw-trilho__fotos${volta ? ' is-salto' : ''}`} onPointerDown={pega} onPointerMove={move} onPointerUp={solta} onPointerCancel={solta}>
        {janela.map((k) => {
          const n = resto(k, total)
          const x = itens[n]
          const daVez = k === vez
          return (
            <li key={k} className={daVez ? 'is-atual' : ''} aria-hidden={daVez ? undefined : 'true'} style={{ '--l': largura(k), '--x': distancia(k) }}>
              <button type="button" className="scw-trilho__foto" tabIndex={daVez ? 0 : -1} aria-label={`Ampliar: ${x.alt || nome}`} onClick={() => clica(k)}>
                <img src={x.src} srcSet={x.srcSet || srcSet(x.src)} sizes={emPe ? '36vw' : '64vw'} alt={x.alt || ''} draggable="false" decoding="async" style={x.position ? { objectPosition: x.position } : undefined}
                  onLoad={(e) => { const r = e.target.naturalWidth / e.target.naturalHeight; setRazoes((v) => (v[n] ? v : { ...v, [n]: r })) }} />
              </button>
              <span className="scw-trilho__tempo" aria-hidden="true">{daVez && tempo && <i onAnimationEnd={() => setVez((v) => v + 1)} />}</span>
              {comNome && (
                <div className="scw-trilho__quem">
                  {x.logo ? <img src={x.logo} alt="" width="320" height="320" draggable="false" decoding="async" /> : <b className="scw-inicial" aria-hidden="true">{inicialDe(x.nome)}</b>}
                  <p><strong>{x.nome}</strong>{x.ig && <a className="scw-ig" href={x.ig.href} tabIndex={daVez ? undefined : -1} target="_blank" rel="noopener noreferrer">{x.ig.arroba}</a>}</p>
                </div>
              )}
            </li>
          )
        })}
      </ul>

      {total > 1 && (
        <div className="scw-trilho__comando">
          <button type="button" className="is-volta" aria-label="Foto anterior" onClick={() => passa(-1)}><IconeSCW nome="seta-direita" cor="currentColor" tamanho={22} contorno /></button>
          <span>{atual + 1} de {total}</span>
          <button type="button" aria-label="Próxima foto" onClick={() => passa(1)}><IconeSCW nome="seta-direita" cor="currentColor" tamanho={22} contorno /></button>
          {anda && <button type="button" className="scw-trilho__pausa" onClick={() => setPausado(!pausado)} aria-label={pausado ? 'Passar as fotos sozinhas' : 'Pausar as fotos'}><IconeSCW nome={pausado ? 'play' : 'pausa'} cor="currentColor" tamanho={22} contorno /></button>}
        </div>
      )}
      {nota && <p className="scw-trilho__nota">{nota}</p>}
    </div>
  )
}

export default TrilhoFotos
