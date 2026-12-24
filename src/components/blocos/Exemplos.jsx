import React from 'react'
import { PausaFotos } from '../HeroFotos'
import { useMidia } from './useMidia'
import { useCiclo } from '../../hooks/useCiclo'
import { fotoAte } from '../../data/imageLibrary'

/* ============================================================================
   Onde a marca aparece, em exemplos reais (Wilker, 23/12/2026): quatro grupos
   e três exemplos por grupo, com a peça de verdade à vista. Onde não há
   peça guardada (o post), a cena é montada em movimento com fotos do festival.
   Uma peça troca por vez. No computador, os grupos ficam em abas, na mesma tela;
   no celular, um embaixo do outro, tudo à vista (24/12).
   Exemplo: { nome, tipo: 'fotos' | 'telas' | 'cartas' | 'reel' | 'feed', fotos, alt }
   CSS: `.scw-ex*` (scw-blocos.css).
   ========================================================================= */
const classe = (i, vez, n) => (i === vez ? ' is-ativa' : i === (vez + n - 1) % n ? ' is-saindo' : '')

function Celular({ children }) {
  return <div className="scw-ex__celular"><i />{children}</div>
}

function Reel({ video, capa, parado }) {
  const ref = React.useRef(null)
  React.useEffect(() => {
    if (parado) ref.current?.pause()
    else ref.current?.play()?.catch(() => {})
  }, [parado])
  return <video ref={ref} src={video} poster={capa} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
}

/* Com o grupo na tela, as peças seguintes já carregam: nenhuma entra vazia. */
function Cena({ ex, vez, parado, naTela, marca }) {
  const carga = naTela ? 'eager' : 'lazy'
  const n = ex.fotos?.length || 1
  const v = vez % n
  if (ex.tipo === 'reel') return <Celular><Reel video={ex.video} capa={ex.capa} parado={parado} /></Celular>
  if (ex.tipo === 'feed') {
    return (
      <Celular>
        <div className="scw-ex__post">
          <p><img src="/images/scw-lettering.svg" alt="" /><span>sweetcoffeeweek<b>com {marca}</b></span></p>
          <div>{ex.fotos.map((f, i) => <img key={f} className={classe(i, v, n).trim()} src={fotoAte(f, 480)} alt="" loading={carga} decoding="async" />)}</div>
        </div>
      </Celular>
    )
  }
  return ex.fotos.map((f, i) => (
    <img
      key={f.src || f}
      className={`scw-ex__peca${classe(i, v, n)}`}
      src={fotoAte(f.src || f, 960)}
      style={{ objectPosition: f.position, '--k': (i - v + n) % n }}
      alt=""
      loading={carga}
      decoding="async"
    />
  ))
}

function Lista({ grupo, passo, parado, naTela, marca, nome: Nome = 'h3' }) {
  return (
    <ul className="scw-ex__lista">
      {grupo.exemplos.map((ex, k) => (
        <li key={ex.nome} style={{ '--i': k }}>
          <div className={`scw-ex__cena scw-ex__cena--${ex.tipo}`} role="img" aria-label={ex.alt}>
            <Cena ex={ex} vez={Math.floor((passo + 2 - k) / 3)} parado={parado} naTela={naTela} marca={marca} />
          </div>
          <Nome className="scw-ex__nome">{ex.nome}</Nome>
        </li>
      ))}
    </ul>
  )
}

/* No celular, cada grupo é um bloco com relógio próprio: só anda o que está à vista. */
function Bloco({ grupo, marca }) {
  const { ref, passo, parado, naTela, pausado, reduzido, alternar } = useCiclo(18, 1700)
  return (
    <section className="scw-ex__bloco" ref={ref}>
      <div className="scw-ex__topo">
        <h3>{grupo.titulo}</h3>
        {!reduzido && <PausaFotos pausado={pausado} alternar={alternar} oque={`os exemplos: ${grupo.titulo}`} />}
      </div>
      <Lista grupo={grupo} passo={passo} parado={parado} naTela={naTela} marca={marca} nome="h4" />
    </section>
  )
}

function Abas({ id, grupos, marca }) {
  const [aberto, setAberto] = React.useState(0)
  const { ref, passo, parado, naTela, pausado, reduzido, alternar, segurar } = useCiclo(18, 1700)
  const tecla = (e) => {
    const n = { ArrowRight: aberto + 1, ArrowLeft: aberto - 1, Home: 0, End: grupos.length - 1 }[e.key]
    if (n === undefined) return
    e.preventDefault()
    const k = (n + grupos.length) % grupos.length
    setAberto(k)
    e.currentTarget.children[k].focus()
  }
  return (
    <div className="scw-ex" ref={ref} data-mo-fora>
      <div className="scw-ex__topo">
        <div className="scw-ex__abas" role="tablist" aria-labelledby={id} onKeyDown={tecla}>
          {grupos.map((g, i) => (
            <button key={g.titulo} type="button" role="tab" id={`${id}-aba-${i}`} aria-controls={`${id}-painel`} aria-selected={i === aberto} tabIndex={i === aberto ? 0 : -1} onClick={() => setAberto(i)}>{g.titulo}</button>
          ))}
        </div>
        {!reduzido && <PausaFotos pausado={pausado} alternar={alternar} oque="os exemplos" />}
      </div>
      <div role="tabpanel" id={`${id}-painel`} aria-labelledby={`${id}-aba-${aberto}`} {...segurar}>
        <Lista key={aberto} grupo={grupos[aberto]} passo={passo} parado={parado} naTela={naTela} marca={marca} />
      </div>
    </div>
  )
}

export function Exemplos({ id, grupos, marca }) {
  const celular = useMidia('(max-width: 900px)')
  if (!celular) return <Abas id={id} grupos={grupos} marca={marca} />
  return <div className="scw-ex" data-mo-fora>{grupos.map((g) => <Bloco key={g.titulo} grupo={g} marca={marca} />)}</div>
}

export default Exemplos
