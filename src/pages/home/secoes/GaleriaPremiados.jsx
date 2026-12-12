import React, { useEffect, useRef, useState } from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { CARTOON_PARTICIPANTES, logoCartoon } from '../../../data/cartoonParticipantes'
import { fotoPremiado } from '../../../data/imageLibrary'
import { ULTIMA_EDICAO as T } from '../../../data/conteudo/home'

/* Uma categoria por vez, em palco de altura fixa (nada pula na troca). A barra
   da aba marca o tempo e, ao terminar, passa para a próxima; qualquer toque do
   leitor para a troca automática. Sem movimento reduzido, não há troca. */
export function GaleriaPremiados({ cats, code }) {
  const [i, setI] = useState(0)
  const [auto, setAuto] = useState(true)
  const [naTela, setNaTela] = useState(false)
  const ref = useRef(null)
  const toque = useRef(null)

  useEffect(() => {
    if (!window.IntersectionObserver) return undefined
    const io = new IntersectionObserver(([e]) => setNaTela(e.isIntersecting), { threshold: 0.4 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  const ir = (n) => { setAuto(false); setI((n + cats.length) % cats.length) }
  const tecla = (e) => {
    const passo = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!passo) return
    e.preventDefault()
    const n = (i + passo + cats.length) % cats.length
    ir(n)
    ref.current.querySelectorAll('[role="tab"]')[n].focus()
  }
  const arrasto = (e) => {
    const dx = e.changedTouches[0].clientX - toque.current
    if (Math.abs(dx) > 48) ir(i + (dx < 0 ? 1 : -1))
  }

  const cat = cats[i]
  const itens = cat.pod.flatMap((p) => p.nomes.map((marca) => ({ pos: p.pos, marca })))
  const colunas = itens.map((x) => (x.pos === 1 ? '1.45fr' : '1fr')).join(' ')

  return (
    <div ref={ref} className={`hm-gal${naTela ? ' is-na-tela' : ''}`}>
      <div className="hm-gal__abas" role="tablist" aria-label="Categorias do Sweet Awards" onKeyDown={tecla}>
        {cats.map((c, n) => {
          const [curto, icone] = T.categorias[c.nome]
          const ativa = n === i
          return (
            <button key={c.nome} type="button" role="tab" id={`hm-gal-aba-${n}`} aria-controls="hm-gal-palco"
              aria-selected={ativa} tabIndex={ativa ? 0 : -1} className="hm-gal__aba" onClick={() => ir(n)}>
              <IconeSCW nome={icone} cor="currentColor" cor2={ativa ? 'var(--scw-magenta)' : 'currentColor'} tamanho={28} contorno={!ativa} />
              <span>{curto}</span>
              {ativa && auto && <i className="hm-gal__tempo" onAnimationEnd={() => setI((n + 1) % cats.length)} />}
            </button>
          )
        })}
      </div>

      <div className="hm-gal__topo">
        <h3 className="hm-gal__nome">{cat.nome}</h3>
        <button type="button" className="hm-gal__pausa" onClick={() => setAuto(!auto)}
          aria-label={auto ? 'Pausar a troca de categorias' : 'Passar as categorias sozinho'}>
          <IconeSCW nome={auto ? 'pausa' : 'play'} cor="currentColor" tamanho={24} contorno />
        </button>
      </div>

      <ol key={cat.nome} id="hm-gal-palco" role="tabpanel" aria-labelledby={`hm-gal-aba-${i}`}
        className={`hm-gal__palco is-${itens.length}`} style={{ '--colunas': colunas }}
        onTouchStart={(e) => { toque.current = e.touches[0].clientX }} onTouchEnd={arrasto}>
        {itens.map(({ pos, marca }, n) => {
          const foto = fotoPremiado(code, cat.nome, marca)
          const casa = CARTOON_PARTICIPANTES.find((x) => x.nome === marca)
          return (
            <li key={marca} className={pos === 1 ? 'hm-gal__item is-primeiro' : 'hm-gal__item'} style={{ '--n': n }}>
              <div className="hm-gal__foto">
                {foto && <img src={foto.src} srcSet={foto.srcSet} sizes="(min-width: 1000px) 34vw, 60vw"
                  width="960" height="1200" alt={foto.alt} loading="lazy" decoding="async" />}
                {casa && <img className="hm-gal__logo" src={logoCartoon(casa.slug)} alt="" width="320" height="320" loading="lazy" decoding="async" />}
              </div>
              <p><span className="hm-gal__lugar">{pos}<span className="scw-sr">º lugar</span></span> {marca}</p>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

export default GaleriaPremiados
