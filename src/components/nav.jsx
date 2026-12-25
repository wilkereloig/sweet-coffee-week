import React from 'react'
import { INICIO_INSTITUCIONAL } from '../edicao/config'
import { precarregar } from '../pages/carregadores'
import IconeSCW, { IconeDuplo } from './IconeSCW'

/*
 * Casca do site institucional — redesign 2026.
 * Spec: design_handoff_site_institucional/README.md (§ Casca).
 * Cabeçalho fixo com véu em degradê, logo transbordando metade abaixo da linha,
 * nav de 6 itens onde o item ativo vira pill sólida na cor da página, e botão
 * de acesso (ícone de chave) que abre o diálogo da área restrita.
 */

/** Cor principal por página: menu ativo, barra de 5px e selo do herói.
 *  `menu` é a variante usada no selo (Participar escurece p/ contraste).
 *  Apoiar (cyan) e Contato (bege) — redesign 29/07/2026. */
export const PAGE_COLORS = {
  home:                { cor: '#FDBB1A', tinta: '#3D1308', menu: '#FDBB1A' },
  edicoes:             { cor: '#FF4810', tinta: '#3D1308', menu: '#FF4810' },
  curiosidades:        { cor: '#FDBB1A', tinta: '#3D1308', menu: '#FDBB1A' },
  'historico-awards':  { cor: '#4D257E', tinta: '#FEF0DD', menu: '#4D257E' },
  // Participar herdou o cyan de Apoiar e Apoiar ficou com o marrom (PATCH 01,
  // ago/2026): as duas fecham AA na pill do menu com a própria cor, então o
  // desvio para chocolate que o magenta exigia deixou de existir.
  participar:          { cor: '#01AFCC', tinta: '#3D1308', menu: '#01AFCC' },
  apoiar:              { cor: '#6A2C15', tinta: '#FEF0DD', menu: '#6A2C15' },
  contato:             { cor: '#F10767', tinta: '#3D1308', menu: '#F10767' },
  guia:                { cor: '#F10767', tinta: '#3D1308', menu: '#F10767' },
}

/* Folha do menu no celular: cor da página aberta pelo manual §04 (Wilker 12/12). */
const COR_FOLHA = {
  home: ['#3D1308', '#FEF0DD'], edicoes: ['#FF4810', '#3D1308'], curiosidades: ['#FDBB1A', '#3D1308'],
  'historico-awards': ['#4D257E', '#FEF0DD'], participar: ['#01AFCC', '#3D1308'], apoiar: ['#01AFCC', '#3D1308'],
  contato: ['#F10767', '#3D1308'], guia: ['#3D1308', '#FEF0DD'],
}
export const corFolha = (route) => COR_FOLHA[route] || COR_FOLHA.home

export const pageColor = (route) => PAGE_COLORS[route] || PAGE_COLORS.home

/** Variante para superfície ESCURA (rodapé, folha do menu, barra de abas):
 *  sobre chocolate, roxo dá 1,45:1 e marrom 1,53:1 — ilegível. Essas duas caem
 *  no amarelo (9,5:1), que é o que o PATCH 01 §1.1 manda usar para ESCREVER
 *  sobre chocolate. Laranja (4,78:1) e cyan (6,23:1) passam e ficam. */
const MENU_ESCURO = {
  home: '#FDBB1A', edicoes: '#FF4810', 'historico-awards': '#FDBB1A',
  participar: '#01AFCC', apoiar: '#FDBB1A', contato: '#F8E4C1',
  curiosidades: '#FDBB1A', guia: '#FEF0DD',
}
export const pageColorDark = (id) => MENU_ESCURO[id] || '#FDBB1A'

/** Detalhe do ícone aberto sobre fundo escuro: nunca igual ao corpo (manual §09).
 *  Contato tem corpo bege, quase creme (1,11:1): detalhe magenta (3,4:1). */
export const detalheEscuro = (id) => (id === 'contato' ? '#F10767' : '#FEF0DD')

/* Marca do cabeçalho, da folha "mais" e do rodapé. O selo tem disco escuro
   (#381610) e letras creme — sobre o véu chocolate do header o disco some e
   ficam as letras; é o comportamento esperado da peça. */
export const MARCA_SCW = '/images/logo-seal-sweet-coffee.svg'
/* Cabeçalho B1: o lettering em chocolate sobre o creme (manual, 12/12). */
export const LETTERING_SCW = '/images/scw-lettering.svg'

export const NAV_LINKS = [
  { id: 'home',              label: 'O festival',       href: INICIO_INSTITUCIONAL, ic: 'casa' },
  { id: 'edicoes',           label: 'Edições',          href: '/edicoes',          ic: 'laco' },
  { id: 'curiosidades',      label: 'Curiosidades',     href: '/curiosidades',     ic: 'estrela' },
  { id: 'historico-awards',  label: 'Sweet Awards',     href: '/sweet-awards',     ic: 'medalha' },
  { id: 'participar',        label: 'Quero participar', href: '/participar',       ic: 'loja' },
  { id: 'contato',           label: 'Contato',          href: '/contato',          ic: 'envelope' },
  { id: 'guia',              label: 'Guia da Doçura',   href: '/guia-da-docura',   ic: 'guia-docura', destaque: true },
]

/** Passar o mouse mostra a cor da página — mas só amarelo e cyan têm contraste
 *  suficiente sobre o véu escuro; as demais caem no amarelo. */
function hoverColor(id) {
  const tom = pageColor(id).menu
  return tom === '#FDBB1A' || tom === '#01AFCC' ? tom : '#FDBB1A'
}

/* Chave do "Painel SCW" — adaptador do registro de ícones (v3): desenho
   "chave", 20px, mesmo nas três entradas (topo, folha, diálogo). */
export function ChaveIcon({ tamanho = 24 }) {
  return <IconeDuplo nome="usuario" cor="currentColor" cor2="#FDBB1A" tamanho={tamanho} />
}

/*
 * Botão "Painel SCW" do topo — SÓ O ÍCONE, discreto (18/09/2026, pedido do
 * Wilke). Uma peça para os dois cabeçalhos (o do site e o próprio de Edições),
 * que antes repetiam a mesma marcação (§5.3). Botão só com ícone segue o
 * §6.11: o nome visível no hover e no foco (.scw-icone-rotulo) é também o nome
 * acessível — o que se lê é o que o leitor de tela anuncia.
 */
export function AcessoTopo({ onOpenAccess, accessOpen }) {
  return (
    <button
      type="button"
      className="scw-acesso-topo"
      onClick={onOpenAccess}
      aria-haspopup="dialog"
      aria-expanded={!!accessOpen}
      aria-label="Painel SCW"
    >
      <ChaveIcon />
      <span className="scw-nav__nome">Painel SCW</span>
    </button>
  )
}

/*
 * NavPrincipal — os seis links do menu de desktop. Uma peça para os dois
 * cabeçalhos (o do site e o próprio de Edições), que repetiam a marcação e já
 * tinham divergido: o de Edições usava a cor crua da página no hover, e roxo e
 * marrom somem sobre o chocolate da cápsula (§6.2). `aoNavegar(href)` devolve o
 * handler de clique de cada cabeçalho.
 */
export function NavPrincipal({ route, aoNavegar }) {
  return (
    <nav className="scw-nav" aria-label="Navegação principal">
      {NAV_LINKS.map((l) => {
        const ativo = route === l.id
        const c = pageColor(l.id)
        return (
          <a
            key={l.id}
            href={l.href}
            className={[ativo && 'is-ativo', l.destaque && 'scw-nav--guia'].filter(Boolean).join(' ') || undefined}
            aria-current={ativo ? 'page' : undefined}
            onClick={ativo ? (e) => e.preventDefault() : aoNavegar(l.href)}
            onPointerEnter={() => precarregar(l.id)}
            onFocus={() => precarregar(l.id)}
            style={{
              '--scw-nav-cor': pageColorDark(l.id),
              '--scw-nav-tinta': c.tinta,
              '--scw-nav-hover': hoverColor(l.id),
            }}
          >
            {/* Fundo escuro (véu): ícone creme; na página aberta fica só o ícone, na cor dela.
                Guia da Doçura: maior e sempre cheio, granulado magenta (manual B1). */}
            {l.destaque
              ? <IconeDuplo nome={l.ic} cor="#FEF0DD" cor2="#F10767" tamanho={32} />
              : <IconeDuplo nome={l.ic} cor={ativo ? pageColorDark(l.id) : '#FEF0DD'} cor2={ativo ? detalheEscuro(l.id) : '#FDBB1A'} />}
            <span className="scw-nav__nome">{l.label}</span>
          </a>
        )
      })}
    </nav>
  )
}

/*
 * O menu se apresenta (Wilker, 24/12): ao abrir ou atualizar a página, cada
 * ícone aparece com o nome; 3 segundos depois recolhe. A classe entra já no
 * carregamento do módulo, para a primeira pintura vir aberta. Trocar de página
 * dentro do site não repete. CSS em scw-telas.css (topo e barra do celular).
 */
const MENU_ABERTO = 'scw-menu-apresenta'
if (typeof document !== 'undefined') document.documentElement.classList.add(MENU_ABERTO)

/*
 * `apenasAcesso` — cabeçalho reduzido ao botão de acesso, para a landing
 * /em-breve. Ela é a única página pública enquanto o gate está ligado, e as
 * rotas do menu não existem para o visitante: um link para /participar levaria
 * de volta à própria landing. Então some a navegação e some a marca, que a
 * landing já traz em tamanho grande no herói.
 *
 * `semNav` — publicação "só Participar" (18/09/2026): a marca e o botão de
 * acesso ficam, a navegação sai. Toda rota mostra Participar, então um link de
 * menu levaria de volta à mesma página; e sem barra de abas, o botão também
 * precisa ficar no celular.
 *
 * É variante, não cópia: o botão, o aria e a geometria continuam sendo os
 * mesmos deste componente (§5.3).
 */
export function SiteHeader({ route, navigate, onOpenAccess, accessOpen, apenasAcesso = false, semNav = false }) {
  // Rolou → o véu do cabeçalho fecha, para o menu não competir com a foto que
  // passa por baixo. Só a opacidade do véu muda: a geometria (padding de 50px,
  // logo transbordando metade abaixo da linha) é regra estrutural do §4.1 e
  // encolher o cabeçalho tiraria a logo do lugar.
  const [rolado, setRolado] = React.useState(false)
  /* Seção com `data-marca` (cada edição, em Edições) veste o cabeçalho com a
     própria logo (Wilker, 24/12): sai uma, entra a outra, no mesmo lugar. */
  const [marca, setMarca] = React.useState(null)
  React.useEffect(() => {
    let pedido = 0
    const medir = () => {
      pedido = 0
      setRolado(window.scrollY > 40)
      const meio = window.innerHeight / 2
      const dona = [...document.querySelectorAll('main [data-marca]')].find((el) => {
        const r = el.getBoundingClientRect()
        return r.top <= meio && r.bottom > meio
      })
      setMarca(dona ? dona.dataset.marca : null)
    }
    const aoRolar = () => { if (!pedido) pedido = window.requestAnimationFrame(medir) }
    medir()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => {
      window.removeEventListener('scroll', aoRolar)
      if (pedido) window.cancelAnimationFrame(pedido)
    }
  }, [route])

  React.useEffect(() => {
    const t = setTimeout(() => document.documentElement.classList.remove(MENU_ABERTO), 3200)
    return () => clearTimeout(t)
  }, [])

  const go = (href) => (e) => {
    e.preventDefault()
    navigate(href.replace('#', ''))
    if (typeof window !== 'undefined') window.scrollTo(0, 0)
  }

  return (
    <header className={'scw-header' + (rolado ? ' is-rolado' : '') + (marca ? ' tem-marca-edicao' : '') + (apenasAcesso ? ' scw-header--so-acesso' : '') + (semNav ? ' scw-header--sem-nav' : '')}>
      <div className="scw-header__veu" aria-hidden="true" />
      <div className="scw-header__linha">
        {!apenasAcesso && (
        <a href={INICIO_INSTITUCIONAL} className="scw-marca" onClick={go(INICIO_INSTITUCIONAL)}>
          {/* O Guia tem fundo bege, onde o "&" creme do selo some: ali vai o lettering. */}
          <img src={route === 'guia' ? LETTERING_SCW : MARCA_SCW} alt="Sweet & Coffee Week" />
        </a>
        )}
        {marca && (
        <a href={INICIO_INSTITUCIONAL} className="scw-marca-edicao" onClick={go(INICIO_INSTITUCIONAL)} aria-label="Sweet &amp; Coffee Week, início">
          <img key={marca} src={marca} alt="" />
        </a>
        )}

        {!apenasAcesso && !semNav && <NavPrincipal route={route} aoNavegar={go} />}

        <AcessoTopo onOpenAccess={onOpenAccess} accessOpen={accessOpen} />
      </div>
    </header>
  )
}
