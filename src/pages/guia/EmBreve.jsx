/* O GUIA ANTES DA PRIMEIRA CASA (página aprovada pelo Wilker em 24/12/2026). Sem
   casas, o Guia é uma página do site, com cabeçalho, abas e rodapé; o app com casca
   própria só entra quando houver casa (ou `?demo`). Três partes: a cena da prova, como
   uma casa entra e as perguntas. Só promete o que já existe. Texto:
   data/conteudo/guia.js. CSS: styles/scw-guia-breve.css e styles/telas/guia.css. */
import React from 'react'
import { Botao } from '../../components/Botao'
import { Passos } from '../../components/blocos/Passos'
import { Perguntas } from '../../components/blocos/Perguntas'
import { INSTAGRAM_URL } from '../../config/channels'
import { fotosGuia } from '../../data/imageLibrary'
import { BREVE as T, PERGUNTAS } from '../../data/conteudo/guia'
import { Abertura } from './Abertura'
import './icones'
import '../../styles/scw-guia-breve.css'
import '../../styles/telas/guia.css'

/* Leva aos passos e põe o foco no título, para quem usa teclado ou leitor de tela. */
const irAosPassos = (e) => {
  e.preventDefault()
  const titulo = document.getElementById('gb-como')
  titulo.closest('[data-tela]').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
  titulo.tabIndex = -1
  titulo.focus({ preventScroll: true })
}

export function EmBreve({ navigate }) {
  const pedir = (e) => { e.preventDefault(); navigate?.(T.pedir.rota) }
  return (
    <div className="scw-pg gb" data-leitura="">
      <Abertura>
        <p>{T.lead[0]} <span>{T.lead[1]}</span></p>
        <div className="scw-acoes">
          <Botao desenho="instagram" escuro href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">{T.instagram}</Botao>
          <Botao desenho="loja" claro href="#como" onClick={irAosPassos}>{T.casa}</Botao>
        </div>
      </Abertura>
      <Passos id="gb-como" ancora="como" tela="" className="gb-como" titulo={T.como.titulo} desenho="curadoria" passos={T.como.lista} foto={fotosGuia('passos')}>
        <div className="gb-convite">
          <Botao desenho="loja" className="d-festival" href={T.pedir.rota} onClick={pedir}>{T.pedir.botao}</Botao>
          <p>{T.pedir.apoio}</p>
        </div>
      </Passos>
      <Perguntas id="gb-perguntas" tela="" className="gb-perguntas" foto={fotosGuia('perguntas')} titulo={PERGUNTAS.titulo} perguntas={T.perguntas} />
    </div>
  )
}

export default EmBreve
