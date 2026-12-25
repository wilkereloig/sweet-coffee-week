/* TENHO UMA CASA (/participar/casas). Cinco telas: a promessa · quem já participou responde às dúvidas ·
   os números junto do combinado · o caminho até o balcão · a última dúvida ao lado do registro. */
import React from 'react'
import IconeSCW from '../../components/IconeSCW'
import IconeSite from '../../components/IconeSite'
import { HeroiForma } from '../../components/blocos/HeroiForma'
import { Dado } from '../../components/blocos/Dado'
import { useMidia } from '../../components/blocos/useMidia'
import { irPara } from './comum'
import { FALAS } from '../../data/conteudo/participar'
import { Botao, CabecaDeSecao } from '../../components/pecas'
import { CenaDesenhada } from '../../components/blocos/CenaDesenhada'
import { casas } from '../../data/conteudo/textos/casas.js'
import '../../styles/scw-participar.css'
import '../../styles/telas/participar.css'
import '../../styles/telas/participar-celular.css'
import '../../styles/paginas/casas.css'

/* As duas equipes premiadas, com o centro dos rostos medido (cas-100): ninguém perde a testa no celular. */
const FOTOS = [
  { src: '/images/awards-entrega/06.jpg', alt: 'Equipe da Jolie Café Pâtisserie recebendo os prêmios do Sweet Awards do Sweet & Coffee Week', foco: [0.5, 0.42] },
  { src: '/images/awards-entrega/02.jpg', alt: 'Equipe d’O Maestro Café reunida com os prêmios do Sweet Awards do Sweet & Coffee Week', foco: [0.44, 0.35] },
]
/* No celular a logo fica em cima da foto: os rostos descem para baixo dela. */
const FOTOS_CEL = [{ ...FOTOS[0], foco: [0.5, 0.385] }, { ...FOTOS[1], foco: typeof innerHeight === 'number' && innerHeight < 600 ? [0.47, 0.38] : [0.56, 0.36] }]
const CHOCO = '#3D1308', CREME = '#FEF0DD', AMARELO = '#FDBB1A', MAGENTA = '#F10767', CIANO = '#01AFCC', LARANJA = '#FF4810', ROXO = '#4D257E'

/* ------------------------------------------------ quem já participou ---
   A dúvida é o título; quem responde é a casa. Tocou o vídeo, a fala inteira aparece e acompanha a voz.
   Computador: uma aberta por vez, com o vídeo ao lado. Celular: uma embaixo da outra; tocar abre no lugar. */
const COR = { 'jolie-cafe-patisserie': [AMARELO, CHOCO], 'mr-cupcake-confeitaria': [CIANO, CHOCO], 'o-maestro-cafe': [ROXO, CREME], 'casa-1190': [LARANJA, CHOCO], 'paneer-patisserie': [CHOCO, CREME] }
const LISTA = casas.falas.lista.map((l) => ({ ...FALAS.find((f) => f.slug === l.slug), ...l, cor: COR[l.slug] }))

function Video({ f, jaToca, aoTocar, aoTempo }) {
  const ref = React.useRef(null), [toca, setToca] = React.useState(false)
  const tocar = () => { setToca(true); aoTocar?.(); document.querySelectorAll('.pp-casas-video video').forEach((v) => v !== ref.current && v.pause()); ref.current.play().catch(() => {}) }
  React.useLayoutEffect(() => { if (jaToca) tocar() }, []) // eslint-disable-line react-hooks/exhaustive-deps
  React.useEffect(() => {
    if (!toca) return undefined
    let q; const anda = () => { if (ref.current && !ref.current.paused) aoTempo(ref.current.currentTime); q = requestAnimationFrame(anda) }
    anda(); return () => cancelAnimationFrame(q)
  }, [toca, aoTempo])
  return (
    <figure className="pp-casas-video">
      <video ref={ref} src={f.video} poster={f.capa} preload="none" playsInline controls={toca} onEnded={() => aoTempo(Infinity)} aria-label={casas.falas.leitor.video(f.pessoa, f.marca)} />
      {!toca && <Botao icone="play" tom="creme" onClick={tocar} aria-label={`${casas.falas.botao.texto}: ${f.pessoa}, ${f.marca}`}>{casas.falas.botao.texto}</Botao>}
    </figure>
  )
}

function Fala({ f, aberta, celular, abrir, parada }) {
  const [t, setT] = React.useState(-1), [tocou, setTocou] = React.useState(false)
  const dita = f.texto.findLastIndex(([s]) => s <= t)
  /* Só avança: a fala acompanha a voz no primeiro play; depois fica inteira acesa. */
  const tempo = React.useCallback((s) => setT((a) => (f.texto.findLastIndex(([x]) => x <= s) > f.texto.findLastIndex(([x]) => x <= a) ? s : a)), [f])
  const comeu = React.useRef(aberta) // a que já nasce aberta espera o botão; as outras, no celular, tocam ao abrir
  React.useEffect(() => { if (!aberta) { setT(-1); setTocou(false) } }, [aberta])
  /* Celular: ao tocar, o card sobe para o alto da tela e a fala acompanha a voz logo embaixo do vídeo, sem ficar atrás da barra. */
  const caixa = React.useRef(null)
  React.useEffect(() => {
    if (!tocou || !celular) return undefined
    const q = setTimeout(() => scrollTo({ top: caixa.current.getBoundingClientRect().top + scrollY - 8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }), 260)
    return () => clearTimeout(q)
  }, [tocou, celular])
  return (
    <li ref={caixa} className={aberta ? 'is-aberta' : undefined} data-parada={parada || (tocou && celular) ? '' : undefined} data-tocou={tocou ? '' : undefined} style={{ '--cor': f.cor[0], '--tinta': f.cor[1] }}>
      <h3>
        <button type="button" aria-expanded={aberta} aria-controls={`fala-${f.slug}`} onClick={() => abrir(f.slug)}>
          {!aberta && celular && <span className="pp-casas-capa"><img src={f.capa} alt="" loading="lazy" /><IconeSite nome="play" tamanho={22} /></span>}
          <span className="pp-casas-pergunta">{f.pergunta}</span>
          {!aberta && <span className="pp-casas-trecho">{f.trecho}</span>}
          {!aberta && celular && <span className="pp-casas-assina">{f.marca}</span>}
          {!aberta && !celular && <IconeSite nome="mais" tamanho={24} />}
        </button>
      </h3>
      {aberta && (
        <div id={`fala-${f.slug}`} className="pp-casas-resposta">
          <Video f={f} jaToca={celular && !comeu.current} aoTocar={() => setTocou(true)} aoTempo={tempo} />
          <blockquote>
            {tocou
              ? <p className="pp-casas-fala">{f.texto.map(([s, p], i) => <span key={`${s}-${i}`} data-dita={i <= dita ? '' : undefined}>{p} </span>)}</p>
              : <p className="pp-casas-destaque" data-curto={f.trecho.length < 34 ? '' : undefined}>{f.trecho}</p>}
            {(!tocou || celular) && f.slug === 'mr-cupcake-confeitaria' && <p className="pp-casas-fato">{casas.falas.fato}</p>}
            <footer><img src={f.logo} alt="" /><span><b>{f.pessoa}</b>{f.marca}</span></footer>
          </blockquote>
        </div>
      )}
    </li>
  )
}

function Falas({ celular }) {
  const T = casas.falas
  const [abertas, setAbertas] = React.useState([LISTA[0].slug])
  const abrir = (s) => setAbertas((a) => (celular ? (a.includes(s) ? a.filter((x) => x !== s) : [...a, s]) : [s]))
  React.useEffect(() => { if (!celular) setAbertas((a) => a.slice(-1)) }, [celular])
  return (
    <section data-tela="" data-mo-fora="" className="pp-tela pp-casas-falas" data-fundo="creme" aria-labelledby="casas-falas">
      <CabecaDeSecao id="casas-falas" icone="depoimento" titulo={T.titulo} />
      <ol aria-label={T.leitor.lista}>
        {LISTA.map((f, i) => <Fala key={f.slug} f={f} parada={i === 1} celular={celular} aberta={abertas.includes(f.slug)} abrir={abrir} />)}
      </ol>
    </section>
  )
}

/* ------------------------------------------- números e combinado --- */
const DADO = { revenue: 'moedas', avaliacoes: 'avaliacao', notaMedia: 'estrela' }
/* Título dos números e das duas listas: o de textos/casas.js falava das listas e ficava em cima dos números. */
const TITULO_NUMEROS = 'O que a cidade leva até as\u00a0casas.', TITULO_LADO = ['O que fica com você', 'O que fica com o\u00a0festival']
const LADO = [['combo', 'pessoas', 'instagram'], ['megafone', 'tema', 'documento']]
function Combinado() {
  const T = casas.combinado
  return (
    <section data-tela="" data-mo-fora="" className="pp-casas-combinado" data-fundo="choco" aria-labelledby="casas-combinado">
      <div className="pp-casas-numeros">
        <CabecaDeSecao id="casas-combinado" titulo={TITULO_NUMEROS} tamanho="meia" />
        <ul>
          {T.numeros.map((n, i) => <Dado key={n.chave} ordem={i} icone={DADO[n.chave]} tinta={CREME} viva={AMARELO} antes={n.antes} inteiro={n.valor} frase={n.mede} texto={n.ressalva ? `${n.texto} ${n.ressalva[0].toUpperCase()}${n.ressalva.slice(1)}.` : n.texto} />)}
        </ul>
      </div>
      {T.listas.map((l, i) => (
        <div key={l.titulo} className="pp-casas-lado" data-parada={i ? undefined : ''} data-fundo={i ? 'creme' : 'amarelo'}>
          <h3>{TITULO_LADO[i]}</h3>
          <ul>{l.itens.map((t, k) => <li key={t}><IconeSCW nome={LADO[i][k]} cor={CHOCO} cor2={i ? CIANO : MAGENTA} tamanho="100%" /><span>{t}</span></li>)}</ul>
          {i === 1 && <p>{T.percurso}</p>}
        </div>
      ))}
    </section>
  )
}

/* -------------------------------------------------- os quatro passos ---
   A cena avisa onde cada momento fica no balcão e quando acende; a legenda obedece. */
const PADRAO = { passo: 3, livre: .235, legenda: { y0: .797 }, modo: 'lado', passos: [[0, .175], [.175, .456], [.456, .667], [.667, 1]].map(([x0, x1]) => ({ x0, x1 })) }
const PASSO = [1, 2, 3, 4].map((passo) => ({ passo })) // celular: um momento da cena por passo
function Passos({ celular }) {
  const T = casas.passos
  const [b, setB] = React.useState(PADRAO)
  const botao = <Botao icone="loja" tom="amarelo" href={T.botao.para}>{T.botao.texto}</Botao>
  if (celular) {
    return (
      <section id={T.ancora} data-tela="" data-mo-fora="" className="pp-casas-passos is-pilha" data-fundo="creme" aria-labelledby="casas-passos">
        {T.lista.map((p, i) => (
          <article key={p.titulo} data-parada="">
            {i === 0 && <CabecaDeSecao id="casas-passos" titulo={T.titulo} />}
            <div className="pp-casas-quadro"><CenaDesenhada nome="balcao" params={PASSO[i]} titulo={i === 0 ? T.leitor : ''} /></div>
            <div className="pp-casas-legenda"><h3>{p.titulo}</h3><p>{p.texto}</p>{i === 3 && botao}</div>
          </article>
        ))}
      </section>
    )
  }
  return (
    <section id={T.ancora} data-tela="" data-mo-fora="" className="pp-tela pp-casas-passos" data-fundo="ciano" aria-labelledby="casas-passos" data-modo={b.modo} style={{ '--y0': b.legenda.y0, '--livre': b.livre }}>
      <CenaDesenhada nome="balcao" titulo={T.leitor} onAviso={setB} />
      <CabecaDeSecao id="casas-passos" icone="trajeto" titulo={T.titulo} acao={botao} />
      <ol className="pp-casas-legendas">
        {T.lista.map((p, i) => (
          <li key={p.titulo} data-acesa={i <= b.passo ? '' : undefined} data-agora={i === b.passo ? '' : undefined} style={{ '--x0': b.passos[i].x0, '--x1': b.passos[i].x1 }}>
            <h3>{p.titulo}</h3><p>{p.texto}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* ------------------------------------------------ dúvidas e registro --- */
function Perguntas() {
  const T = casas.perguntas
  const [aberta, setAberta] = React.useState(T.lista.find((p) => p.aberta).id)
  return (
    <div className="pp-casas-duvidas">
      <CabecaDeSecao id="casas-duvidas" icone="duvidas" titulo={T.titulo} />
      <ul>
        {T.lista.map((p) => (
          <li key={p.id} data-aberta={p.id === aberta ? '' : undefined}>
            <h3><button type="button" aria-expanded={p.id === aberta} aria-controls={`r-${p.id}`} onClick={() => setAberta(p.id === aberta ? null : p.id)}><span>{p.p}</span><IconeSite nome="mais" tamanho={26} /></button></h3>
            <div id={`r-${p.id}`} className="pp-casas-dobra" inert={p.id === aberta ? undefined : ''}><div><p>{p.r}</p></div></div>
          </li>
        ))}
      </ul>
      <a className="pp-link" href={T.todas.para}>{T.todas.texto}</a>
    </div>
  )
}
function Registro() {
  const T = casas.registro
  return (
    <div className="pp-casas-registro" data-fundo="ciano" data-parada="">
      <CabecaDeSecao icone="lapis" titulo={T.titulo.replace('o formulário', 'o\u00a0formulário')} tamanho="meia" />
      <ul>
        {T.pede.map((p, i) => { const [quem, oque] = p.replace(/\.$/, '').split(': '); return <li key={p}><IconeSCW nome={i ? 'loja' : 'usuario'} cor={CHOCO} cor2={CREME} tamanho="100%" /><p><b>{quem}</b>{oque}</p></li> })}
      </ul>
      <p className="pp-casas-promessa">{T.texto}</p>
      <Botao icone="loja" tamanho="abertura" tom="amarelo" href={T.botao.para}>{T.botao.texto}</Botao>
      <p className="pp-casas-troca">{T.troca.texto} <a className="pp-link" href={T.troca.link.para}>{T.troca.link.texto}</a></p>
    </div>
  )
}

export default function Casas() {
  const T = casas.abertura, celular = useMidia('(max-width: 900px)')
  return (
    <div className="scw-pg scw-pg--participar qp-casas pp-casas" data-leitura="">
      <HeroiForma
        id="casas-titulo"
        recorte=".scw-abre__forma"
        fotos={celular ? FOTOS_CEL : FOTOS}
        titulo={<>{T.partes.antes}<em className="scw-abre__enfase">{T.partes.destaque}</em>{T.partes.depois}</>}
        lead={T.apoio}
        acoes={<>
          <Botao icone="loja" tamanho="abertura" tom="amarelo" href={T.botao.para}>{T.botao.texto}</Botao>
          <Botao icone="trajeto" tamanho="abertura" tom="creme" href={T.link.para} onClick={irPara('passos')}>{T.link.texto}</Botao>
        </>}
      />
      <Falas celular={celular} />
      <Combinado />
      <Passos celular={celular} />
      <section data-tela="" data-mo-fora="" className="pp-casas-fim" data-fundo="creme" aria-labelledby="casas-duvidas">
        <Perguntas /><Registro />
      </section>
    </div>
  )
}
