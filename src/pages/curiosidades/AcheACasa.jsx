import React from 'react'
import { TituloSecao } from '../../components/TituloSecao'
import { FotoAcervo } from '../../components/FotoAcervo'
import IconeSCW from '../../components/IconeSCW'
import { ControleFaixa } from '../../components/ControleFaixa'
import { inicialDe } from '../../components/blocos/inicial'
import { useMidia } from '../../components/blocos/useMidia'
import { CURIOSIDADES } from '../../data/conteudo/curiosidades'
import { instagramDaMarca, logoDaMarca } from '../../data/imageLibrary'
import { EDICOES } from '../edicoes/acervo'
import { buscar, historiaDaMarca } from './consulta'

/* ACHE A SUA CASA (23/12/2026) — no lugar da lista de A a Z: escolher uma
   marca mostra o combo dela em cada edição de que participou. Edição sem foto
   ligada à marca mostra a logo do tema. Uma tela: no computador a lista fica ao lado
   da história; no celular ela abre sobre a história ao tocar no campo, e escolher
   a casa a fecha (Wilker, 24/12/2026: nada de ir e voltar); os combos ficam todos à
   vista, sem carrossel. CSS: `.cu-casa*` em scw-curiosidades.css, telas/curiosidades.css
   e telas/curiosidades-celular.css. */
const T = CURIOSIDADES.casas
const TEMA = Object.fromEntries(EDICOES.map((e) => [e.code, e]))

const Logo = ({ nome }) => {
  const logo = logoDaMarca(nome)
  return logo
    ? <img className="cu-casa__logo" src={logo} alt="" width="160" height="160" loading="lazy" decoding="async" />
    : <span className="cu-casa__logo scw-inicial" aria-hidden="true">{inicialDe(nome)}</span>
}

/* Celular: fileiras de duas fotos (três no tablet), todas inteiras e da mesma altura
   (a largura segue a proporção, --r). O que sobra vai para o começo, maior: a mais nova. */
const fileiras = (itens, por) => {
  const sobra = itens.length % por
  const cortes = sobra === 1 && por > 2 && itens.length > por ? [2, 2] : sobra ? [sobra] : []
  const saida = []
  let i = 0
  while (i < itens.length) { const n = cortes.shift() || por; saida.push(itens.slice(i, i + n)); i += n }
  return saida
}

function Combo({ x, ir, proporcao }) {
  return (
    <a href={`/edicoes/${x.code}`} onClick={ir(`/edicoes/${x.code}`)}>
      <span className="cu-casa__foto" data-tema={!x.foto || undefined}>
        {x.foto ? <FotoAcervo foto={x.foto} papel="palco" aoCarregar={proporcao} /> : <img src={TEMA[x.code].marca.logo} alt="" loading="lazy" decoding="async" />}
      </span>
      <span className="cu-casa__legenda">
        <b>{TEMA[x.code].tema}</b>
        <small>{TEMA[x.code].ano}{x.foto && TEMA[x.code].ilustrativa ? T.ilustrativa : ''}</small>
      </span>
    </a>
  )
}

function Historia({ marca, ir }) {
  const faixa = React.useRef(null)
  const itens = React.useMemo(() => historiaDaMarca(marca), [marca])
  const ig = instagramDaMarca(marca.nome)
  /* A moldura segue a proporção da foto: cortar esconderia itens do combo. */
  const celular = useMidia('(max-width: 900px)')
  const tablet = useMidia('(min-width: 640px)')
  const proporcao = (e) => { const { naturalWidth: w, naturalHeight: h } = e.currentTarget; if (w && h) e.currentTarget.closest(celular ? 'li' : '.cu-casa__foto').style.setProperty('--r', w / h) }
  return (
    <div className="cu-casa__historia">
      <div className="cu-casa__cabeca">
        <Logo nome={marca.nome} />
        <div>
          <h3 tabIndex={-1}>{marca.nome}</h3>
          <p>{T.edicoes(marca.n)}{ig && <a className="scw-ig" href={ig.href} target="_blank" rel="noopener noreferrer"><IconeSCW nome="instagram" tamanho={18} />{ig.arroba}</a>}</p>
        </div>
      </div>
      {celular ? (
        <div className="cu-casa__grade">
          {fileiras(itens, tablet ? 3 : 2).map((f) => <ul key={f[0].code}>{f.map((x) => <li key={x.code}><Combo x={x} ir={ir} proporcao={proporcao} /></li>)}</ul>)}
        </div>
      ) : <>
        <ul ref={faixa} className="scw-faixa cu-casa__faixa">{itens.map((x) => <li key={x.code}><Combo x={x} ir={ir} proporcao={proporcao} /></li>)}</ul>
        <ControleFaixa alvo={faixa} nome="combos" />
      </>}
    </div>
  )
}

export function AcheACasa({ marcas, inicial, ir }) {
  const [termo, setTermo] = React.useState('')
  const [nome, setNome] = React.useState(inicial)
  const achadas = React.useMemo(() => buscar(marcas, termo), [marcas, termo])
  const marca = marcas.find((m) => m.nome === nome) || marcas[0]
  const lista = React.useRef(null)
  const historia = React.useRef(null)
  const busca = React.useRef(null)
  const celular = useMidia('(max-width: 900px)')
  /* Só no celular a lista abre e fecha; no computador está sempre à vista (CSS). */
  const [aberta, setAberta] = React.useState(false)
  /* Busca nova começa da primeira página da lista. */
  React.useEffect(() => { lista.current.scrollLeft = 0; lista.current.parentElement.scrollTop = 0 }, [termo])
  const escolher = (m) => {
    setNome(m.nome)
    if (!aberta) return
    setAberta(false)
    setTermo('')
    requestAnimationFrame(() => historia.current.querySelector('h3').focus({ preventScroll: true }))
  }
  React.useEffect(() => {
    if (!aberta) return undefined
    /* No Safari, tocar num botão manda o foco ao <main>: isso não é sair da busca. */
    const fora = (e) => { if (e.target.tagName !== 'MAIN' && !busca.current.contains(e.target)) setAberta(false) }
    const tecla = (e) => { if (e.key === 'Escape') setAberta(false) }
    document.addEventListener('pointerdown', fora)
    document.addEventListener('focusin', fora)
    document.addEventListener('keydown', tecla)
    return () => { document.removeEventListener('pointerdown', fora); document.removeEventListener('focusin', fora); document.removeEventListener('keydown', tecla) }
  }, [aberta])
  return (
    <section id="marcas" className="scw-secao scw-secao--bege cu-casa" data-tela="" aria-labelledby="cu-casa-titulo">
      <div className="cu-casa__corpo" data-mo-fora>
        <div className="cu-casa__escolha">
          <TituloSecao id="cu-casa-titulo" desenho="loja">{T.titulo}</TituloSecao>
          <div ref={busca} className="cu-casa__busca" data-aberta={aberta || undefined}>
          <label htmlFor="cu-busca">{T.rotuloBusca}</label>
          <div className="cu-casa__campo">
            <input id="cu-busca" type="search" value={termo} placeholder={T.dica} autoComplete="off" onFocus={() => setAberta(true)} onChange={(e) => { setTermo(e.target.value); setAberta(true) }} />
            <button type="button" className="cu-casa__abre" aria-expanded={aberta} aria-controls="cu-casa-lista" aria-label={aberta ? T.fechar : T.abrir} onClick={() => setAberta(!aberta)}><IconeSCW nome={aberta ? 'fechar' : 'seta-direita'} tamanho={22} /></button>
          </div>
          <div id="cu-casa-lista" className="cu-casa__painel">
          <p className="scw-sr" aria-live="polite">{termo && T.contagem(achadas.length)}</p>
          {achadas.length === 0 && <p className="cu-casa__vazio">{T.vazio(termo)}</p>}
          <ul ref={lista} className={`${celular ? '' : 'scw-faixa '}cu-casa__lista`}>
            {achadas.map((m) => (
              <li key={m.nome}>
                <button type="button" aria-pressed={m.nome === marca.nome} onClick={() => escolher(m)}><Logo nome={m.nome} /><span>{m.nome}</span></button>
              </li>
            ))}
          </ul>
          {!celular && <ControleFaixa alvo={lista} nome="casas" />}
          </div>
          </div>
        </div>
        <div ref={historia} className="cu-casa__lado">
          <Historia key={marca.nome} marca={marca} ir={ir} />
        </div>
      </div>
    </section>
  )
}

export default AcheACasa
