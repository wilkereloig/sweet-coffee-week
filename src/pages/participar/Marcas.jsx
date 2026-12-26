/* QUERO PATROCINAR (/participar/marcas). Cinco telas para levar ao chefe em três minutos:
   quem vê, onde a marca entra, quem já fez, e a conversa. Todo card de foto é galeria com a barrinha embaixo (Wilker,
   25/12/2026), com as edições mais recentes na frente; a única ilustração é o bilhete do envio. */
import React from 'react'
import IconeSCW from '../../components/IconeSCW'
import { AberturaLarga } from '../../components/blocos/AberturaLarga'
import { GradeCreditos } from '../../components/blocos/Creditos'
import { GaleriaCard, useGalerias } from '../../components/GaleriaCard'
import { CREDITOS_ULTIMA_EDICAO, fotosQueroParticipar } from '../../data/imageLibrary'
import { useCiclo } from '../../hooks/useCiclo'
import { irPara } from './comum'
import { usePropostaApoio } from '../apoiar/usePropostaApoio'
import { SEGMENTOS, INTERESSES } from '../../lib/supportInterest'
import { CabecaDeSecao, Botao, Campo, CampoTexto, Escolha, Aviso, Estado, Pausa } from '../../components/pecas'
import { marcas as T } from '../../data/conteudo/textos/marcas.js'
import capaReel from '../midia/marcas-reel.webp' /* quadro do próprio reel (1,7 s), com a logo na tela */
import '../../styles/paginas/marcas.css'

/* A lista de fotos fica aqui; as dos casos, em imageLibrary.js. A da UnP também aparece no apoio da edição 2019.1, em
   Edições: é a única do acervo. Primeiro a edição mais recente; foto nova = mais um item na lista. */
const FOTO = {
  abertura: { src: '/images/momentos/10.jpg', alt: 'Participantes comemoram no palco do Sweet & Coffee Week. No telão, a marca do festival e a do Sebrae.' },
  onde: {
    digital: [
      { video: '/videos/onde-aparece/reel.mp4', src: capaReel, l: 432, a: 768, alt: 'Reel do festival em que Eline Eulália apresenta o Sicredi, patrocinador da edição Cartoon, com a logo na tela' },
      { src: '/images/onde-aparece/cartoon-mapa-sicredi.webp', position: '50% 0%', alt: 'Mapa da edição Cartoon no celular: a agência do Sicredi com a logo no desenho e a ficha do patrocinador aberta. Imagem ilustrativa' },
      { src: '/images/onde-aparece/cartoon-post-premiacao.webp', position: '50% 0%', alt: 'Post do Sweet Awards da Cartoon no celular: Sicredi apresenta os vencedores de Melhor Combo. Imagem ilustrativa' },
      { src: '/images/onde-aparece/cartoon-campanha-sicredi.webp', position: '50% 0%', alt: 'Campanha do Sicredi no site da edição Cartoon, no celular: sua história pode ganhar um par de vouchers. Imagem ilustrativa' },
      { src: '/images/onde-aparece/cartoon-site-sicredi.webp', position: '50% 0%', alt: 'Abertura do site da edição Cartoon no celular, com a faixa do Sicredi como patrocinador. Imagem ilustrativa' },
    ],
    casas: [
      { src: '/images/onde-aparece/display-cartoon-avaliar.webp', position: '62% 78%', alt: 'Display da edição Cartoon numa mesa de café, com as logos dos parceiros no pé. Imagem ilustrativa' },
      { src: '/images/onde-aparece/adesivo-cartoon-porta.webp', position: '50% 58%', alt: 'Cartaz da edição Cartoon colado na porta de vidro de uma casa. Imagem ilustrativa' },
      { src: '/images/onde-aparece/display-cartoon-combo.webp', position: '30% 72%', alt: 'Display da edição Cartoon com o combo da Adocee Doceria, ao lado do croissant e do milk-shake. Imagem ilustrativa' },
      { src: '/images/onde-aparece/display-lovers.webp', position: '70% 72%', alt: 'Display da edição Lovers com o combo da Just Food&Coffee, ao lado do salgado e da bebida. Imagem ilustrativa' },
      { src: '/images/onde-aparece/placa-lovers.webp', position: '40% 34%', alt: 'Placa redonda da edição Lovers na parede da entrada de uma casa. Imagem ilustrativa' },
    ],
    relacionamento: [
      { src: '/images/onde-aparece/press-kit-cartoon-completo.webp', position: '50% 72%', alt: 'Press kit da edição Cartoon: sacola amarela, pote de vidro com doces da Docinhos da Lalá e foto polaroide. Imagem ilustrativa' },
      { src: '/images/onde-aparece/press-kit-cartoon-pote.webp', position: '50% 60%', alt: 'Pote de vidro Sweet Lovers do press kit da Cartoon, cheio de brigadeiros da Docinhos da Lalá. Imagem ilustrativa' },
      { src: '/images/onde-aparece/lovers-mapa-impresso.webp', position: '50% 50%', alt: 'Mapa impresso da edição Lovers, a Rota da Doçura, aberto com os espaços dos carimbos e dobrado. Imagem ilustrativa' },
      { src: '/images/onde-aparece/lovers-caderneta.webp', position: '50% 45%', alt: 'Caderneta Sweet Notes, brinde da edição Lovers. Imagem ilustrativa' },
    ],
    awards: [
      { src: '/images/onde-aparece/parede-sweet-awards.webp', position: '50% 55%', alt: 'Parede de uma doceria com as placas do Sweet Awards da edição Cartoon na moldura, com o 1º lugar em Melhor Combo da casa Marlon Vinicius em destaque. Imagem ilustrativa' },
      { src: '/images/awards-entrega/05.jpg', position: '50% 34%', alt: 'Entrega das placas do Sweet Awards numa casa premiada' },
    ],
  },
  casos: {
    ...fotosQueroParticipar('casos'),
    2019.1: [
      { src: '/images/marcas-edicoes/2019.1-lancamento-unp.jpg', position: '78% 50%', alt: 'Eline Eulália Santos no palco do lançamento de 2019, com a marca da UnP no telão e no púlpito' },
      ...fotosQueroParticipar('casos')['2019.1'],
    ],
  },
  proposta: { src: '/images/imprensa/01.jpg', l: 1254, a: 1254, alt: 'Wow Cookies num estúdio de TV, na cobertura de imprensa do Sweet & Coffee Week' },
}
const descer = (para) => ({ href: para, onClick: irPara(para.slice(1)) })

/* 1 · abertura (blocos/AberturaLarga). O giro põe as duas cristas do meio sobre as duas marcas do telão. */
const CRISTA = Math.PI / 40
function Abertura() {
  const A = T.abertura
  return (
    <AberturaLarga id="marcas-titulo" partes={A.partes} apoio={A.apoio} foto={FOTO.abertura} giro={CRISTA}
      acoes={<>
        <Botao icone="envelope" tamanho="abertura" {...descer(A.botao.para)}>{A.botao.texto}</Botao>
        <a className="pp-link" {...descer(A.link.para)}>{A.link.texto}</a>
      </>} />
  )
}

/* ------------------------------------------------------------- 2 · números ---
   Três linhas grandes, na ordem do título: vê, prova, compra. A frase cola no número; a ressalva vai junto. */
const DESENHO = { igViewsPerfil: ['instagram', '#F10767'], combosSold: ['combo', '#FF4810'], revenue: ['moedas', '#01AFCC'] }
const negrito = (frase) => frase.split(/(\d[\d.]*)/).map((p, i) => (i % 2 ? <strong key={i}>{p}</strong> : p))
function Numeros() {
  const N = T.numeros
  return (
    <section data-tela="" className="pp-tela pp-marcas-num" data-fundo="amarelo" aria-labelledby="marcas-num">
      <CabecaDeSecao id="marcas-num" icone="alcance" titulo={N.titulo} />
      <ul className="pp-marcas-num__lista">
        {N.lista.map((n) => (
          <li key={n.chave}>
            <span className="pp-marcas-num__ic" aria-hidden="true"><IconeSCW nome={DESENHO[n.chave][0]} cor="#3D1308" cor2={DESENHO[n.chave][1]} tamanho="100%" /></span>
            <p>
              <span className="pp-marcas-num__valor"><small>{n.antes}</small>{n.extenso}</span>
              <span className="pp-marcas-num__diz"><strong>{n.mede}</strong> <span>{n.texto}{n.ressalva && <> {n.ressalva[0].toUpperCase() + n.ressalva.slice(1)}.</>}</span></span>
            </p>
          </li>
        ))}
      </ul>
      <p className="pp-marcas-num__cartoon" data-fundo="choco">
        <img src="/images/marcas-edicoes/2026.2/selo/selo-cartoon-480.webp" alt="" loading="lazy" />
        <span>{negrito(N.linha)}</span>
      </p>
    </section>
  )
}

/* `data-parada` (celular): duas frentes ou dois casos por vez, sem cortar nenhum no meio. */
/* ------------------------------------------------------- 3 · do feed ao balcão ---
   Quatro peças que existiram, inteiras e na mesma altura, uma por frente. Tudo à vista, sem aba. */
function Reel({ foto }) {
  const { ref, pausado, reduzido, alternar, parado } = useCiclo(0)
  const video = React.useRef(null)
  React.useEffect(() => { const v = video.current; if (!v) return; if (parado) v.pause(); else v.play().catch(() => {}) }, [parado])
  return (
    <span ref={ref} className="pp-marcas-onde__reel">
      <video ref={video} src={foto.video} poster={foto.src} width={foto.l} height={foto.a} muted loop playsInline preload="none" aria-label={foto.alt} />
      {!reduzido && <Pausa pausado={pausado} aoTrocar={alternar} oQue="o reel" />}
    </span>
  )
}
function Onde() {
  const O = T.onde
  const g = useGalerias(O.frentes.length)
  return (
    <section id={O.ancora} data-tela="" className="pp-tela pp-marcas-onde" data-fundo="creme" aria-labelledby="marcas-onde">
      <CabecaDeSecao id="marcas-onde" icone="megafone" titulo={O.titulo} />
      <ul {...g.grade} className="pp-marcas-onde__lista">
        {O.frentes.map((f, n) => {
          const fotos = FOTO.onde[f.id].map((x) => (x.video ? { ...x, peca: <Reel foto={x} /> } : x))
          return (
            <li key={f.id} data-frente={f.id} data-parada={n === 2 ? '' : undefined}>
              <div className="pp-marcas-onde__foto">
                <GaleriaCard pe fotos={fotos} vez={g.vez[n]} nome={`Fotos: ${f.titulo}`} />
                {n === O.frentes.length - 1 && g.pausa}
              </div>
              <div>
                <h3>{f.titulo}</h3>
                <p>{f.entra}</p>
                <p className="pp-marcas-onde__itens">{f.itens.map((i, n) => (n ? i[0].toLowerCase() + i.slice(1) : i)).join(', ')}.</p>
              </div>
            </li>
          )
        })}
      </ul>
      <p className="pp-marcas-onde__nota" data-mo-fora="">{O.nota}</p>{/* rente ao pé: a entrada animada não a via */}
    </section>
  )
}

/* --------------------------------------------------------------- 4 · casos ---
   Quatro casos com nome, ano e foto. No pé, a última edição em fundo branco, com as logos soltas. */
function Casos() {
  const C = T.casos
  const creditos = CREDITOS_ULTIMA_EDICAO(C.ultima.creditos).filter((c) => c.rotulo)
  const g = useGalerias(C.lista.length)
  return (
    <section data-tela="" className="pp-tela pp-marcas-casos" data-fundo="bege" aria-labelledby="marcas-casos">
      <CabecaDeSecao id="marcas-casos" icone="apoiador" titulo={C.titulo} />
      <ul {...g.grade} className="pp-marcas-casos__lista">
        {C.lista.map((c, n) => {
          return (
            <li key={c.edicao} data-edicao={c.edicao} data-parada={n === 2 ? '' : undefined}>
              <div className="pp-marcas-casos__foto">
                <GaleriaCard pe fotos={FOTO.casos[c.edicao]} vez={g.vez[n]} nome={`Fotos: ${c.marca}`} />
                {n === C.lista.length - 1 && g.pausa}
              </div>
              <div>
                <p className="pp-marcas-casos__quem"><strong>{c.marca}</strong> {c.edicao.slice(0, 4)}</p>
                <h3>{c.titulo}</h3>
                <p>{c.texto}</p>
              </div>
            </li>
          )
        })}
      </ul>
      <p className="pp-marcas-casos__acao"><Botao icone="envelope" {...descer(C.botao.para)}>{C.botao.texto}</Botao></p>
      <div className="pp-marcas-casos__ultima" data-parada="">
        <div>
          <h3>{C.ultima.titulo}</h3>
          <p>{C.ultima.edicao}</p>
        </div>
        <GradeCreditos creditos={creditos} porte={1.2} />
      </div>
    </section>
  )
}

/* ------------------------------------------------------------ 5 · proposta ---
   O contrato de envio é o de hoje (usePropostaApoio). O erro usa o texto da página. */
function Proposta() {
  const P = T.proposta
  const K = P.campos
  const { form, errors, sending, state, onChange, onSubmit, recomecar } = usePropostaApoio()
  const raiz = React.useRef(null)
  const enviado = state === 'success'
  const de = (chave) => ({ id: `marcas-${chave}`, name: chave, rotulo: K[chave].rotulo, value: form[chave], onChange: onChange(chave), erro: errors[chave] && (K[chave].erro || errors[chave]) })
  /* Faltou contato: os dois campos acendem e a frase de apoio vira o aviso dos dois. */
  const contato = { 'aria-describedby': 'marcas-contato', 'aria-required': undefined, ...(errors.contato && { 'aria-invalid': 'true' }) }
  /* O formulário deu lugar ao bilhete: a tela volta ao começo da seção, com a confirmação à vista. */
  React.useEffect(() => { if (enviado) raiz.current?.scrollIntoView({ block: 'start', behavior: 'instant' }) }, [enviado])
  const deNovo = () => { recomecar(); requestAnimationFrame(() => { raiz.current?.scrollIntoView({ block: 'start', behavior: 'instant' }); document.getElementById('marcas-nome')?.focus({ preventScroll: true }) }) }
  return (
    <section ref={raiz} id={P.ancora} data-tela="" data-mo-fora="" className="pp-tela pp-marcas-prop" data-fundo="amarelo" data-enviado={enviado || undefined} aria-labelledby="marcas-proposta">
      {enviado ? (
        <Estado id="marcas-proposta" cena="bilhete" cenaCor="ciano" cenaTitulo={P.enviado.leitor} titulo={P.enviado.titulo.replace('Seu recado\u00a0chegou', 'Seu\u00a0recado chegou')} frase={P.enviado.texto} focar
          acoes={[{ rotulo: P.enviado.botao.texto, icone: 'edicao', destino: 'edicoes', href: P.enviado.botao.para }]}
          link={{ rotulo: P.enviado.link.texto, aoClicar: deNovo }} />
      ) : (
        <>
          <div className="pp-marcas-prop__lado">
            <CabecaDeSecao id="marcas-proposta" icone="lapis" titulo={P.titulo} apoio={P.apoio} />
            <img src={FOTO.proposta.src} alt={FOTO.proposta.alt} width={FOTO.proposta.l} height={FOTO.proposta.a} loading="lazy" decoding="async" />
          </div>
          <form className="pp-form" noValidate onSubmit={onSubmit} aria-labelledby="marcas-proposta">
            <Campo {...de('nome')} autoComplete="name" />
            <Campo {...de('empresa')} autoComplete="organization" />
            <Campo {...de('email')} {...(errors.email ? {} : contato)} type="email" autoComplete="email" />
            <Campo {...de('whatsapp')} {...(errors.whatsapp ? {} : contato)} type="tel" inputMode="tel" autoComplete="tel-national" />
            <p id="marcas-contato" className="pp-marcas-prop__contato" data-erro={errors.contato ? '' : undefined} role={errors.contato ? 'alert' : undefined}>{P.contato}</p>
            <Escolha {...de('segmento')} vazio={K.segmento.vazio} opcoes={SEGMENTOS} opcional />
            <Escolha {...de('interesse')} vazio={K.interesse.vazio} opcoes={INTERESSES} opcional />
            <CampoTexto {...de('mensagem')} rows={3} opcional />
            {state === 'error' && <Aviso>{P.erro}</Aviso>}
            <div className="pp-form__fim">
              <Botao type="submit" tom="choco" icone="envelope" ocupado={sending}>{sending ? P.botao.enviando : P.botao.texto}</Botao>
              <p>{P.privacidade.texto} <a href={P.privacidade.link.para}>{P.privacidade.link.texto}</a></p>
            </div>
          </form>
        </>
      )}
      <p className="pp-marcas-prop__troca">{P.troca.texto} <a className="pp-link" href={P.troca.link.para}>{P.troca.link.texto}</a></p>
    </section>
  )
}

export default function Marcas() {
  return (
    <div className="scw-pg pp-marcas" data-leitura="">
      <Abertura />
      <Numeros />
      <Onde />
      <Casos />
      <Proposta />
    </div>
  )
}
