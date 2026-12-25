import React from 'react'
import { useRoute } from './router'
import { applyPalette } from './theme'
import { SiteHeader } from './components/nav'
import { Cabecalho, Abas, Menu, Rodape } from './components/casca'
import { AccessDialog } from './components/AccessDialog'
import { ErrorBoundary } from './components/ErrorBoundary'
import { CookieConsent } from './components/CookieConsent'
import { SiteFooter } from './components/SiteFooter'
import { BotaoTopo } from './components/BotaoTopo'
import GuiaTelas from './components/GuiaTelas'
import { useSiteMotion } from './hooks/useSiteMotion'
import { useTelas } from './hooks/useTelas'
import { useParadas } from './hooks/useParadas'
import { applyPageMeta } from './lib/pageMeta'

import { CARREGADORES } from './pages/carregadores'
import { resolverRota, documentoLegal } from './lib/rotas'
import { iniciarAnalytics } from './lib/analytics'
import { CARTOON_PUBLICA, ENTRADA_PRINCIPAL } from './edicao/config'

// Uma página, um chunk (src/pages/carregadores.js). O gate abaixo decide a ROTA
// antes de qualquer página ser pedida: sob PARTICIPAR_ONLY só o chunk de
// Participar chega ao visitante.
const PAGINAS = Object.fromEntries(
  Object.entries(CARREGADORES).map(([rota, carregar]) => [rota, React.lazy(carregar)]),
)

/* O motor de movimento varre o DOM da página. Com a página em chunk próprio, um
   efeito no App rodaria com o fallback na tela e não acharia nada. Dentro do
   Suspense, este efeito só roda quando a página real já montou — React só
   confirma a árvore suspensa inteira, filhos primeiro. */
function MovimentoDaPagina({ raizRef, ativo, children }) {
  useSiteMotion(raizRef, [], ativo)
  return children
}

/* Fallback da troca de página: ocupa a altura da tela na cor do herói da rota
   (body.route-* já está aplicado), então não há clarão branco nem salto do
   rodapé subindo. O texto existe para leitor de tela; visualmente é a chapa. */
function CarregandoPagina() {
  return (
    <div className="scw-carregando" role="status" aria-live="polite">
      <span className="scw-sr">Carregando a página…</span>
    </div>
  )
}

// A edição Lovers foi encerrada e suas páginas públicas removidas. As rotas antigas
// (incluindo QR Codes impressos: /lovers/combos/:slug, /lovers/awards, e os aliases
// limpos /mapa, /rota, /participantes) são encaminhadas para a home.
// Publicação temporária focada em Awards: enquanto true, todo o site público
// renderiza só a página oficial do Sweet Awards — o Hall dos vencedores
// (#/sweet-awards, route 'historico-awards').
// DESLIGADO em jul/2026 (autorização do Wilke): site institucional completo
// publicado — Home, Edições, Participar, Apoiar, Contato + Awards.
const AWARDS_ONLY_PUBLICATION = false

// Publicação "EM BREVE" (jul/2026, decisão do Wilke): enquanto true, o domínio
// oficial mostra só a landing EmBreve — aviso do novo site + Sweet Awards da
// edição Lovers 2026.1 com links pros posts de resultado no Instagram.
// O institucional completo segue visível em DEV e em previews
// *.vercel.app?preview=1 (INSTITUTIONAL_PREVIEW).
// DESLIGADO em 26/08/2026 (decisão do Eloi): entra o lançamento parcial abaixo.
const COMING_SOON_PUBLICATION = false

// Publicação "SÓ PARTICIPAR" (18/09/2026, pedido do Wilke): o domínio oficial
// abre direto na página Participar, e QUALQUER endereço do site — inclusive
// '/' e '/contato' — mostra essa página. Sem menu: o cabeçalho fica só com a
// marca e o botão "Painel SCW" (`semNav`), o rodapé perde os links de página
// (`semLinks`) e a barra de abas do celular não entra. As páginas estáticas
// fora do bundle (/quero-participar/, /painel/ — §10.4-b) não passam por aqui
// e seguem no ar. O institucional completo continua em DEV e em
// *.vercel.app?preview=1 (INSTITUTIONAL_PREVIEW).
// DESLIGADO em 13/10/2026 (pedido do Wilker: "pode publicar o site completo"):
// o domínio passa a mostrar o institucional inteiro, com menu e abas.
const PARTICIPAR_ONLY_PUBLICATION = false

// Lançamento parcial "SÓ PARTICIPANTES" (26/08/2026, decisão do Eloi): o
// domínio oficial mostra só Contato como página institucional real — o
// resto (inclusive a home, '/') cai na página de espera 'aguarde'
// (src/pages/institutional/Aguarde.jsx). Participar segue no ar de verdade
// (rota /participar funciona pra quem tem o link direto), só não é mais a
// porta de entrada: a partir de 26/08/2026 quem digita o domínio cai na
// espera, não em Participar. Toda rota que não for Contato (nem Awards-only/
// em-breve, tratados antes) força 'aguarde', mesmo padrão de
// AWARDS_ONLY_PUBLICATION acima. O clique no menu para Home/Edições/Awards/
// Apoiar troca o hash mas a página renderizada não muda — do ponto de vista
// de quem navega, "não acontece nada" (pedido do Eloi). As três páginas
// estáticas fora do bundle (/quero-participar/, /marca/, /organizacao/ —
// §10.4-b) não passam por aqui e continuam no ar normalmente, inclusive o
// botão "Painel SCW" do cabeçalho. Preview institucional completo
// (INSTITUTIONAL_PREVIEW) segue liberado em DEV e em *.vercel.app?preview=1,
// para revisar as páginas trancadas (Participar incluída) antes de
// destrancar de verdade.
// DESLIGADO em 18/09/2026 (pedido do Wilke): entra PARTICIPAR_ONLY_PUBLICATION.
const AGUARDE_ONLY_PUBLICATION = false

// PREVIEW DEV-only do institucional: permite revisar Edições,
// Participar, Apoiar, Contato e o Histórico do Sweet Awards SEM desligar a flag
// de produção acima. Liga apenas em dois casos seguros e NUNCA no domínio oficial:
//   - servidor de desenvolvimento (import.meta.env.DEV);
//   - deploy de Preview (ex.: *.vercel.app) acessado com ?preview=1 na URL.
// No domínio de produção (sweetcoffeeweek.com.br) não libera nem com ?preview=1,
// para não vazar páginas ainda não publicadas. É aditivo: não altera a flag.
const INSTITUTIONAL_PREVIEW = (() => {
  try {
    if (import.meta.env && import.meta.env.DEV) return true
    if (typeof window === 'undefined') return false
    const host = window.location.hostname || ''
    if (/(^|\.)sweetcoffeeweek\.com\.br$/i.test(host)) return false
    return new URLSearchParams(window.location.search).has('preview')
  } catch {
    return false
  }
})()

// Rodapé institucional: páginas onde o SiteFooter aparece. Nunca no painel interno.
// 'vencedores' fica de fora por ora (Awards publicado ainda não revisado com footer);
// liberar quando o institucional/Awards forem revisados.
const FOOTER_ROUTES = ['home', 'edicoes', 'curiosidades', 'participar', 'apoiar', 'contato', 'historico-awards', 'guia', 'legal', 'registro', 'nao-encontrada']

const LEGACY_LOVERS_PATHS = ['/mapa', '/rota', '/participantes']
const RETIRED_PUBLIC_PATHS = []
function isLegacyLoversPath(path) {
  if (path.startsWith('/lovers/painel')) return false
  return /^\/lovers(\/|$)/.test(path) || LEGACY_LOVERS_PATHS.includes(path)
}

export default function App() {
  const [path, navigate] = useRoute()
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [accessOpen, setAccessOpen] = React.useState(false)

  React.useEffect(() => { applyPalette() }, [])
  // Medição ligada por padrão, desligada por quem recusa (src/lib/consentimento.js).
  React.useEffect(() => { iniciarAnalytics() }, [])

  React.useEffect(() => {
    if (isLegacyLoversPath(path)) navigate('/')
  }, [path, navigate])

  React.useEffect(() => {
    if (RETIRED_PUBLIC_PATHS.some((retiredPath) => path.startsWith(retiredPath))) navigate('/edicoes')
  }, [path, navigate])

  const soParticipar = PARTICIPAR_ONLY_PUBLICATION && !INSTITUTIONAL_PREVIEW

  // A regra mora em src/lib/rotas.js (testada com cada flag ligada). Os
  // documentos legais resolvem antes de qualquer gate; o resto segue igual.
  const route = resolverRota(path, {
    awardsOnly: AWARDS_ONLY_PUBLICATION,
    comingSoon: COMING_SOON_PUBLICATION,
    soParticipar,
    aguarde: AGUARDE_ONLY_PUBLICATION,
    preview: INSTITUTIONAL_PREVIEW,
    // Camada de edição (src/edicao/config.js): os dois interruptores do domínio.
    edicaoPublica: CARTOON_PUBLICA || INSTITUTIONAL_PREVIEW,
    entradaEdicao: ENTRADA_PRINCIPAL === 'cartoon',
  })

  const Pagina = PAGINAS[route] || PAGINAS.home
  /* O registro da casa é de Quero participar; a página não encontrada usa a cor da Home. */
  const familia = { registro: 'participar', 'nao-encontrada': 'home' }[route] || route
  const noMenu = route === 'nao-encontrada' ? route : familia
  // Edições lê o caminho: /edicoes é a coleção, /edicoes/<código> o detalhe
  // de uma edição — as duas na mesma rota, sem remontar a página.
  const propsDaPagina = route === 'edicoes' || route === 'cartoon' || route === 'curiosidades' || route === 'participar' || route === 'historico-awards' || route === 'contato'
    ? { navigate, path }
    : route === 'legal' ? { navigate, documento: documentoLegal(path) }
    : route === 'em-breve' || route === 'aguarde' ? {} : { navigate }

  React.useEffect(() => {
    const cls = `route-${familia}`
    document.body.classList.add(cls)
    return () => document.body.classList.remove(cls)
  }, [familia])

  // router.js já chama applyPageMeta(path) no path CRU (hash/pathname). Isso
  // basta na publicação normal, mas com AGUARDE_ONLY_PUBLICATION (ou
  // AWARDS_ONLY_PUBLICATION/COMING_SOON_PUBLICATION) a ROTA renderizada diverge
  // do path digitado -- sem isto, /edicoes mostraria o conteúdo de Participar
  // com a aba do navegador e a meta description ainda dizendo "Edições".
  // Roda por cima, na rota já resolvida, então corrige os três modos restritos
  // de uma vez sem duplicar a lógica de cada flag aqui.
  React.useEffect(() => {
    const pathPorRota = {
      home: '/', edicoes: path.startsWith('/edicoes/') ? path : '/edicoes', 'historico-awards': path.startsWith('/sweet-awards/') ? path : '/sweet-awards',
      participar: path.startsWith('/participar/') ? path : '/participar', apoiar: '/apoiar', contato: '/contato',
      curiosidades: path.startsWith('/curiosidades/') ? path : '/curiosidades', guia: '/guia-da-docura',
      registro: '/quero-participar', 'nao-encontrada': '/nao-encontrada',
      'em-breve': '/', aguarde: '/',
      legal: `/${documentoLegal(path)}`,
      cartoon: path.startsWith('/cartoon') ? path : '/cartoon',
    }
    applyPageMeta(pathPorRota[route] || '/')
  }, [route, path])

  // Áreas internas (painéis) e as duas landings de espera ("em breve" e
  // "aguarde") são tela cheia: sem header/menu público (o menu levaria
  // sempre pra elas mesmas, já que são o destino de toda rota trancada).
  const isInternal = route === 'em-breve' || route === 'aguarde'

  // Nav mobile (tab bar + menu full-screen): só nas rotas públicas institucionais
  // (mesma lista do rodapé). Fecha o menu ao trocar de rota.
  // O Guia da Doçura vira app com casca e abas próprias (Wilker, 15/12/2026) quando
  // houver casa; hoje só com `?demo`. Sem casa, é página do site ("em breve", 23/12).
  const ehGuia = route === 'guia' && new URLSearchParams(window.location.search).has('demo')
  const showMobileNav = FOOTER_ROUTES.includes(route) && !soParticipar && !ehGuia
  React.useEffect(() => { setMenuOpen(false) }, [route])

  // Desde 13/10/2026 Edições usa a casca do site como as outras páginas
  // (o cabeçalho próprio da apresentação de slides saiu).
  // A edição tem casca própria (src/edicao/cartoon/casca.jsx): sem cabeçalho,
  // rodapé e abas institucionais. Aviso de cookies e diálogo de acesso seguem.
  const ehEdicao = route === 'cartoon'
  const showShell = !isInternal && !ehEdicao && !ehGuia
  useTelas(showShell) // uma volta da roda = uma seção (`data-tela`)
  const paradasRef = useParadas(showShell, path) // celular: as paradas de dentro da seção alta

  // Motor de movimento (src/hooks/useSiteMotion.js): um único ponto para todas
  // as institucionais. Fica de fora de Edições — arquivo de consulta: a coleção
  // e a galeria aparecem prontas, sem entrada encenada — e dos painéis
  // internos, que são ferramenta de trabalho.
  const conteudoRef = React.useRef(null)
  const comMovimento = !isInternal && route !== 'edicoes' && !ehEdicao && !ehGuia

  // Trocou de página: o foco vai para o conteúdo novo (o <main>, que é
  // focável só por script). Sem isso, quem navega por teclado ou leitor de
  // tela continuaria no link do menu da página anterior. Não roda na carga
  // inicial — ali o foco é do navegador.
  const primeiraRota = React.useRef(true)
  React.useEffect(() => {
    if (primeiraRota.current) { primeiraRota.current = false; return }
    const main = conteudoRef.current
    if (main && typeof main.focus === 'function') main.focus({ preventScroll: true })
  }, [route])

  return (
    <div className={`scw-raiz${showMobileNav ? ' tem-abas' : ''}`}>
      {(ehEdicao || ehGuia) && <a href="#conteudo" className="scw-skip">Ir para o conteúdo</a>}
      {showShell && (
        <>
          <a href="#conteudo" className="scw-skip">Ir para o conteúdo</a>
          {soParticipar
            ? <SiteHeader route={route} navigate={navigate} accessOpen={accessOpen} onOpenAccess={() => setAccessOpen((v) => !v)} semNav />
            : <Cabecalho route={noMenu} path={path} navigate={navigate} accessOpen={accessOpen} onOpenAccess={() => setAccessOpen((v) => !v)} />}
        </>
      )}
      {/* A landing não tem menu — mas precisa da porta de acesso, senão o painel
          da organização fica inalcançável enquanto o gate estiver ligado: ele é
          página estática e não aparece em rota nenhuma do React. Cabeçalho
          reduzido ao botão, sem marca e sem navegação (§7.7). Vale pras duas
          landings de espera — "aguarde" é a atual porta de entrada. */}
      {(route === 'em-breve' || route === 'aguarde') && (
        <SiteHeader
          apenasAcesso
          route={route}
          navigate={navigate}
          accessOpen={accessOpen}
          onOpenAccess={() => setAccessOpen((v) => !v)}
        />
      )}
      {/* O respiro acima da barra de abas vem de `.scw-raiz.tem-abas`; a classe
          legada `has-mobile-tabbar` somava um segundo padding, em 959px. */}
      <main id="conteudo" key={route} className="page-enter" ref={conteudoRef} tabIndex={-1}>
        <ErrorBoundary key={route}>
          <React.Suspense fallback={<CarregandoPagina />}>
            <MovimentoDaPagina raizRef={conteudoRef} ativo={comMovimento}>
              <Pagina {...propsDaPagina} />
            </MovimentoDaPagina>
          </React.Suspense>
        </ErrorBoundary>
      </main>
      {FOOTER_ROUTES.includes(route) && !ehGuia && (soParticipar
        ? <SiteFooter navigate={navigate} route={route} semLinks />
        : <Rodape navigate={navigate} route={noMenu} />)}
      {showMobileNav && (
        <>
          <Abas route={noMenu} navigate={navigate} onOpenMenu={() => setMenuOpen(true)} menuOpen={menuOpen} />
          <Menu
            open={menuOpen}
            route={noMenu}
            navigate={navigate}
            onClose={() => setMenuOpen(false)}
            onOpenAccess={() => setAccessOpen((v) => !v)}
          />
        </>
      )}
      {/* A landing agora tem botão de acesso, então precisa do diálogo junto —
          sem isso o clique não abriria nada. */}
      <AccessDialog open={accessOpen} onClose={() => setAccessOpen(false)} />
      {showShell && <GuiaTelas rota={familia} />}
      {showShell && <div className="scw-paradas" ref={paradasRef} aria-hidden="true" />}
      {showShell && <BotaoTopo />}
      <CookieConsent />
    </div>
  )
}
