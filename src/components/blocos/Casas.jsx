import React from 'react'

/* ============================================================================
   As casas da edição, todas à vista e paradas (Wilker 22/12/2026, no lugar das
   duas faixas que corriam). Com 27 casas, as logos se empilham como doces na
   bandeja: 8, 9 e 10 no computador; 5 e 4 alternados no celular. Outra
   quantidade: linhas centradas. No mouse e no foco, a linha de baixo diz o nome.
   `lista` = [{ slug, nome, instagram, logo, folga? }].
   ========================================================================= */
export function Casas({ lista, dica }) {
  const [ativa, setAtiva] = React.useState(null)
  const [visto, setVisto] = React.useState(true)
  const ref = React.useRef(null)

  /* Já nasce pronto; só quem ainda está abaixo da tela espera para entrar. */
  React.useEffect(() => {
    const el = ref.current
    if (!window.IntersectionObserver || el.getBoundingClientRect().top < window.innerHeight) return undefined
    setVisto(false)
    const io = new IntersectionObserver((lista) => { const e = lista.at(-1);
      if (!e.isIntersecting) return
      setVisto(true)
      io.disconnect()
    }, { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div className="scw-casas" ref={ref} data-estado={visto ? 'visto' : 'espera'}>
      <ul className={lista.length === 27 ? 'scw-casas__pilha is-27' : 'scw-casas__pilha'}>
        {lista.map((c, n) => (
          <li key={c.slug} style={{ '--n': lista.length - 1 - n }}>
            <a href={`https://www.instagram.com/${c.instagram}/`} target="_blank" rel="noopener noreferrer"
              aria-label={`${c.nome} no Instagram (abre em nova aba)`}
              onMouseEnter={() => setAtiva(c)} onMouseLeave={() => setAtiva(null)}
              onFocus={() => setAtiva(c)} onBlur={() => setAtiva(null)}>
              <img className={c.folga ? 'is-folga' : undefined} src={c.logo} alt="" width="320" height="320" loading="lazy" decoding="async" />
            </a>
          </li>
        ))}
      </ul>
      <p className="scw-casas__dica">{ativa ? <><b>{ativa.nome}</b> · @{ativa.instagram}</> : dica}</p>
    </div>
  )
}

export default Casas
