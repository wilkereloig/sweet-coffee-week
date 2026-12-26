/* SWEET AWARDS (/sweet-awards e /sweet-awards/<código>), roxo: a galeria dos ganhadores (Wilker, 25/12/2026: "uma página fácil de
   entender e de ver os ganhadores das edições, com a galeria organizada, bonita, só isso. Não quero ilustração"; a ideia da página
   Edições é só dela).
   Escolhe-se a edição e tudo aparece, sem aba: primeiro a foto de cada casa que ficou em 1º, com as categorias que ela venceu (uma
   foto por casa, nunca a mesma foto repetida por categoria); depois 1º, 2º e 3º de cada categoria, com a logo das casas.
   Texto: data/conteudo/textos/awards.js. Dados: awardsData.js. Contas: consulta.js. CSS: styles/paginas/sweet-awards.css. */
import React from 'react'
import '../../styles/paginas/sweet-awards.css'
import { AWARDS_DADOS } from '../../data/handoff/awardsData'
import { ULTIMA_EDICAO } from '../../data/conteudo/home'
import { PODIOS } from '../../data/conteudo/sweetAwards'
import { fotoDoPodio, fotoEntregaLovers, logoDaMarca } from '../../data/imageLibrary'
import { EDICOES as ACERVO } from '../edicoes/acervo'
import { casasEmPrimeiro, edicaoDaRota, gruposDaEdicao } from './consulta'
import { BotaoEdicao, Edicoes, FolhaDasEdicoes } from './EscolherEdicao'
import { NomeDaCasa } from '../../components/blocos/Quadro'
import { inicialDe } from '../../components/blocos/inicial'
import { useMidia } from '../../components/blocos/useMidia'
import { semEncaixe } from '../../hooks/semEncaixe'
import IconeSCW from '../../components/IconeSCW'
import { Botao, CabecaDeSecao } from '../../components/pecas'
import { awards as T } from '../../data/conteudo/textos/awards.js'

const L = T.lovers
const CARTOON = '2026.2'
const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches
/* Dia, mês e ano nunca se separam na quebra: "05 a 15 de novembro de 2026" (awa-66). */
const junto = (periodo) => periodo.replace(/ (?=a \d|de \d{4})|(?<=\d a) |(?<=de) /g, '\u00a0')

/* As doze premiadas, da mais recente para a primeira. */
const PREMIADAS = AWARDS_DADOS.edicoes.map((e) => ({ ...e, ano: e.code.slice(0, 4), logo: ACERVO.find((x) => x.code === e.code).marca.logo })).reverse()
const ICONES = Object.fromEntries(Object.entries({ ...ULTIMA_EDICAO.categorias, ...PODIOS.categorias }).map(([nome, [, icone]]) => [nome, icone]))

/* "Melhor Combo, Bebida e Criatividade, Encantamento em Loja": as que começam por Melhor numa frase só. */
function porExtenso(categorias) {
  const melhores = categorias.filter((c) => c.startsWith('Melhor ')).map((c) => c.slice(7))
  const outras = categorias.filter((c) => !c.startsWith('Melhor ')).map((c) => c.replace(' em ', ' em\u00a0'))
  const todas = [...melhores.map((c, n) => (n ? c : `Melhor\u00a0${c}`)), ...outras]
  return todas.length > 1 ? `${todas.slice(0, -1).join(', ')} e ${todas.at(-1)}` : todas[0]
}

const temEmpate = (cats) => cats.some((c) => c.pod.some((p) => p.nomes.length > 1))

/* ------------------------------------------------------------ a galeria --- */
function Galeria({ casas, emPe, cedo }) {
  return (
    <ul className={`pp-awards-galeria${emPe ? ' is-em-pe' : ''}`} style={{ '--n': casas.length }}>
      {casas.map(({ marca, foto, pos, categorias }, n) => (
        <li key={`${pos || ''}${marca}`} data-parada={n === 3 ? '' : undefined}>
          <img src={foto.src} srcSet={foto.srcSet} sizes="(min-width: 901px) 32vw, 92vw" width="960" height={emPe ? 1200 : 768} alt={foto.alt} loading={cedo ? 'eager' : 'lazy'} decoding="async" />
          {pos && <p className={`pp-awards-lugar is-lugar-${pos}`}>{T.lugar(pos)}</p>}
          <h3><NomeDaCasa marca={marca} /></h3>
          {categorias && <p>{porExtenso(categorias)}</p>}
        </li>
      ))}
    </ul>
  )
}

/* ------------------------------------------- 1º, 2º e 3º por categoria --- */
const Logo = ({ marca }) => { const src = logoDaMarca(marca); return src ? <img src={src} alt="" width="160" height="160" loading="lazy" decoding="async" /> : <i className="scw-inicial" aria-hidden="true">{inicialDe(marca)}</i> }

function Colocacoes({ cats, mencao }) {
  return (
    <ul className="pp-awards-colocacoes" style={{ '--n': cats.length }}>
      {cats.map((c) => (
        <li key={c.nome}>
          <h3><IconeSCW nome={ICONES[c.nome] || 'medalha'} cor2="var(--scw-amarelo)" tamanho="30px" />{c.nome}</h3>
          <ol>{c.pod.flatMap((p) => p.nomes.map((marca) => <li key={marca} className={`is-lugar-${p.pos}`}><b>{p.pos}º</b><Logo marca={marca} /><span><NomeDaCasa marca={marca} /></span></li>))}</ol>
        </li>
      ))}
      {mencao && (
        <li className="pp-awards-mencao">
          <h3><IconeSCW nome="coracao" cor2="var(--scw-amarelo)" tamanho="30px" />{T.mencao(mencao.categoria)}</h3>
          <ul>{mencao.nomes.map((marca) => <li key={marca}><Logo marca={marca} /><span><NomeDaCasa marca={marca} /></span></li>)}</ul>
        </li>
      )}
    </ul>
  )
}

/* ------------------------------------------------------- Super Sweet Lovers --- */
function Lovers() {
  const E = L.encontro, f = fotoEntregaLovers
  return (
    <section id={L.ancora} className="pp-tela pp-awards-lovers" data-tela="" data-fundo="creme" aria-labelledby="aw-lovers-t">
      <div>
        <CabecaDeSecao id="aw-lovers-t" tamanho="tela" icone="pessoas" titulo={L.titulo.replace('Super Sweet Lovers', 'Super\u00a0Sweet\u00a0Lovers')} apoio={L.texto} />
        <ul>{L.pessoas.map(([nome]) => <li key={nome}>{nome}</li>)}</ul>
        <h3>{E.titulo}</h3>
        <p>{E.texto}</p>
      </div>
      <img src={f.src} srcSet={f.srcSet} sizes="(min-width: 901px) 60vw, 92vw" width={f.largura} height={f.altura} alt={E.alt} loading="lazy" decoding="async" />
    </section>
  )
}

/* ------------------------------------------------------------------ página --- */
export function HistoricoAwardsPage({ path = '/sweet-awards', navigate }) {
  const code = edicaoDaRota(path, PREMIADAS) || PREMIADAS[0].code
  const ed = PREMIADAS.find((e) => e.code === code)
  const cel = useMidia('(max-width: 900px)')
  const [folha, setFolha] = React.useState(false)
  const quemAbriu = React.useRef(null)
  const fechar = React.useCallback(() => { setFolha(false); quemAbriu.current?.focus({ preventScroll: true }) }, [])

  const grupos = gruposDaEdicao(ed.cats)
  const doisJuris = grupos.length > 1
  const foto = (categoria, marca) => fotoDoPodio(code, categoria, marca)
  const blocos = grupos.map(({ trilha, cats, ultimo }) => {
    /* Uma categoria só: o pódio inteiro vai para a galeria e não há o que listar embaixo. */
    const unica = cats.length === 1
    const qual = doisJuris ? trilha : 'edicao'
    return {
      trilha, cats, unica, ultimo,
      casas: unica ? cats[0].pod.flatMap((p) => p.nomes.map((marca) => ({ marca, pos: p.pos, foto: foto(cats[0].nome, marca) }))) : casasEmPrimeiro(cats).map((c) => ({ ...c, foto: foto(c.categoriaDaFoto, c.marca) })),
      titulo: unica ? (trilha === 'juri_tecnico' ? T.unicaDoJuri(cats[0].nome) : T.unica(cats[0].nome, ed.tema)) : qual === 'edicao' ? T.venceu.edicao(ed.tema) : T.venceu[qual],
      todos: T.todos[qual],
      nota: [T.decidiu[trilha], temEmpate(cats) && T.empate, code === CARTOON && T.ilustrativas].filter(Boolean).join(' '),
    }
  })

  const aoAlto = () => { semEncaixe(); scrollTo({ top: 0, behavior: calmo() ? 'instant' : 'smooth' }) }
  const ir = (c) => (e) => { e.preventDefault(); if (c !== code) navigate(`/sweet-awards/${c}`); if (scrollY > 4) aoAlto() }
  const abrir = (e) => { quemAbriu.current = e.currentTarget; setFolha(true) }
  React.useEffect(() => {
    if (location.hash !== `#${L.ancora}`) return undefined
    const t = setTimeout(() => { semEncaixe(); document.getElementById(L.ancora)?.scrollIntoView({ behavior: 'instant' }) }, 400)
    return () => clearTimeout(t)
  }, [path])

  /* No celular a barra da edição prende no alto e encolhe quando o título sai (Wilker, 26/12: "sempre disponível no mobile"). */
  const topo = React.useRef(null)
  const [presa, setPresa] = React.useState(false)
  React.useEffect(() => {
    if (!cel || !topo.current) return undefined
    const olho = new IntersectionObserver((e) => setPresa(!e.at(-1).isIntersecting))
    olho.observe(topo.current)
    return () => { olho.disconnect(); setPresa(false) }
  }, [cel])

  const titulo = <h1 id="aw-t" ref={cel ? topo : undefined}><span className="scw-sr">{T.leitorTitulo}</span><span aria-hidden="true">{T.partes.antes}<em>{T.partes.destaque}</em>{T.partes.depois}</span></h1>
  const pe = ({ nota, ultimo }) => (
    <footer className="pp-awards-pe">
      <p>{nota}</p>
      {ultimo && (
        <div>
          {!cel && <button type="button" className="pp-link" onClick={aoAlto}>{T.escolha.outra}</button>}
          <Botao icone="laco" destino="edicoes" href={T.historia.para(code)}>{T.historia.texto(ed.tema)}</Botao>
        </div>
      )}
    </footer>
  )

  return (
    <div className="scw-pg pp-awards" data-leitura="" data-mo-fora>
      {cel && titulo}
      {cel && <div className="pp-awards-barra"><div className={presa ? 'is-presa' : undefined}><BotaoEdicao edicao={ed} abrir={abrir} /></div></div>}
      {blocos.map((b, n) => (
        <React.Fragment key={b.trilha}>
          <section className={n ? 'pp-tela pp-awards-vence' : 'pp-tela pp-awards-vence pp-awards-abre'} data-tela="" data-fundo="roxo" aria-labelledby={n || cel ? `aw-${b.trilha}` : 'aw-t'}>
            {n === 0 && !cel && <>{titulo}<Edicoes edicoes={PREMIADAS} atual={code} ir={ir} /></>}
            <div key={code} className="pp-awards-troca">
              <header><h2 id={`aw-${b.trilha}`} aria-live={n ? undefined : 'polite'}>{b.titulo}</h2>{n === 0 && <p>{junto(ed.periodo)}</p>}</header>
              <Galeria casas={b.casas} emPe={code === CARTOON} cedo={n === 0} />
              {b.unica && pe(b)}
            </div>
          </section>
          {!b.unica && (
            <section className="pp-tela pp-awards-lista" data-tela="" data-fundo="roxo" aria-labelledby={`aw-${b.trilha}-todos`}>
              <h2 id={`aw-${b.trilha}-todos`}>{b.todos}</h2>
              <Colocacoes cats={b.cats} mencao={b.ultimo ? ed.mencao : null} />
              {pe(b)}
            </section>
          )}
        </React.Fragment>
      ))}
      {code === CARTOON && <Lovers />}
      {folha && <FolhaDasEdicoes edicoes={PREMIADAS} atual={code} ir={ir} fechar={fechar} />}
    </div>
  )
}
