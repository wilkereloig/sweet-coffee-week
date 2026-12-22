import React from 'react'
import { TituloSecao } from '../TituloSecao'
import IconeSCW from '../IconeSCW'
import { useContagem } from '../../hooks/useContagem'
import { useMovimentoReduzido } from '../../hooks/useCrossfade'

/* ============================================================================
   B6 · Números (redesenhado em 15/12/2026, pedido do Wilker: "algo de impacto,
   sem fonte gigante, com gráficos e movimento"). Cada número é um card com um
   desenho que mostra o dado, e o desenho se monta quando a faixa entra na tela:
     grafico: { tipo: 'barras', serie: [{ rotulo, valor }], destaque, legenda }
              { tipo: 'anel', pct }            porcentagem
              { tipo: 'pontos', total, cheios } contagem pequena (17 edições)
              { tipo: 'medidor', valor, max, legenda } nota de 0 a max
     icone:   nome do IconeSCW, quando o dado não tem desenho próprio
   O valor sobe contando; "+" e "R$" na metade do tamanho (manual §14).
   `numeros` = [{ chave, antes, valor, depois, mede, decimais, grafico, icone }].
   `grupo` = segunda leva em cards menores. `pagina` = faixa na cor da página;
   `clara` = faixa creme (cards bege). Sem nada: faixa chocolate.
   Tudo aparece pronto sem JavaScript ou com movimento reduzido.
   ========================================================================= */
const ACENTOS = ['var(--scw-magenta)', 'var(--scw-ciano)', 'var(--scw-laranja)', 'var(--scw-roxo)']
/* Corpo do ícone: cor viva que aparece no card creme (roxo escurece demais). */
const ICONE = ['#F10767', '#01AFCC', '#FF4810', '#FDBB1A']
const fmt = (v, d = 0) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d })

function useVisto(ref) {
  const reduzido = useMovimentoReduzido()
  const [estado, setEstado] = React.useState('pronto') // pronto | espera | visto
  React.useEffect(() => {
    const el = ref.current
    if (!el || reduzido || typeof IntersectionObserver === 'undefined') return undefined
    setEstado('espera')
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { setEstado('visto'); io.disconnect() }
    }, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, reduzido])
  return estado
}

function Barras({ g }) {
  const max = Math.max(...g.serie.map((s) => s.valor))
  return (
    <figure className="scw-num__barras">
      <div className="scw-num__barras-area" aria-hidden="true">
        {g.serie.map((s, i) => (
          <span key={s.rotulo} className={i === g.destaque ? 'is-pico' : undefined} style={{ '--h': `${(s.valor / max) * 100}%`, '--i': i }}>
            {i === g.destaque && <em>{g.pico}</em>}
            <b>{s.rotulo}</b>
          </span>
        ))}
      </div>
      {g.legenda && <figcaption>{g.legenda}</figcaption>}
    </figure>
  )
}

function Anel({ g }) {
  const C = 2 * Math.PI * 40
  return (
    <svg className="scw-num__anel" viewBox="0 0 100 100" aria-hidden="true" style={{ '--c': `${C}px`, '--fim': `${C * (1 - g.pct / 100)}px` }}>
      <circle cx="50" cy="50" r="40" className="trilho" />
      <circle cx="50" cy="50" r="40" className="cheio" strokeDasharray={C} />
    </svg>
  )
}

function Pontos({ g }) {
  return (
    <div className="scw-num__pontos" aria-hidden="true">
      {Array.from({ length: g.total }, (_, i) => <span key={i} className={i < (g.cheios ?? g.total) ? 'is-cheio' : undefined} style={{ '--i': i }} />)}
    </div>
  )
}

function Medidor({ g }) {
  return (
    <figure className="scw-num__medidor" style={{ '--pct': `${(g.valor / g.max) * 100}%` }}>
      <div aria-hidden="true"><span /></div>
      <figcaption aria-hidden="true"><b>0</b><b>{g.max}</b></figcaption>
      {g.legenda && <p>{g.legenda}</p>}
    </figure>
  )
}

const DESENHOS = { barras: Barras, anel: Anel, pontos: Pontos, medidor: Medidor }

export function Numeros({ id, titulo, desenho = 'pin', numeros, frase, nota, grupo, pagina = false, clara = false }) {
  const faixa = React.useRef(null)
  const estado = useVisto(faixa)
  /* Constante por montagem: a contagem não reinicia a cada render. */
  const alvos = React.useMemo(() => numeros.map((n) => Math.round(n.valor * 10 ** (n.decimais || 0))), [numeros])
  const contagens = useContagem(alvos, faixa)
  const escrever = (n, i) => fmt(contagens[i] / 10 ** (n.decimais || 0), n.decimais || 0)
  return (
    <section className={`scw-secao scw-numeros${pagina ? ' scw-numeros--pagina' : ''}${clara ? ' scw-numeros--clara' : ''}`} aria-labelledby={id}>
      <TituloSecao id={id} desenho={desenho} cor={pagina || clara ? '#3D1308' : '#FEF0DD'} det={pagina ? '#FEF0DD' : clara ? '#F10767' : '#FDBB1A'}>{titulo}</TituloSecao>
      <ul className="scw-num__painel" ref={faixa} data-estado={estado}>
        {numeros.map((n, i) => {
          const D = n.grafico && DESENHOS[n.grafico.tipo]
          return (
            <li key={n.chave} className={`scw-num__card${n.grafico?.tipo === 'barras' ? ' is-largo' : ''}`} style={{ '--acento': ACENTOS[i % ACENTOS.length] }}>
              {D ? <D g={n.grafico} /> : n.icone && <span className="scw-num__icone" aria-hidden="true"><IconeSCW nome={n.icone} tamanho={48} cor="#3D1308" cor2={ICONE[i % ICONE.length]} /></span>}
              <div className="scw-num__texto">
                <strong className="scw-num__valor">
                  {n.antes && <small className="scw-num__antes">{n.antes.trim()}</small>}
                  {escrever(n, i)}
                  {n.depois && <small>{n.depois.trim()}</small>}
                </strong>
                <span className="scw-num__mede">{n.mede}</span>
              </div>
            </li>
          )
        })}
      </ul>
      {grupo && (
        <div className="scw-numeros__grupo">
          <h3>{grupo.titulo}</h3>
          <ul>
            {grupo.itens.map((g) => <li key={g.mede}><b>{g.texto}</b><span>{g.mede}</span></li>)}
          </ul>
        </div>
      )}
      {frase && <p className="scw-numeros__frase">{frase}</p>}
      {nota && <p className="scw-numeros__nota">{nota}</p>}
    </section>
  )
}

export default Numeros
