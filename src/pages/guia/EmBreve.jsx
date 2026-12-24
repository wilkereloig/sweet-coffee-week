/* O GUIA ANTES DA PRIMEIRA CASA (Wilker, 23/12/2026: "melhorar a página, que
   aparece em breve"). Sem casas, o Guia é uma página do site, com cabeçalho,
   abas e rodapé; o app com casca própria só entra quando houver casa (ou `?demo`).
   A bússola do ícone vira a cena: o ponteiro gira e aponta um tipo de casa por vez,
   com foto real de edições do festival, sem nome de casa (nenhuma foi provada
   ainda). Texto: data/conteudo/guia.js. CSS: styles/scw-guia-breve.css. */
import React from 'react'
import IconeSCW from '../../components/IconeSCW'
import { Botao } from '../../components/Botao'
import { FotoAcervo } from '../../components/FotoAcervo'
import { TituloSecao } from '../../components/TituloSecao'
import { Chamada } from '../../components/blocos/Chamada'
import { Passos } from '../../components/blocos/Passos'
import { Perguntas } from '../../components/blocos/Perguntas'
import { TelaDupla } from '../../components/blocos/TelaDupla'
import { useCiclo } from '../../hooks/useCiclo'
import { INSTAGRAM_URL } from '../../config/channels'
import { fotosGuia, sweetGiftPhotos } from '../../data/imageLibrary'
import { ABERTURA, BREVE as T, CHAMADA, COMO, PERGUNTAS } from '../../data/conteudo/guia'
import './icones'
import '../../styles/scw-guia-breve.css'
import '../../styles/telas/guia.css'

const N = T.tipos.length
/* O bolo inteiro; o alt não cita a casa, como o resto desta página. */
const FOTO_PERGUNTAS = { ...sweetGiftPhotos().find((f) => f.src.endsWith('/08.webp')), alt: 'Bolo embalado com laço de bolinhas, em edição do Sweet & Coffee Week', position: '32% center' }
const FOTO_PROVA = { ...fotosGuia('prova'), position: '50% 35%' } // os rostos, mesmo na faixa baixa do computador
const semPonto = (t) => t.replace(/\.$/, '')
const rolarPara = (el) => el?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })

function Bussola() {
  const { ref, passo, pausado, reduzido, alternar, segurar } = useCiclo(N, 3500)
  const [alvo, setAlvo] = React.useState(null)
  const i = alvo ?? passo
  /* O ponteiro vai sempre pelo caminho mais curto: o ângulo soma, nunca volta a zero. */
  const [giro, setGiro] = React.useState(0)
  React.useEffect(() => {
    setGiro((g) => { const d = ((i * 360) / N - g) % 360; return g + (d > 180 ? d - 360 : d < -180 ? d + 360 : d) })
  }, [i])
  return (
    <div ref={ref} className="gb-bussola" {...segurar}>
      <ul>
        {T.tipos.map((t, k) => (
          <li key={t.id} style={{ '--k': k }} data-alvo={k === i || undefined}
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') setAlvo(k) }} onPointerLeave={() => setAlvo(null)}>
            <span><FotoAcervo foto={fotosGuia(t.id)} alt={t.alt} papel="miniatura" prioridade /></span>
            <b>{t.nome}</b>
          </li>
        ))}
      </ul>
      <svg className="gb-bussola__disco" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="17.4" fill="var(--scw-magenta)" />
        <g style={{ transform: `rotate(${giro}deg)` }}>
          <path fill="var(--scw-choco)" d="M22.4 1.6C23 .2 25 .2 25.6 1.6L31.6 22.6C31.9 23.6 31.9 24.4 31.6 25.4L25.6 46.4C25 47.8 23 47.8 22.4 46.4L16.4 25.4C16.1 24.4 16.1 23.6 16.4 22.6Z" />
          <path fill="var(--scw-creme)" d="M22.4 1.6C23 .2 25 .2 25.6 1.6L31.6 22.6C31.8 23.2 31.8 23.6 31.8 24H16.2C16.2 23.6 16.2 23.2 16.4 22.6Z" />
          <circle cx="24" cy="24" r="3.6" fill="var(--scw-magenta)" />
        </g>
      </svg>
      {!reduzido && <button type="button" className="gb-bussola__pausa" aria-label={pausado ? T.tocar : T.pausar} onClick={alternar}><IconeSCW nome={pausado ? 'play' : 'pausa'} tamanho={22} /></button>}
    </div>
  )
}

export function EmBreve({ navigate }) {
  const ir = (rota) => (e) => { e.preventDefault(); navigate?.(rota) }
  return (
    <div className="scw-pg gb">
      <section className="gb-abre" data-tela="" aria-labelledby="gb-titulo" data-mo-fora>
        <div className="gb-abre__texto">
          <h1 id="gb-titulo" className="scw-h1">{T.titulo}</h1>
          <p className="scw-lead">{ABERTURA.preparo.lead} <span>{T.espera}</span></p>
          <div className="scw-acoes">
            <Botao desenho="instagram" className="d-contato" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">{ABERTURA.instagram}</Botao>
            <Botao desenho="loja" claro href="#casa" onClick={(e) => { e.preventDefault(); rolarPara(document.getElementById('gb-chamada')?.closest('[data-tela]')) }}>{ABERTURA.casa}</Botao>
          </div>
        </div>
        <Bussola />
      </section>
      <TelaDupla className="gb-guia" rotulo="O Guia para quem lê e para quem tem uma casa" partes={[
        { ancora: 'fazer', nome: semPonto(T.fazer.titulo), icone: 'guia-docura', cor: 'var(--scw-creme)', conteudo: (
          <section className="scw-secao gb-fazer" aria-labelledby="gb-fazer-titulo">
            <TituloSecao id="gb-fazer-titulo" desenho="guia-docura">{T.fazer.titulo}</TituloSecao>
            <ul>
              {T.fazer.lista.map((f) => (
                <li key={f.titulo} className="ic-anima" data-cor={f.cor}>
                  <IconeSCW nome={f.desenho} cor="#3D1308" cor2="#FEF0DD" tamanho={72} />
                  <h3>{f.titulo}</h3>
                  <p>{f.texto}</p>
                </li>
              ))}
            </ul>
          </section>
        ) },
        { ancora: 'como', nome: semPonto(COMO.titulo), icone: 'curadoria', cor: 'var(--scw-bege)', conteudo: <Passos id="gb-como" faixa className="gb-como" titulo={COMO.titulo} desenho="curadoria" passos={COMO.lista} foto={FOTO_PROVA} /> },
      ]} />
      {/* As dúvidas e o convite a quem tem uma casa, na mesma tela. */}
      <div className="gb-final" data-tela="">
        <Perguntas id="gb-perguntas" className="gb-perguntas" foto={FOTO_PERGUNTAS} titulo={PERGUNTAS.titulo} perguntas={PERGUNTAS.lista} />
        <Chamada id="gb-chamada" tela={false} titulo={CHAMADA.titulo} desenho="loja" cor="var(--scw-choco)" tinta="#FEF0DD" det="#FDBB1A"
          acao={<Botao desenho="envelope" className="d-contato" href="/contato" onClick={ir('/contato')}>{CHAMADA.acao}</Botao>} />
      </div>
    </div>
  )
}

export default EmBreve
