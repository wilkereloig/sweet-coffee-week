/* A ENTREGA DO PRÊMIO (Wilker, 25/12/2026: "A página do Sweet Awards também ainda não gosto"). A cortina abre na foto do vencedor,
   as casas sobem no pódio com a logo delas e a Eline apresenta. Trocou a categoria ou a edição: a cortina fecha, o resultado muda
   atrás dela e ela abre de novo. Tocar numa casa mostra a foto dela. A cortina é uma metade só, espelhada e espremida na largura:
   quanto abre vem da medida da foto (deitada no acervo, em pé na Cartoon).
   Desenho: docs/manual-marca/motion/cenas-site/premio.js · imagens: scripts/animacoes/quadros-premio.mjs · CSS: paginas/sweet-awards.css. */
import React from 'react'
import '../../components/blocos/cenaDesenhada.css'
import IconeSCW from '../../components/IconeSCW'
import { NomeDaCasa } from '../../components/blocos/Quadro'
import { inicialDe } from '../../components/blocos/inicial'
import { ligarCena } from '../../animacoes/cenaGuia'
import { apresentadoraDoPremio, cortinaDoPremio } from '../../data/imageLibrary'
import { awards } from '../../data/conteudo/textos/awards.js'

const T = awards.podio
const FECHA = 420 // ms até a cortina encontrar o meio; o mesmo tempo no CSS
const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const espera = (ms) => new Promise((ok) => { setTimeout(ok, ms) })
/* A cortina só abre com a foto pronta; se a rede demorar, abre assim mesmo e a foto entra quando chegar. */
const chegou = (foto) => {
  if (!foto) return Promise.resolve()
  const i = new Image()
  i.sizes = '50vw'; if (foto.srcSet) i.srcset = foto.srcSet; i.src = foto.src
  return Promise.race([i.decode().catch(() => {}), espera(1600)])
}

export const LogoDaCasa = ({ item, className }) => (item.logo ? <img className={className} src={item.logo} alt="" width="320" height="320" decoding="async" /> : <span className={`${className} scw-inicial`} aria-hidden="true">{inicialDe(item.marca)}</span>)

/* A Eline no púlpito: imagem parada até o desenho entrar por cima; reage a cada resultado (`vez`). */
function Apresentadora({ vez }) {
  const caixa = React.useRef(null), motor = React.useRef(null), agora = React.useRef(vez)
  agora.current = vez
  const [toca, setToca] = React.useState(false)
  const [parada, setParada] = React.useState(false)
  React.useEffect(() => { motor.current?.valor(vez) }, [vez])
  React.useEffect(() => {
    motor.current = ligarCena(caixa.current, {
      importar: () => import('../../animacoes/cena-premio.gerado.js'),
      criar: (M, svg) => { const c = M.criar(svg); c.valor(agora.current, 0, true); return c },
      jaNaTela: true, aoTocar: setToca,
    })
    return () => { motor.current?.desliga(); motor.current = null }
  }, [])
  return (
    <>
      <div className="pp-awards-eline"><div ref={caixa} className="scw-cena__quadro" role="img" aria-label={T.cena}><img src={apresentadoraDoPremio} alt="" width="832" height="1440" decoding="async" /></div></div>
      {toca && (
        <button type="button" className="scw-cena__pausa" aria-label={parada ? 'Continuar a animação' : 'Pausar a animação'} onClick={() => { motor.current?.pausar(!parada); setParada(!parada) }}>
          <IconeSCW nome={parada ? 'play' : 'pausa'} tamanho={20} />
        </button>
      )}
    </>
  )
}

/* Granulado que cai quando a cortina abre, uma vez. */
const GRAOS = Array.from({ length: 34 }, (_, i) => ({ '--x': `${(i * 61.8) % 100}%`, '--g': `${(i * 137) % 360}deg`, '--v': `${1500 + ((i * 331) % 900)}ms`, '--a': `${(i * 173) % 620}ms`, '--c': `var(--scw-${['amarelo', 'ciano', 'creme', 'laranja'][i % 4]})` }))

export function Cerimonia({ id, chave, itens, emPe, comEline, rotulo, ...resto }) {
  const palco = React.useRef(null), foto = React.useRef(null), podio = React.useRef(null)
  const [cena, setCena] = React.useState({ chave, itens, emPe, n: 0 })
  const [aberta, setAberta] = React.useState(false)
  const [vez, setVez] = React.useState(0)
  const primeira = React.useRef(true)

  React.useEffect(() => {
    let vivo = true
    const estreia = primeira.current
    primeira.current = false
    const troca = async () => {
      const ja = calmo()
      if (!estreia) { setAberta(false); if (!ja) await espera(FECHA) }
      await Promise.all([chegou(itens[0].foto), estreia && chegou({ src: cortinaDoPremio })])
      if (!vivo) return
      setCena({ chave, itens, emPe, n: 0 })
      if (!estreia || !ja) setVez((v) => v + 1)
      requestAnimationFrame(() => requestAnimationFrame(() => { if (vivo) setAberta(true) }))
    }
    troca()
    return () => { vivo = false }
  }, [chave]) // eslint-disable-line react-hooks/exhaustive-deps

  /* A altura que os nomes pedem ao pódio e, com ela, quanto cada metade se espreme para a foto aparecer inteira. */
  React.useLayoutEffect(() => {
    const mede = () => {
      const lista = podio.current, colunas = getComputedStyle(lista).gridTemplateColumns.split(' ').length, cel = matchMedia('(max-width: 900px)').matches
      const abaixo = cel ? { 2: 10, 3: 18 } : { 2: 16, 3: 30 } // os degraus do CSS (--b2, --b3)
      const pede = [...lista.children].map((li) => { const f = li.querySelector('.pp-awards-degraus__frente'); return f.lastElementChild.lastElementChild.getBoundingClientRect().bottom - f.getBoundingClientRect().top + (cel ? 2 : 9) + (abaixo[li.className.at(-1)] || 0) })
      palco.current.style.setProperty('--precisa', `${Math.ceil(Math.max(...pede) * (colunas === 2 ? 2 : 1))}px`)
      const P = palco.current.getBoundingClientRect(), F = foto.current.getBoundingClientRect(), meio = F.left + F.width / 2 - P.left
      if (!P.width || !F.width) return
      palco.current.style.setProperty('--meio', `${meio.toFixed(1)}px`)
      palco.current.style.setProperty('--esq', ((F.left - P.left + 8) / meio).toFixed(4))
      palco.current.style.setProperty('--dir', ((P.right - F.right + 8) / (P.width - meio)).toFixed(4))
    }
    mede()
    const o = new ResizeObserver(mede)
    o.observe(palco.current); o.observe(foto.current)
    return () => o.disconnect()
  }, [cena.chave])

  const mostra = (n) => setCena((c) => ({ ...c, n }))
  const lugares = cena.itens[0].pos ? [1, 2, 3].map((pos) => ({ pos, casas: cena.itens.map((item, n) => ({ ...item, n })).filter((i) => i.pos === pos) })).filter((l) => l.casas.length) : cena.itens.map((item, n) => ({ pos: null, casas: [{ ...item, n }] }))
  return (
    <div id={id} ref={palco} className={`pp-awards-palco${aberta ? ' is-aberta' : ''}${cena.emPe ? ' is-em-pe' : ''}${comEline ? ' tem-eline' : ''}`} {...resto}>
      <div ref={foto} className="pp-awards-foto">
        {cena.itens.map((item, i) => item.foto && (
          <img key={`${cena.chave}-${item.marca}`} className={i === cena.n ? 'is-atual' : undefined} src={item.foto.src} srcSet={item.foto.srcSet} sizes={comEline ? '46vw' : '92vw'} alt={i === cena.n ? item.foto.alt : ''} decoding="async" style={{ objectPosition: item.foto.position }} />
        ))}
      </div>
      <i className="pp-awards-cortina" aria-hidden="true" /><i className="pp-awards-cortina is-direita" aria-hidden="true" /><i className="pp-awards-bambolina" aria-hidden="true" />
      <ol ref={podio} className={`pp-awards-degraus${cena.itens[0].pos ? '' : ' is-mencao'}`} aria-label={rotulo}>
        {lugares.map(({ pos, casas }) => (
          <li key={pos || casas[0].marca} className={pos ? `is-lugar-${pos}` : undefined} data-n={casas.length} onClick={() => mostra(casas[0].n)}>
            <span className="pp-awards-degraus__logos" aria-hidden="true">
              {casas.map((c) => <span key={c.marca} className={c.n === cena.n ? 'is-atual' : undefined} onClick={(e) => { e.stopPropagation(); mostra(c.n) }}><LogoDaCasa item={c} className="pp-awards-logo" /></span>)}
            </span>
            <div className="pp-awards-degraus__frente">
              {pos && <b>{pos}º<span className="scw-sr"> lugar: </span></b>}
              <span>{casas.map((c) => <button key={c.marca} type="button" aria-pressed={c.n === cena.n} onClick={(e) => { e.stopPropagation(); mostra(c.n) }}><NomeDaCasa marca={c.marca} /></button>)}</span>
            </div>
          </li>
        ))}
      </ol>
      {vez > 0 && <span key={vez} className="pp-awards-granulado" aria-hidden="true">{GRAOS.map((g, i) => <i key={i} style={g} />)}</span>}
      {comEline && <Apresentadora vez={vez} />}
    </div>
  )
}

export default Cerimonia
