/* HOME / "O festival". Oito telas, contando o rodapé da casca: abertura, como funciona, pódio da Cartoon,
   quem fez, temas e números, uma fala, portas com a F2. Texto: data/conteudo/textos/home.js. CSS: styles/paginas/home.css (prefixo pp-home-).
   Blocos do site usados sem mudança: Podio, CardGaleria, Casas, GradeCreditos e Dado. */
import React from 'react'
import '../../styles/scw-home.css'
import '../../styles/telas/home-a.css'
import '../../styles/telas/home-b.css'
import '../../styles/telas/home-celular.css'
import '../../styles/paginas/home.css'
import { ligarPassos } from '../../animacoes/passosLovers'
import { semEncaixe } from '../../hooks/semEncaixe'
import { useCelular, useHistoria } from './useHome'
import { GaleriaPremiados } from './secoes/GaleriaPremiados'
import { Abertura } from './secoes/Abertura'
import { PodioGaleria } from './secoes/PodioGaleria'
import { Casas } from '../../components/blocos/Casas'
import { GaleriaCard, useGalerias } from '../../components/GaleriaCard'
import { GradeCreditos } from '../../components/blocos/Creditos'
import { Dado } from '../../components/blocos/Dado'
import { FotoAcervo } from '../../components/FotoAcervo'
import IconeSCW from '../../components/IconeSCW'
import '../../../docs/manual-marca/scw-forma.js'
import { CARTOON_AWARDS } from '../../data/cartoonAwardsResults'
import { EDICAO_EM_DESTAQUE } from '../../data/resultadosEdicao'
import { CARTOON_PARTICIPANTES, logoCartoon } from '../../data/cartoonParticipantes'
import { CREDITOS_ULTIMA_EDICAO, fotosHome } from '../../data/imageLibrary'
import { FALAS } from '../../data/conteudo/participar'
import SWEET_COFFEE_HISTORY from '../../data/sweetCoffeeHistory'
import { editionMark } from '../../data/editionAssets'
import { CabecaDeSecao, Botao } from '../../components/pecas'
import { useFalaAoVivo } from '../../components/blocos/falaAoVivo'
import { home as T } from '../../data/conteudo/textos/home.js'
import capaFala from '../midia/home-fala.webp'
import marcaG from '../midia/home-porta-marca.webp'
import marcaP from '../midia/home-porta-marca-800.webp'
import marcaCel from '../midia/home-porta-marca-cel.webp'

const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const fora = { target: '_blank', rel: 'noopener noreferrer' }

/* -------------------------------------------------------- 2 · como funciona ---
   As quatro animações aprovadas em 24/12 (src/animacoes/passosLovers), agora na 2ª tela.
   Em toda tela (Wilker, 25/12: "motion na rolagem, com os textos acompanhando"; depois, no computador, "deve funcionar como
   funciona no mobile"): a tela prende e a rolagem passa de um passo ao outro, com o desenho grande e o texto junto; o botão
   chega com o último. */
function ComoFunciona({ ir }) {
  const lista = React.useRef(null)
  const [visto, setVisto] = React.useState(false)
  const trilho = useHistoria()
  React.useEffect(() => ligarPassos(lista.current, trilho), [trilho])
  React.useEffect(() => {
    const io = new IntersectionObserver((lista) => { const e = lista.at(-1); if (e.isIntersecting) { setVisto(true); io.disconnect() } }, { threshold: .2 })
    io.observe(lista.current); return () => io.disconnect()
  }, [])
  const C = T.comoFunciona
  const botao = <Botao icone="laco" destino="edicoes" href={C.botao.para} onClick={ir(C.botao.para)}>{C.botao.texto}</Botao>
  return (
    <section id="festival" className="pp-tela pp-home-como" data-tela="" data-logo={trilho ? 'menor' : undefined} data-trilho={trilho || undefined} data-fundo="choco" aria-labelledby="pp-home-como-tit">
      <div className="pp-home-pista"><div className="pp-home-preso">
      <CabecaDeSecao id="pp-home-como-tit" icone="combo" det="var(--scw-amarelo)" titulo={C.titulo} apoio={trilho ? undefined : C.apoio} acao={trilho ? undefined : botao} />
      <ol ref={lista} className="hm-caminho pp-home-passos" data-visto={visto || undefined}>
        {C.passos.map((p, i) => (
          <li key={p.id} className={`hm-caminho__passo is-${p.id}`} style={{ '--i': i }}>
            <div className="hm-caminho__foto" data-cena={p.id} role="img" aria-label={p.cena} />
            <div className="pp-home-passo__texto">
              <div className="hm-caminho__fio" aria-hidden="true"><span className="hm-caminho__marco"><IconeSCW nome={p.desenho} cor="#3D1308" cor2="#FEF0DD" tamanho={30} /></span></div>
              <h3>{i + 1}. {p.titulo}</h3>
              <p>{p.texto}</p>
              {trilho && i === C.passos.length - 1 && <div className="pp-home-passos__acao">{botao}</div>}
            </div>
          </li>
        ))}
      </ol>
      {trilho && <span className="pp-home-barra" aria-hidden="true" />}
      </div></div>
      {trilho && C.passos.slice(1).map((p, i) => <i key={p.id} data-marca="" aria-hidden="true" style={{ '--n': i + 1 }} />)}
    </section>
  )
}

/* ------------------------------------------------------- 3 · pódio da Cartoon ---
   No alto, de que edição se trata: a última, com a data, ao lado da logo dela (Wilker, 25/12). Obrigado no creme, pódio no roxo. O botão dos pódios mora na linha do nome da categoria. */
const LOGO_CARTOON = editionMark(EDICAO_EM_DESTAQUE)?.logo // nas duas telas da Cartoon ela troca a do menu (Wilker, 25/12)
const MELHOR_COMBO = CARTOON_AWARDS.cats.find((c) => c.nome === 'Melhor Combo')
function PodioCartoon({ ir }) {
  const celular = useCelular()
  const C = T.podio
  const [obrigado] = C.titulo.split(' ')
  const botao = <Botao icone="medalha" tom="amarelo" tamanho={celular ? 'padrao' : 'faixa'} href={C.botao.para} onClick={ir(C.botao.para)}>{C.botao.texto}</Botao>
  return (
    <section className="hm-ult pp-home-podio" data-marca={LOGO_CARTOON} aria-labelledby="pp-home-podio-tit">
      <div className="hm-ult__abre" data-tela="">
        <header className="hm-ult__topo">
          <div className="pp-home-podio__ultima">
            {celular && <img className="pp-home-podio__selo" src={LOGO_CARTOON} alt="" />}
            <p><b>{C.edicao}</b><span><IconeSCW nome="calendario" cor="currentColor" cor2="var(--scw-magenta)" /><time dateTime="2026-11-05/2026-11-15">{C.quando}</time></span></p>
          </div>
          <h2 id="pp-home-podio-tit" className="hm-ult__titulo" tabIndex={-1}>
            <span>{obrigado}</span>{' '}
            <img src="/images/awards-2026-2/sweet-lovers.webp" alt="Sweet Lovers" width="720" height="566" />
          </h2>
          <p className="pp-home-podio__apoio">{C.apoio}</p>
          <p className="pp-home-podio__edicao">{C.linha}</p>
          <a className="pp-link" href={C.link.para} onClick={ir(C.link.para)}>{C.link.texto}</a>
          {!celular && <p className="pp-home-podio__nota">{C.nota}</p>}
        </header>
        <div className="hm-ult__palco is-podio" data-parada="">
          {celular ? <PodioGaleria cat={MELHOR_COMBO} code={EDICAO_EM_DESTAQUE} /> : <GaleriaPremiados cats={CARTOON_AWARDS.cats} code={EDICAO_EM_DESTAQUE} acao={botao} />}
          {celular && <div className="pp-home-podio__pe">{botao}<p className="pp-home-podio__nota">{C.nota}</p></div>}
        </div>
      </div>
    </section>
  )
}

/* --------------------------------------------------------------- 4 · quem fez --- */
const CASAS = CARTOON_PARTICIPANTES.map((c) => ({ ...c, logo: logoCartoon(c.slug) }))
function QuemFez({ ir }) {
  const celular = useCelular()
  const C = T.quemFez
  return (
    <section className="pp-home-fez" data-tela="" data-marca={LOGO_CARTOON} data-fundo="roxo" aria-labelledby="pp-home-fez-tit">
      <div className="pp-home-fez__casas">
        <CabecaDeSecao id="pp-home-fez-tit" icone="coracao" cor="var(--scw-magenta)" det="var(--scw-amarelo)" titulo={C.titulo} />
        <Casas lista={CASAS} dica={C.casas.rotulo} />
        <Botao icone="loja" destino="curiosidades" href={C.botao.para} onClick={ir(C.botao.para)}>{C.botao.texto}</Botao>
      </div>
      <div data-parada=""><GradeCreditos creditos={CREDITOS_ULTIMA_EDICAO(C.creditos)} className="pp-home-fez__marcas" porte={celular ? 1.1 : 1.15} /></div>
    </section>
  )
}

/* ------------------------------------------------------- 5 · temas --- */
const EDICOES = [...SWEET_COFFEE_HISTORY.edicoes].reverse()
  .map((e) => ({ codigo: e.id, tema: String(e.tema || e.nome || '').replace(/^S&C\s*\/\s*/, ''), ano: String(e.id).slice(0, 4), marca: editionMark(e.id) }))
/* O selo faz o gesto dele e termina parado: no mouse e no foco; em tela de toque, ao entrar. */
const tocar = (a) => a.classList.add('is-tocando')
const GESTO = { onPointerEnter: (e) => { if (e.pointerType === 'mouse') tocar(e.currentTarget) }, onFocus: (e) => { if (e.currentTarget.matches(':focus-visible')) tocar(e.currentTarget) }, onAnimationEnd: (e) => e.currentTarget.classList.remove('is-tocando') }
function Temas({ ir }) {
  const celular = useCelular()
  const selos = React.useRef(null)
  React.useEffect(() => { // toque: cada selo faz o gesto uma vez, ao entrar na tela
    if (matchMedia('(hover: hover)').matches) return undefined
    const io = new IntersectionObserver((vistos) => vistos.forEach((v) => { if (v.isIntersecting) { tocar(v.target); io.unobserve(v.target) } }), { threshold: .6 })
    selos.current.querySelectorAll('a').forEach((a) => io.observe(a)); return () => io.disconnect()
  }, [celular])
  const C = T.temas
  const botao = <Botao icone="edicao" destino="edicoes" href={C.botao.para} onClick={ir(C.botao.para)}>{C.botao.texto}</Botao>
  return (
    <section className="pp-home-temas" data-tela="" data-fundo="creme" aria-labelledby="pp-home-temas-tit">
      <div className="pp-home-temas__selos">
        <CabecaDeSecao id="pp-home-temas-tit" tamanho="meia" icone="edicao" det="var(--scw-laranja)" titulo={C.titulo} />
        <ol ref={selos} className="hm-selos pp-home-selos">
          {(celular ? EDICOES.slice(0, 6) : EDICOES).map((e) => (
            <li key={e.codigo}>
              <a href={`/edicoes/${e.codigo}`} onClick={ir(`/edicoes/${e.codigo}`)} aria-label={C.leitor(e.tema, e.ano)} {...GESTO}>
                <span className="hm-selos__peca" aria-hidden="true">
                  <span className={`hm-selos__selo${e.marca.apresentacao.alto ? ' is-alto' : ''}`} style={{ '--e': e.marca.apresentacao.escala }}><FotoAcervo foto={{ src: e.marca.logo }} papel="miniatura" alt="" /></span>
                </span>
                <span className="hm-selos__tema">{e.tema}</span>
                <span className="hm-selos__ano">{e.ano}</span>
              </a>
            </li>
          ))}
          {!celular && (
            <li className="hm-selos__todas">
              <a href={C.botao.para} onClick={ir(C.botao.para)} className="ic-anima">
                <span className="hm-selos__peca" aria-hidden="true"><scw-forma cor="#FF4810" ondas="24" /><IconeSCW nome="seta-direita" cor="#3D1308" cor2="#FEF0DD" tamanho="34%" /></span>
                <span className="hm-selos__tema">{C.botao.texto}</span>
              </a>
            </li>
          )}
        </ol>
        {celular && <div className="pp-home-temas__acao">{botao}</div>}
      </div>
    </section>
  )
}

/* -------------------------------------------------- 6 · uma fala e os números ---
   Uma tela só (Wilker, 25/12: "juntar essas sessões"): quem viveu conta, e os números confirmam embaixo. */
const DESENHO = { combosSold: ['combo', '#FF4810'], revenue: ['moedas', '#FDBB1A'], participations: ['manga-confeitar', '#01AFCC'] }

const QUEM = FALAS.find((f) => f.slug === 'jolie-cafe-patisserie')
/* a fala em frases: [[primeira palavra, [palavra, …]], …] */
const FRASES = QUEM.texto.reduce((l, [, p], i, t) => { if (!i || /[.!?]$/.test(t[i - 1][1])) l.push([i, []]); l.at(-1)[1].push(p); return l }, [])
function Fala() {
  const N = T.numeros
  const C = T.fala
  const celular = useCelular()
  const video = React.useRef(null)
  const [estado, setEstado] = React.useState('capa') // capa | tocando | parado
  const [ouvida, setOuvida] = React.useState(false)
  const acompanha = estado !== 'capa' && !ouvida && !calmo() // a palavra dita ganha destaque só na primeira vez
  const dita = useFalaAoVivo(video, QUEM.texto, estado !== 'capa')
  const naVez = Math.max(0, FRASES.findLastIndex(([i]) => i <= dita)) // no celular aparece só a frase da vez
  const alternar = () => {
    if (estado === 'tocando') return video.current.pause()
    setEstado('tocando')
    video.current.play().catch(() => setEstado('capa'))
  }
  React.useEffect(() => { // saiu da tela: para de falar
    const v = video.current, io = new IntersectionObserver((lista) => { const e = lista.at(-1); if (!e.isIntersecting && !v.paused) v.pause() }, { threshold: .2 })
    io.observe(v); return () => io.disconnect()
  }, [])
  return (
    <section className="pp-home-fala" data-tela="" aria-labelledby="pp-home-fala-tit">
      <div className="pp-home-fala__cena" data-fundo="ciano" data-estado={estado}>
        <div className="pp-home-fala__video" onClick={alternar}>
          <video ref={video} src={QUEM.video} preload="none" playsInline aria-label={C.leitor} aria-describedby="pp-home-fala-inteira" width="720" height="720"
            onPlay={() => setEstado('tocando')} onPause={(e) => { if (!e.currentTarget.ended) setEstado('parado') }}
            onEnded={(e) => { e.currentTarget.load(); setOuvida(true); setEstado('capa') }} />
          <img className="pp-home-fala__capa" src={capaFala} alt="" width="720" height="720" loading="lazy" />
          {/* a janela: o vídeo aparece dentro da forma do selo, que se agita enquanto a pessoa fala */}
          <span className="pp-home-fala__janela" aria-hidden="true"><scw-forma janela="" reage="" ondas="40" cor="var(--scw-ciano)" class={estado === 'tocando' ? 'is-vivo' : undefined} /></span>
        </div>
        <figure className="pp-home-fala__quem">
          {/* parado, a frase; tocando, a fala inteira no mesmo lugar */}
          <blockquote>
            <h2 id="pp-home-fala-tit" className="pp-home-fala__tit">{C.titulo}</h2>
            <p id="pp-home-fala-inteira" className={`pp-home-fala__inteira${acompanha ? ' is-ao-vivo' : ''}`}>
              {FRASES.map(([i0, palavras], f) => (
                <span key={i0} className="pp-home-fala__frase" data-vez={f === naVez || undefined}>
                  {palavras.map((p, i) => <React.Fragment key={i}><i className={i0 + i <= dita ? 'is-dita' : undefined}>{p}</i>{' '}</React.Fragment>)}
                </span>
              ))}
            </p>
          </blockquote>
          <figcaption><img src={QUEM.logo} alt="" width="320" height="320" loading="lazy" /><span><b>{C.autor}</b>{C.casa}</span></figcaption>
          <Botao icone={estado === 'tocando' ? 'pausa' : 'play'} tom="choco" tamanho="abertura" onClick={alternar}>{C.botao[estado === 'capa' && celular ? 'curto' : estado]}</Botao>
        </figure>
      </div>
      <div className="pp-home-num" data-fundo="choco" data-mo-fora>
        <h3 className="pp-home-num__tit">{N.titulo}</h3>
        <ul>
          {N.lista.map((n, i) => (
            <Dado key={n.chave} className={`hm-gr__dado--${n.chave}`} ordem={i} icone={DESENHO[n.chave][0]} tinta="#FEF0DD" viva={DESENHO[n.chave][1]}
              antes={n.antes.trim()} inteiro={n.extenso} frase={n.mede} texto={<>{n.texto}{n.mais && <span> {n.mais}</span>}</>} />
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------ 7 · portas e a F2 ---
   Três portas encostadas, de margem a margem: em cima, a galeria de fotos reais de cada público (uma porta anda por
   vez); embaixo, a cor dele. */
const FOTOS = fotosHome('portas')
const PORTA = {
  casa: { icone: 'loja', fotos: FOTOS.casa },
  marca: {
    icone: 'megafone',
    fotos: [{
      src: marcaG,
      peca: <picture><source media="(max-width: 900px)" srcSet={marcaCel} /><img src={marcaG} srcSet={`${marcaP} 800w, ${marcaG} 1480w`} sizes="40vw" alt="Participantes do Sweet & Coffee Week abraçados no palco do festival" loading="lazy" decoding="async" style={{ objectPosition: '50% 0' }} /></picture>,
    }, ...FOTOS.empresa],
  },
  publico: { icone: 'instagram', fotos: FOTOS.lover },
}
function Portas({ ir }) {
  const C = T.portas
  const vai = (para) => (/^https?:/.test(para) ? fora : { onClick: ir(para) })
  const g = useGalerias(C.portas.length)
  return (
    <section className="pp-home-fim" data-tela="" data-fundo="bege" aria-labelledby="pp-home-fim-tit">
      <CabecaDeSecao id="pp-home-fim-tit" icone="pessoas" det="var(--scw-magenta)" titulo={C.titulo} />
      <ul {...g.grade} className="pp-home-portas">
        {C.portas.map((p, n) => {
          const { icone, fotos } = PORTA[p.id]
          return (
            <li key={p.id} className={`pp-home-porta is-${p.id}`} data-parada={p.id === 'publico' ? '' : undefined}>
              <div className="pp-home-porta__foto">
                <GaleriaCard pe fotos={fotos} vez={g.vez[n]} nome={`Fotos: ${p.titulo}`} />
                {n === C.portas.length - 1 && g.pausa}
              </div>
              <div className="pp-home-porta__fala">
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
                <div className="pp-home-porta__acoes">
                  <Botao icone={icone} tom="creme" href={p.botao.para} {...vai(p.botao.para)}>{p.botao.texto}</Botao>
                  {p.link && <a className="pp-link" href={p.link.para} {...vai(p.link.para)}>{p.link.texto}</a>}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
      <div className="pp-home-f2" data-mo-fora>
        <img src="/images/marcas/f2-experience-branca.svg" alt="" width="694" height="89" loading="lazy" />
        <p>{C.f2.texto}</p>
        <a href={C.f2.link.para} {...fora}>{C.f2.link.texto}<span className="scw-sr">, abre em nova aba</span></a>
      </div>
    </section>
  )
}

export function HomePage({ navigate }) {
  const ir = (rota) => (e) => { e.preventDefault(); navigate(rota) }
  const rolarPara = (id) => (e) => {
    e.preventDefault()
    const alvo = document.getElementById(id); if (!alvo) return
    semEncaixe()
    alvo.scrollIntoView({ behavior: calmo() ? 'auto' : 'smooth', block: 'start' })
    const tit = alvo.querySelector('h2'); tit.tabIndex = -1; tit.focus({ preventScroll: true })
  }
  return (
    <div className="hm pp-home" data-leitura="">
      <Abertura ir={ir} rolarPara={rolarPara} />
      <ComoFunciona ir={ir} />
      <PodioCartoon ir={ir} />
      <QuemFez ir={ir} />
      <Temas ir={ir} />
      <Fala />
      <Portas ir={ir} />
    </div>
  )
}
