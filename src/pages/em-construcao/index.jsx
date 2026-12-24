import React from 'react'
import IconeSCW from '../../components/IconeSCW'
import { Botao } from '../../components/Botao'
import { INSTAGRAM_URL } from '../../config/channels'
import { EM_CONSTRUCAO as T } from '../../data/conteudo/em-construcao'
import '../../../docs/manual-marca/scw-forma.js'
import '../../styles/scw-em-construcao.css'

/* Páginas do menu novo que ainda não foram construídas (12/12): Guia da Doçura
   e Curiosidades. Título, frase, o ícone grande na forma fluida e as saídas. */
function Pagina({ qual, navigate }) {
  const t = T[qual]
  const ir = (rota) => (e) => { e.preventDefault(); navigate(rota); window.scrollTo(0, 0) }
  return (
    <main className={`emc emc--${qual}`} data-tela="">
      <div className="emc__texto">
        <h1 className="emc__titulo">{t.titulo}</h1>
        <p className="emc__frase">{t.frase}</p>
        {t.itens && <ul className="emc__itens">{t.itens.map((x) => <li key={x}>{x}</li>)}</ul>}
        <div className="scw-acoes">
          <Botao desenho="megafone" className="d-mesma" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">{t.instagram}</Botao>
          {t.casa && <Botao desenho="loja" className="d-participar" href="/participar/casas" onClick={ir('/participar/casas')}>{t.casa}</Botao>}
          {t.edicoes && <Botao desenho="laco" className="d-edicoes" href="/edicoes" onClick={ir('/edicoes')}>{t.edicoes}</Botao>}
        </div>
      </div>
      <figure className="emc__icone" aria-hidden="true">
        <scw-forma cor="var(--scw-creme)"><IconeSCW nome={t.desenho} cor="#3D1308" cor2="#F10767" tamanho={120} /></scw-forma>
      </figure>
    </main>
  )
}

export const GuiaPage = (p) => <Pagina qual="guia" {...p} />
export const CuriosidadesPage = (p) => <Pagina qual="curiosidades" {...p} />
