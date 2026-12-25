/* Casas (a entrada do Guia): a pergunta e a busca, os tipos ou as ocasiões, as novas, a temporada do momento
   e os roteiros. Nada de "aberto agora": horário quem diz é a casa, no Google. */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { useMidia } from '../../../components/blocos/useMidia'
import { CardGaleria } from '../../../components/blocos/CardGaleria'
import { APP, INICIO as T, ROTEIRO, TIPO, TIPOS, OCASIOES, TEMPORADA } from '../../../data/conteudo/guiaApp'
import { temporadaDeHoje, diaMes, gravarFiltro, ir, km, link, semMovimento } from '../nucleo'
import { Acao, CartaoCasa, Caminho, Coracao, Ir, percurso, CHOCO, DET } from '../partes'
import { Cena } from '../Cena'
import { Lugar } from '../Lugar'

/** Celular: um card só; as casas passam sozinhas nele, e tocar na foto abre a da vez. */
function NovasNoCelular({ casas, lista, alternar }) {
  const itens = casas.map((c) => ({
    casa: c, src: c.fotos[0].mini, srcSet: `${c.fotos[0].mini} 600w, ${c.fotos[0].src} 1200w`, alt: c.fotos[0].alt,
    nome: c.nome, nota: `${c.tipo} · ${c.bairro}`, icone: <IconeSCW nome={TIPO[c.tipo].desenho} cor="#FEF0DD" cor2="#FDBB1A" tamanho={52} />,
  }))
  return <CardGaleria itens={itens} nome={T.novas} aoAbrir={(n) => ir('casa', { id: casas[n].id })} abrir={(x) => T.abrirCasa(x.nome)} acao={(x) => <Coracao key={x.casa.id} casa={x.casa} salva={lista.includes(x.casa.id)} alternar={alternar} />} />
}

/** Computador: quatro casas por vez, com setas. */
function Novas({ casas, total, lista, alternar }) {
  const largo = useMidia('(min-width: 600px)')
  const trilho = React.useRef(null)
  const [ponta, setPonta] = React.useState('inicio')
  const ler = () => { const t = trilho.current; setPonta(t.scrollLeft < 8 ? 'inicio' : t.scrollLeft > t.scrollWidth - t.clientWidth - 8 ? 'fim' : '') }
  const andar = (d) => trilho.current.scrollBy({ left: d * trilho.current.clientWidth, behavior: semMovimento() ? 'instant' : 'smooth' })
  return (
    <section className="gd-novas" aria-labelledby="gd-novas-t">
      <div className="gd-cab">
        <h2 id="gd-novas-t">{T.novas}</h2>
        <Ir tela="explorar" className="gd-lk">{APP.verTodas(total)}</Ir>
        <div className="gd-setas">
          <button type="button" aria-label={T.anterior} disabled={ponta === 'inicio'} onClick={() => andar(-1)}><IconeSCW nome="seta-esquerda" cor="currentColor" tamanho={22} /></button>
          <button type="button" aria-label={T.proxima} disabled={ponta === 'fim'} onClick={() => andar(1)}><IconeSCW nome="seta-direita" cor="currentColor" tamanho={22} /></button>
        </div>
      </div>
      {largo ? <ul ref={trilho} className="gd-trilho" onScroll={ler}>
        {casas.map((c) => <li key={c.id}><CartaoCasa casa={c} salva={lista.includes(c.id)} alternar={alternar} sizes="(min-width: 901px) 23vw, 46vw" /></li>)}
      </ul> : <NovasNoCelular casas={casas} lista={lista} alternar={alternar} />}
      <Acao tela="explorar" desenho="vitrine" className="gd-novas__todas">{APP.verTodas(total)}</Acao>
    </section>
  )
}

/** A pergunta do balcão, com dois jeitos de escolher: por tipo de casa (oito cenários) ou por ocasião (seis). O item aceso é o do
    cenário à vista; o mouse ou o foco num item traz o cenário dele; tocar ou arrastar o desenho passa ao seguinte.
    O jeito escolhido fica no endereço (`por=ocasiao`): quem volta de uma casa encontra a barra como deixou. */
const BALCAO = { pc: { lado: 0.715, vaga: 0.57 }, cel: {} }
const JEITOS = { tipo: { itens: TIPOS, nome: 'hoje', alt: T.cena, nav: T.tipos }, ocasiao: { itens: OCASIOES, nome: 'ocasiao', alt: T.cenaOcasiao, nav: T.ocasioes } }
const CORTINA = 760 // ms; o mesmo tempo de gd-cortina em scw-guia.css

/** A imagem parada do outro jeito, já decodificada: a cortina nunca abre sobre um vazio. */
const chamaFoto = (nome) => {
  const foto = new Image()
  foto.src = `/images/guia/app/${nome}-${window.matchMedia('(min-width: 901px)').matches ? 'pc' : 'cel'}${semMovimento() ? '-fim' : ''}.webp`
  return Promise.race([foto.decode().catch(() => {}), new Promise((r) => { setTimeout(r, 900) })])
}

function Abertura({ endereco }) {
  const doEndereco = endereco.q.get('por') === 'ocasiao' ? 'ocasiao' : 'tipo'
  const secao = React.useRef(null)
  const itens = React.useRef(null)
  const manda = { tipo: React.useRef(null), ocasiao: React.useRef(null) }
  const vista = React.useRef({ tipo: { i: 0, claro: false }, ocasiao: { i: 0, claro: true } })
  const mexeu = React.useRef(false)
  const [por, setPor] = React.useState(doEndereco) // o jeito marcado na chave
  const [cena, setCena] = React.useState(doEndereco) // o jeito da cena na frente
  const [montadas, setMontadas] = React.useState([doEndereco])
  const [saindo, setSaindo] = React.useState(null)
  const [agora, setAgora] = React.useState('')
  const naFrente = React.useRef(doEndereco)

  const mostra = React.useCallback(() => {
    const { i, claro } = vista.current[naFrente.current]
    secao.current?.toggleAttribute('data-claro', claro)
    ;[...itens.current?.children ?? []].forEach((a, j) => a.toggleAttribute('data-frente', j === i))
  }, [])
  const acende = (jeito, i, claro) => {
    vista.current[jeito] = { i, claro }
    if (jeito !== naFrente.current) return
    mostra()
    if (mexeu.current) { mexeu.current = false; setAgora(JEITOS[jeito].itens[i].id) } // o leitor de tela só ouve a troca que a pessoa pediu
  }

  const troca = React.useCallback((jeito) => {
    if (jeito === naFrente.current) return
    const de = naFrente.current
    naFrente.current = jeito
    setPor(jeito)
    chamaFoto(JEITOS[jeito].nome).then(() => {
      if (naFrente.current !== jeito) return
      setMontadas((m) => (m.includes(jeito) ? m : [...m, jeito]))
      setCena(jeito)
      setSaindo(semMovimento() ? null : de)
    })
  }, [])
  React.useEffect(() => { troca(doEndereco) }, [doEndereco, troca])
  React.useLayoutEffect(mostra, [por, mostra])
  React.useEffect(() => {
    if (!saindo) return undefined
    const k = setTimeout(() => setSaindo(null), CORTINA)
    return () => clearTimeout(k)
  }, [saindo, cena])

  const { itens: lista, nav } = JEITOS[por]
  return (
    <section ref={secao} className="gd-abre" aria-labelledby="gd-abre-t">
      {montadas.map((j) => (
        <div key={j} className={`gd-abre__cena${j === cena ? ` is-frente${saindo ? ` is-${j}` : ''}` : ''}`} hidden={j !== cena && j !== saindo}>
          <Cena nome={JEITOS[j].nome} alt={JEITOS[j].alt} pc={BALCAO.pc} cel={BALCAO.cel} aoPassar={(i, claro) => acende(j, i, claro)} comando={manda[j]} passar={{ rotulo: T.passar, ao: () => { mexeu.current = true } }} />
        </div>
      ))}
      <h1 id="gd-abre-t">{T.titulo}</h1>
      <Ir tela="explorar" params={{ foco: 1 }} className="gd-busca"><IconeSCW nome="busca" cor={CHOCO} cor2={DET} tamanho={24} /><span>{APP.buscar}</span></Ir>
      <div className="gd-escolha">
        <div className="gd-por" role="group" aria-label={T.por.rotulo} data-por={por}>
          {Object.keys(JEITOS).map((j) => (
            <button key={j} type="button" aria-pressed={por === j} onPointerEnter={() => chamaFoto(JEITOS[j].nome)}
              onClick={() => { troca(j); gravarFiltro(link('inicio', { por: j === 'tipo' ? '' : j })) }}>{T.por[j]}</button>
          ))}
        </div>
        <nav key={por} ref={itens} className={`gd-tipos gd-tipos--${por}`} aria-label={nav} onPointerLeave={() => manda[por].current?.(-1)} onBlur={() => manda[por].current?.(-1)}>
          {lista.map((t, i) => (
            <Ir key={t.id} tela="explorar" params={{ [por === 'tipo' ? 'tipo' : 'para']: t.id }} className="ic-anima" style={{ '--i': i }}
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') manda[por].current?.(i) }} onFocus={() => manda[por].current?.(i)}>
              <IconeSCW nome={t.desenho} cor="currentColor" cor2={DET} tamanho={34} />{t.id}
            </Ir>
          ))}
        </nav>
      </div>
      <p className="gd-sr" role="status">{agora}</p>
    </section>
  )
}

export default function Inicio({ dados, endereco, lista, alternar }) {
  const casa = (id) => dados.casas.find((c) => c.id === id)
  const temporada = temporadaDeHoje(dados.temporadas)
  return (
    <div className="gd-inicio">
      <Abertura endereco={endereco} />

      <Novas casas={dados.novas.map(casa)} total={dados.casas.length} lista={lista} alternar={alternar} />

      {temporada && (temporada.cena === undefined ? (
        <section className={`gd-temp gd-cor--${temporada.cor}`} aria-labelledby="gd-temp-t">
          <div className="gd-temp__txt">
            <h2 id="gd-temp-t">{temporada.nome}</h2>
            <p>{temporada.resumo}</p>
            <ul>{temporada.itens.slice(0, 3).map((i) => <li key={i.nome}><b>{i.nome}</b><span>{casa(i.casa).nome}</span>{i.ate && <span className="gd-temp__ate">{TEMPORADA.ate(diaMes(i.ate))}</span>}</li>)}</ul>
            <Acao tela="temporada" tipo="creme" desenho={temporada.desenho}>{T.verTemporada}</Acao>
          </div>
          <img src={temporada.foto.src} alt={temporada.foto.alt} loading="lazy" decoding="async" />
        </section>
      ) : (
        <section aria-labelledby="gd-temp-t">
          <Lugar so={temporada.cena} titulo={temporada.nome} titulo2="h2" id="gd-temp-t" className="gd-lugar--alto">
            <p>{temporada.resumo}</p>
            <Acao tela="temporada" tipo="creme" desenho={temporada.desenho}>{T.verTemporada}</Acao>
          </Lugar>
        </section>
      ))}

      <section className="gd-roteiros" aria-labelledby="gd-rot-t">
        <h2 id="gd-rot-t">{T.roteiros}</h2>
        <ul>{dados.roteiros.map((r) => {
          const paradas = r.casas.map(casa)
          return (
            <li key={r.id}>
              <Ir tela="roteiro" id={r.id}>
                <span className="gd-roteiros__fotos">{paradas.map((c) => <img key={c.id} src={c.fotos[0].mini} alt="" loading="lazy" decoding="async" />)}</span>
                <span className="gd-roteiros__txt">
                  <h3>{r.nome}</h3>
                  <p>{r.resumo}</p>
                  <Caminho casas={paradas} />
                  <small>{ROTEIRO.resumo(paradas.length, km(percurso(paradas)))}</small>
                </span>
              </Ir>
            </li>
          )
        })}</ul>
      </section>

      <section className="gd-prova" aria-labelledby="gd-prova-t">
        <h2 id="gd-prova-t">{T.prova.titulo}</h2>
        <p>{T.prova.texto}</p>
        <Acao tela="como-avaliamos" desenho="avaliacao">{T.prova.botao}</Acao>
      </section>
    </div>
  )
}
