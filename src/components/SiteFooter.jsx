import React from 'react'
import { INICIO_INSTITUCIONAL } from '../edicao/config'
import { NAV_LINKS } from './nav'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../config/channels'
import { abrirPreferencias } from '../lib/consentimento'
import IconeSCW from './IconeSCW'

/* Documentos legais: ficam no rodapé de toda página, inclusive com a
   navegação reduzida (`semLinks`) — nunca no menu principal. */
export const LINKS_LEGAIS = [
  ['/privacidade', 'Política de Privacidade'],
  ['/cookies', 'Política de Cookies'],
  ['/termos', 'Termos de Uso'],
  ['/uso-de-imagem', 'Uso de imagem'],
]

/**
 * Rodapé institucional (23/12/2026): a frase da cidade, as páginas em portas na
 * cor de cada uma e a assinatura com os documentos legais. CSS: scw-rodape.css.
 * Uma implementação só para todas as páginas (FOOTER_ROUTES, App.jsx).
 *
 * `semLinks` — publicação "só Participar" (18/09/2026): saem as portas, que
 * levariam de volta à própria Participar. Os documentos legais e as
 * preferências de cookies ficam SEMPRE (13/10/2026).
 */
/* [fundo, tinta e corpo do ícone, detalhe do ícone] — manual §04, cor por página. */
const CORES = {
  home: ['#FEF0DD', '#3D1308', '#F10767'], edicoes: ['#FF4810', '#3D1308', '#FEF0DD'], curiosidades: ['#FDBB1A', '#3D1308', '#F10767'],
  'historico-awards': ['#4D257E', '#FEF0DD', '#FDBB1A'], participar: ['#01AFCC', '#3D1308', '#FEF0DD'], contato: ['#F10767', '#3D1308', '#FEF0DD'],
  guia: ['#6A2C15', '#FEF0DD', '#F10767'], instagram: ['#F8E4C1', '#3D1308', '#F10767'],
}

function Porta({ id, nome, icone, children, ...link }) {
  const [porta, tinta, detalhe] = CORES[id]
  return (
    <li>
      <a style={{ '--porta': porta, '--tinta': tinta }} {...link}>
        <IconeSCW nome={icone} tamanho={44} cor={tinta} cor2={detalhe} />
        <span>{nome}{children}</span>
      </a>
    </li>
  )
}

export function SiteFooter({ navigate, route, semLinks = false }) {
  const ir = (href) => (e) => {
    e.preventDefault()
    navigate(href)
    if (typeof window !== 'undefined') window.scrollTo(0, 0)
  }

  return (
    <footer className="scw-footer" role="contentinfo" data-tela="coluna">
      <p className="scw-footer__frase">Quando tem <span className="scw-footer__nome">Sweet &amp; Coffee Week,</span> Natal vira <em>a{'\u00a0'}cidade mais doce do{'\u00a0'}Brasil.</em></p>

      {!semLinks && (
        <nav aria-label="Páginas do site">
          <ul className="scw-footer__portas">
            {NAV_LINKS.map((l) => (
              <Porta key={l.id} id={l.id} nome={l.label} icone={l.ic} href={l.href} aria-current={route === l.id ? 'page' : undefined} onClick={ir(l.href)} />
            ))}
            <Porta id="instagram" nome="Instagram" icone="instagram" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <span className="scw-sr"> {INSTAGRAM_HANDLE}, abre em nova aba</span>
            </Porta>
          </ul>
        </nav>
      )}

      <div className="scw-footer__base">
        <a href={INICIO_INSTITUCIONAL} className="scw-footer__marca" onClick={ir(INICIO_INSTITUCIONAL)}>
          <img src="/images/scw-lettering-creme.svg" alt="Sweet & Coffee Week, página inicial" width="222" height="221" />
        </a>
        <p className="scw-footer__realiza">Desde 2016, em Natal.<br />Realização: <strong>F2 Experience</strong></p>
        <nav className="scw-footer__legal" aria-label="Privacidade e termos">
          <ul>
            {LINKS_LEGAIS.map(([href, rotulo]) => (
              <li key={href}><a href={href} onClick={ir(href)}>{rotulo.startsWith('Política de ') ? <><span className="scw-footer__longo">Política de </span>{rotulo.slice(12)}</> : rotulo}</a></li>
            ))}
            <li><button type="button" aria-haspopup="dialog" onClick={abrirPreferencias}>Preferências de cookies</button></li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
