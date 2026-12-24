import React from 'react'
import IconeSCW from '../IconeSCW'
import { srcSet } from '../../data/imageLibrary'
import { useMovimentoReduzido } from '../../hooks/useCrossfade'
import { teclaDaGaleria } from '../../pages/edicoes/teclado'
import { inicialDe } from './inicial'
import '../../styles/telas/card-galeria.css'

/* ============================================================================
   CARD-GALERIA (Wilker, 24/12/2026: "o estilo desse card com a galeria é para ser
   usado onde for necessário no site"). Um card só, em que foto, nome e logo passam
   sozinhos: ninguém precisa arrastar para ver o conteúdo.

   A foto fica limpa; a base diz quem é, na cor do lugar (ouro, prata, cobre) ou em
   chocolate; a barrinha enche no tempo de cada foto. Só passa o card que está no meio
   da tela. Pausa no botão, ao tocar na barrinha, ao deslizar de lado e no foco.

   itens   = [{ src, srcSet?, alt, position?, nome, logo?, lugar?, ig? }] (foto do acervo + quem é)
   deitada = foto 5:4; sem isso, em pé 4:5 · aoAbrir(n) = tocar na foto amplia
   Mais de 8 fotos: um traço só, com "3 de 27" e setas.
   larga   = computador: a foto grande, quem é ao lado e a fila com todas as fotos, que
             anda junto (a barrinha enche na foto da vez). Enche a altura do contêiner,
             que precisa de `container-type: size`. `nota` = texto curto na base.
   ========================================================================= */
const MUITAS = 8

function Quem({ item, ativo }) {
  return (
    <div className={`scw-cg__quem${ativo ? ' is-atual' : ''}`} aria-hidden={item.lugar ? 'true' : undefined}>
      {item.lugar && <b>{item.lugar}º</b>}
      <div className="scw-cg__nome">
        <span>{item.nome}</span>
        {item.ig && <a className="scw-ig" href={item.ig.href} target="_blank" rel="noopener noreferrer">{item.ig.arroba}</a>}
      </div>
      {item.logo ? <img src={item.logo} alt="" width="320" height="320" loading="lazy" decoding="async" />
        : <i className="scw-inicial" aria-hidden="true">{inicialDe(item.nome)}</i>}
    </div>
  )
}

/* Todas as fotos em fila; a da vez fica no meio, sempre com itens inteiros. */
function Fila({ itens, atual, escolhe, relogio }) {
  const fila = React.useRef(null)
  const chegou = React.useRef(false)
  React.useEffect(() => {
    const ul = fila.current
    const li = ul.children[atual]
    const passo = li.offsetWidth + 8
    const cabem = Math.round((ul.clientWidth + 8) / passo)
    ul.scrollTo({ left: li.offsetLeft - Math.floor((cabem - 1) / 2) * passo, behavior: chegou.current ? 'smooth' : 'instant' })
    chegou.current = true
  }, [atual])
  return (
    <ul className="scw-cg__fila" ref={fila}>
      {itens.map((x, n) => (
        <li key={x.src}>
          <button type="button" title={x.nome} aria-label={x.nome || `Foto ${n + 1} de ${itens.length}`} aria-current={n === atual ? 'true' : undefined} onClick={() => escolhe(n, n < atual)}>
            <img src={x.src} srcSet={x.srcSet || srcSet(x.src)} sizes="110px" alt="" loading="lazy" decoding="async" style={x.position ? { objectPosition: x.position } : undefined} />
            {n === atual && relogio}
          </button>
        </li>
      ))}
    </ul>
  )
}

export function CardGaleria({ itens, nome, deitada = false, larga = false, nota, aoAbrir, className = '' }) {
  const reduzido = useMovimentoReduzido()
  const caixa = React.useRef(null)
  const toque = React.useRef(null)
  const [{ atual, antes, volta }, setVez] = React.useState({ atual: 0, antes: null, volta: false })
  const [pausado, setPausado] = React.useState(false)
  const [noMeio, setNoMeio] = React.useState(false)
  const [foco, setFoco] = React.useState(false)
  const total = itens.length
  const muitas = larga || total > MUITAS
  const comNome = itens.some((x) => x.nome)

  React.useEffect(() => {
    const io = new IntersectionObserver(([e]) => setNoMeio(e.isIntersecting), { rootMargin: '-45% 0px -45% 0px' })
    io.observe(caixa.current)
    return () => io.disconnect()
  }, [])

  const mostra = (n, paraTras = false) => setVez((v) => {
    const alvo = (n + total) % total
    return alvo === v.atual ? v : { atual: alvo, antes: v.atual, volta: paraTras }
  })
  const escolhe = (n, paraTras) => { setPausado(true); mostra(n, paraTras) }
  const solta = (e) => {
    const dx = e.changedTouches[0].clientX - toque.current
    if (total > 1 && Math.abs(dx) > 40) escolhe(atual + (dx < 0 ? 1 : -1), dx > 0)
  }

  const item = itens[atual]
  const anda = total > 1 && !reduzido
  const tempo = anda && !pausado
  const relogio = tempo && <i className="scw-cg__tempo" key={atual} onAnimationEnd={() => mostra(atual + 1)} />
  /* Só as fotos da vez, a que sai e a próxima (para ela já entrar carregada). */
  const camadas = [...new Set([antes, atual, noMeio && anda ? (atual + 1) % total : null].filter((n) => n != null))]
  const papel = (n) => (n === atual ? (antes == null ? ' is-atual' : ' is-atual is-entrando') : n === antes ? ' is-saindo' : '')
  const Foto = aoAbrir ? 'button' : 'div'
  const fila = larga && <Fila itens={itens} atual={atual} escolhe={escolhe} relogio={relogio} />
  const tecla = (e) => {
    const alvo = { proxima: atual + 1, anterior: atual - 1, primeira: 0, ultima: total - 1 }[teclaDaGaleria(e)]
    if (alvo == null) return
    e.preventDefault()
    escolhe(alvo, alvo < atual)
  }

  return (
    <div ref={caixa} role="group" aria-roledescription="galeria" aria-label={nome} data-faixa-controle="" {...(larga && { 'data-teclas-proprias': '', onKeyDown: tecla })}
      className={`scw-cg${deitada ? ' is-deitada' : ''}${larga ? ' is-larga' : ''}${volta ? ' is-volta' : ''}${noMeio && !foco ? ' is-andando' : ''}${item.lugar ? ' is-podio' : ''} ${className}`.trim()}
      onFocus={(e) => setFoco(e.target.matches(':focus-visible') && !e.target.closest('.scw-cg__pausa'))} onBlur={() => setFoco(false)}>
      {item.lugar && <ol className="scw-sr">{itens.map((x) => <li key={x.nome}>{x.lugar}º lugar: {x.nome}</li>)}</ol>}
      {larga && <p className="scw-sr" aria-live={tempo ? 'off' : 'polite'}>{item.nome ? `${item.nome}, ` : ''}foto {atual + 1} de {total}</p>}

      <Foto className="scw-cg__foto" {...(aoAbrir ? { type: 'button', onClick: () => { setPausado(true); aoAbrir(atual) }, 'aria-label': `Ampliar: ${item.alt || nome}` } : {})}
        onTouchStart={(e) => { toque.current = e.touches[0].clientX }} onTouchEnd={solta}>
        {camadas.sort((a, b) => a - b).map((n) => {
          const f = itens[n]
          return (
            <span key={n} className={`scw-cg__camada${papel(n)}`}>
              {f.src ? <img src={f.src} srcSet={f.srcSet || srcSet(f.src)} sizes={larga ? '56vw' : '(min-width: 700px) 46vw, 92vw'} alt={n === atual ? f.alt || '' : ''} loading="lazy" decoding="async" style={f.position ? { objectPosition: f.position } : undefined} />
                : f.logo ? <img className="is-logo" src={f.logo} alt="" loading="lazy" decoding="async" />
                  : <b className="scw-inicial" aria-hidden="true">{inicialDe(f.nome)}</b>}
            </span>
          )
        })}
      </Foto>

      <div className="scw-cg__base">
        {/* A cor do lugar entra junto com a foto, por trás do texto. */}
        <span className="scw-cg__cor" aria-hidden="true">
          {(item.lugar ? [antes, atual].filter((n) => n != null) : [atual]).map((n) => <i key={item.lugar ? n : 'fixa'} className={`scw-cg__camada${item.lugar ? papel(n) : ' is-atual'}${itens[n].lugar ? ` is-lugar-${itens[n].lugar}` : ''}`} />)}
        </span>
        {comNome && <div className="scw-cg__pilha">{itens.map((x, n) => <Quem key={n} item={x} ativo={n === atual} />)}</div>}
        {nota && <p className="scw-cg__nota">{nota}</p>}
        {total > 1 && (
          <div className="scw-cg__pe">
            {muitas ? (
              <>
                <button type="button" className="scw-cg__seta" aria-label="Foto anterior" onClick={() => escolhe(atual - 1, true)}><IconeSCW nome="seta-direita" cor="currentColor" tamanho={20} contorno /></button>
                <span className="scw-cg__conta">{atual + 1} de {total}</span>
                <button type="button" className="scw-cg__seta" aria-label="Próxima foto" onClick={() => escolhe(atual + 1)}><IconeSCW nome="seta-direita" cor="currentColor" tamanho={20} contorno /></button>
                {!larga && <span className="scw-cg__fio" aria-hidden="true"><i style={{ transform: `scaleX(${(atual + 1) / total})` }} />{relogio}</span>}
              </>
            ) : (
              <div className="scw-cg__barra">
                {itens.map((x, n) => (
                  <button key={n} type="button" aria-label={x.lugar ? `${x.lugar}º lugar: ${x.nome}` : x.nome || `Foto ${n + 1} de ${total}`} aria-current={n === atual ? 'true' : undefined}
                    onClick={() => escolhe(n, n < atual)}><span className={n < atual || (n === atual && !tempo) ? 'is-cheio' : ''}>{n === atual && relogio}</span></button>
                ))}
              </div>
            )}
            {anda && (
              <button type="button" className="scw-cg__pausa" onClick={() => setPausado(!pausado)} aria-label={pausado ? 'Passar as fotos sozinhas' : 'Pausar as fotos'}>
                <IconeSCW nome={pausado ? 'play' : 'pausa'} cor="currentColor" tamanho={22} contorno />
              </button>
            )}
          </div>
        )}
        {!deitada && fila}
      </div>
      {deitada && fila}
    </div>
  )
}

export default CardGaleria
