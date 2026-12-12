import React from 'react'
import { INICIO_INSTITUCIONAL } from '../edicao/config'
import { NAV_LINKS } from './nav'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../config/channels'
import { abrirPreferencias } from '../lib/consentimento'
import IconeUi from './scw-icons/IconeUi'

/* Documentos legais: ficam no rodapé de toda página, inclusive com a
   navegação reduzida (`semLinks`) — nunca no menu principal. */
export const LINKS_LEGAIS = [
  ['/privacidade', 'Política de Privacidade'],
  ['/cookies', 'Política de Cookies'],
  ['/termos', 'Termos de Uso'],
  ['/uso-de-imagem', 'Uso de imagem'],
]

/**
 * Rodapé institucional — reconstruído em 14/10/2026.
 * Três áreas (identidade · Explore · Contato), depois os documentos legais com
 * as preferências de cookies e, por fim, a base com direitos e realização.
 * Aparece nas rotas de FOOTER_ROUTES (App.jsx), Edições inclusive; nunca no
 * painel. Uma implementação só para todas as páginas.
 *
 * `semLinks` — publicação "só Participar" (18/09/2026): saem a navegação e o
 * "Fale com a gente", que levariam de volta à própria Participar. Ficam a
 * marca, o Instagram e a base. Os documentos legais e as preferências de
 * cookies ficam SEMPRE (13/10/2026).
 */
/* Colunas do rodapé B16 (site cinza, Wilker 12/12). */
const COLUNAS = [
  ['O festival', [['home', 'O festival'], ['edicoes', 'Edições'], ['curiosidades', 'Curiosidades'], ['historico-awards', 'Sweet Awards'], ['guia', 'Guia da Doçura']]],
  ['Faça parte', [['participar', 'Quero participar'], ['contato', 'Contato']]],
]
const HREF = Object.fromEntries(NAV_LINKS.map((l) => [l.id, l.href]))

export function SiteFooter({ navigate, route, semLinks = false }) {
  const ir = (href) => (e) => {
    e.preventDefault()
    navigate(href.replace('#', ''))
    if (typeof window !== 'undefined') window.scrollTo(0, 0)
  }

  return (
    <footer className={'scw-footer scw-footer--b16' + (semLinks ? ' scw-footer--reduzido' : '')} role="contentinfo">
      <div className="scw-footer__topo">
        <div className="scw-footer__id">
          <a href={`#${INICIO_INSTITUCIONAL}`} className="scw-footer__marca" onClick={ir(`#${INICIO_INSTITUCIONAL}`)}>
            <img src="/images/scw-lettering-creme.svg" alt="Sweet & Coffee Week, página inicial" width="222" height="221" />
          </a>
          <p className="scw-footer__frase">Desde 2016, um tema novo e Natal à mesa.</p>
        </div>

        <div className="scw-footer__grupos">
          {!semLinks && COLUNAS.map(([titulo, itens]) => (
            <nav className="scw-footer__grupo" aria-label={titulo} key={titulo}>
              <h2 className="scw-footer__titulo">{titulo}</h2>
              <ul className="scw-footer__nav">
                {itens.map(([id, rotulo]) => {
                  const ativo = route === id
                  return (
                    <li key={id}>
                      <a href={HREF[id]} className={ativo ? 'is-ativo' : undefined} aria-current={ativo ? 'page' : undefined}
                        onClick={ativo ? (e) => e.preventDefault() : ir(HREF[id])}>{rotulo}</a>
                    </li>
                  )
                })}
              </ul>
            </nav>
          ))}
          <section className="scw-footer__grupo" aria-labelledby="scw-footer-acompanhe">
            <h2 id="scw-footer-acompanhe" className="scw-footer__titulo">Acompanhe</h2>
            <ul className="scw-footer__nav">
              <li>
                <a className="scw-footer__insta" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  <IconeUi nome="instagram" tamanho={20} />
                  {INSTAGRAM_HANDLE}
                  <span className="scw-sr">(Instagram, abre em nova aba)</span>
                </a>
              </li>
            </ul>
          </section>
        </div>
      </div>

      <div className="scw-footer__base">
        <p className="scw-footer__realiza">Realização: <strong>F2 Experience</strong></p>
        <nav className="scw-footer__legal" aria-label="Privacidade e termos">
          <ul>
            {LINKS_LEGAIS.map(([href, rotulo]) => (
              <li key={href}>
                <a href={`#${href}`} onClick={ir(`#${href}`)}>{rotulo}</a>
              </li>
            ))}
            <li className="scw-footer__pref">
              <button type="button" aria-haspopup="dialog" onClick={abrirPreferencias}>Preferências de cookies</button>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
