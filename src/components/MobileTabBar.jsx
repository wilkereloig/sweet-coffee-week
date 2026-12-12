import React from 'react'
import { INICIO_INSTITUCIONAL } from '../edicao/config'
import { precarregar } from '../pages/carregadores'
import { IconeDuplo } from './IconeSCW'

/*
 * Barra inferior estilo aplicativo (≤900px) — redesign 2026.
 * 5 abas: festival, edições, awards, participar e "mais" (abre a folha com as
 * páginas restantes). Ícone cresce ao ativar, rótulo em peso 800 e um
 * indicador de 3px desliza entre abas.
 *
 * ⚠️ 27/08/2026 (pedido do Wilke): a cor da página deixou de pintar só o
 * ÍCONE ativo — agora pinta a BARRA INTEIRA. Antes, roxo (Awards) e marrom
 * (Apoiar) caíam num fallback amarelo em `pageColorDark()` porque sobre o
 * chocolate fixo davam 1,45:1/1,53:1, ilegíveis (§10.6). Virando a barra a
 * própria `--scw-pagina` e o ícone/rótulo `--scw-pagina-tinta` — o MESMO par
 * já testado AA no §6.2 (pior caso: laranja/chocolate 4,78:1) — o fallback
 * deixa de ser necessário: não sobra cor nenhuma que precise de exceção.
 * Ativo vs inativo continua por escala do ícone + peso do rótulo + indicador,
 * nunca por cor — não há mais "cor de página" e "cor de fallback" ao mesmo
 * tempo na barra.
 * Spec: design_handoff_site_institucional/README.md (§ Menu mobile).
 */

const ABAS = [
  { id: 'home',             label: 'Festival',   href: INICIO_INSTITUCIONAL, ic: 'festa' },
  { id: 'edicoes',          label: 'Edições',    href: '/edicoes',      ic: 'laco' },
  { id: 'historico-awards', label: 'Awards',     href: '/sweet-awards', ic: 'medalha' },
  { id: 'participar',       label: 'Participar', href: '/participar',   ic: 'loja' },
  { id: 'mais',             label: 'Mais',       action: 'mais',        ic: 'mais' },
]

/** Cor do detalhe do ícone ativo: nunca a da barra (sumiria) nem a do corpo do ícone.
 *  Uma por página, escolhida pelo contraste com a barra (§6.2). */
const DETALHE = {
  home: '#F10767', edicoes: '#FEF0DD', 'historico-awards': '#FDBB1A',
  participar: '#FEF0DD', apoiar: '#FDBB1A', contato: '#F10767',
}

/** Apoiar e Contato vivem dentro da folha "mais" — nessas rotas a 5ª aba acende. */
const NA_FOLHA = ['apoiar', 'contato', 'curiosidades', 'guia']

export function MobileTabBar({ route, navigate, onOpenMenu, menuOpen }) {
  const indiceAtivo = (() => {
    if (menuOpen || NA_FOLHA.includes(route)) return 4
    const i = ABAS.findIndex((a) => a.id === route)
    return i < 0 ? 0 : i
  })()
  return (
    <nav className="scw-abas scw-casca-base" aria-label="Navegação rápida">
      <div className="scw-abas__grade">
        <span
          className="scw-abas__indicador"
          aria-hidden="true"
          style={{ '--scw-aba-i': indiceAtivo }}
        />
        {ABAS.map((a, i) => {
          const ehMais = a.action === 'mais'
          const ativo = i === indiceAtivo
          const conteudo = (
            <>
              <span className="scw-aba__icone"><IconeDuplo nome={a.ic} cor="currentColor" cor2={DETALHE[route] || '#F10767'} tamanho={26} /></span>
              <span className="scw-aba__rotulo">{a.label}</span>
            </>
          )
          const cls = `scw-aba${ativo ? ' is-ativa' : ''}`

          if (ehMais) {
            return (
              <button
                key={a.id}
                type="button"
                className={cls}
                onClick={onOpenMenu}
                aria-haspopup="dialog"
                aria-expanded={!!menuOpen}
                aria-label="Mais páginas do site"
              >
                {conteudo}
              </button>
            )
          }
          return (
            <a
              key={a.id}
              href={`#${a.href}`}
              className={cls}
              aria-current={ativo ? 'page' : undefined}
              aria-label={`Ir para ${a.label}`}
              onTouchStart={() => precarregar(a.id)}
              onFocus={() => precarregar(a.id)}
              onClick={(e) => {
                e.preventDefault()
                navigate(a.href)
                if (typeof window !== 'undefined') window.scrollTo(0, 0)
              }}
            >
              {conteudo}
            </a>
          )
        })}
      </div>
    </nav>
  )
}
