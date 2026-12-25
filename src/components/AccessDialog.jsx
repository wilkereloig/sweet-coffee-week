import React from 'react'
import { INSTAGRAM_URL } from '../config/channels'
/* O cliente do Supabase (145 kB) chega sob demanda, no envio do login: antes
   ele viajava no carregamento inicial de TODA página, para todo visitante.
   Falha ao baixar cai no mesmo `catch` de rede das libs (orgAccess/marcaAccess
   aguardam `signIn` dentro de try) — a mensagem é a de sempre. */
const entrarNoSupabase = async (email, password) => {
  const { supabase } = await import('../lib/supabase')
  return supabase.auth.signInWithPassword({ email, password })
}
import { entrarComoContaOrganizacao, RECADO } from '../lib/orgAccess'
import { entrarComoMarca, RECADO as RECADO_MARCA } from '../lib/marcaAccess'
import { useArrastarFechar } from '../hooks/useArrastarFechar'
import { instalarPainel } from '../hooks/useInstallPrompt'
import { ACESSO as T } from '../data/conteudo/acesso'
import { Botao } from './Botao'
import IconeSCW from './IconeSCW'

/* O desenho das portas chega junto com a tela, não com o site. */
const CenaDesenhada = React.lazy(() => import('./blocos/CenaDesenhada'))

/*
 * A entrada do Painel SCW (refeita em 25/12/2026, Wilker: "criar outra tela para o painel, criar ilustrações para
 * organização e participante. e quando clicar no painel no menu, a tela do painel sai de baixo do menu").
 * Duas portas do mesmo tamanho, cada uma com a sua cena desenhada (docs/manual-marca/motion/cenas-site/painel.js) e a sua
 * cor; tocar numa porta mantém a cena dela no lugar e o login entra por cima da outra.
 *
 * · Computador: a tela desce de trás do menu, que continua por cima; o botão do painel abre e fecha. Celular: sobe de trás
 *   da barra de abas, com puxador. Fecha também tocando fora, no Esc, puxando, ou indo para qualquer página pelo menu.
 * · Fechar limpa tudo (senha, erro, passo): reabrir sempre cai nas duas portas.
 * · ⚠️ Autenticação é a de sempre e não mora aqui: `orgAccess.js` (conta pessoal,
 *   sessionStorage.scw_org_conta) e `marcaAccess.js` (Supabase Auth,
 *   sessionStorage.scw_marca). O painel lê a sessão no boot. Nada afirma que
 *   entrou sem o banco confirmar; senha, rede e sessão têm recados próprios.
 * · A área da marca não existe como link no DOM: reforça o robots.txt.
 * Texto em data/conteudo/acesso.js; CSS em styles/scw-acesso.css.
 */

/* Espelha .scw-acesso.is-fechando em scw-motion.css. */
const SAIDA = 340
const ORGANIZACAO = { quem: 'organizacao' }, PARTICIPANTE = { quem: 'marca' }
const TROCA = 260 // o login sai de cima da outra porta

const FOCAVEIS = 'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'

const semMovimento = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function AccessDialog({ open, onClose }) {
  const caixaRef = React.useRef(null)
  const campoOrgRef = React.useRef(null)
  const tituloRef = React.useRef(null)
  /* Arrastar pra baixo fecha, como puxar uma folha de verdade — mesmo gesto
     do puxador da folha de menu (§5.3). Só o puxador escuta (não a caixa
     inteira nem o cabeçalho): um gesto pego em qualquer lugar do formulário
     confundiria "arrastar pra ler" com "arrastar pra fechar". */
  const puxadorRef = useArrastarFechar(onClose)

  const [montada, setMontada] = React.useState(open)
  const [fechando, setFechando] = React.useState(false)
  const [passo, setPasso] = React.useState('boasVindas')
  const [voltando, setVoltando] = React.useState(false)
  const [usuarioOrg, setUsuarioOrg] = React.useState('')
  const [senhaOrg, setSenhaOrg] = React.useState('')
  const [nomeMarca, setNomeMarca] = React.useState('')
  const [senhaMarca, setSenhaMarca] = React.useState('')
  const [erroOrg, setErroOrg] = React.useState(null)
  const [erroMarca, setErroMarca] = React.useState(null)
  const [enviandoOrg, setEnviandoOrg] = React.useState(false)
  const [enviandoMarca, setEnviandoMarca] = React.useState(false)
  const [mostrarPrimeiro, setMostrarPrimeiro] = React.useState(false)

  /* Saída animada: a folha continua montada pelos 260ms de `.is-fechando`.
     Sem movimento, desmonta na hora. Mesma mecânica do MobileMenu. */
  React.useEffect(() => {
    if (open) { setMontada(true); setFechando(false); return }
    if (!montada) return
    if (semMovimento()) { setMontada(false); return }
    setFechando(true)
    const t = window.setTimeout(() => { setMontada(false); setFechando(false) }, SAIDA)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  /* Fechar não deixa nada pendurado em memória à espera da próxima vez: nem
     senha digitada, nem erro, nem a nota do primeiro acesso aberta. */
  React.useEffect(() => {
    if (open) return
    setPasso('boasVindas')
    setVoltando(false)
    setUsuarioOrg('')
    setSenhaOrg('')
    setNomeMarca('')
    setSenhaMarca('')
    setErroOrg(null)
    setErroMarca(null)
    setEnviandoOrg(false)
    setEnviandoMarca(false)
    setMostrarPrimeiro(false)
  }, [open])

  /* `montada` entra na conta porque a janela só existe no render seguinte ao de
     `open`; `onClose` fica num ref porque chega como função nova a cada render. */
  const fecharRef = React.useRef(onClose)
  fecharRef.current = onClose
  React.useEffect(() => {
    if (!open || !montada) return
    const gatilho = document.activeElement
    const overflowAnterior = document.body.style.overflow
    /* A barra de rolagem some e a página continua no lugar: o menu, que fica à vista, não pode andar. */
    const barra = window.innerWidth - document.documentElement.clientWidth
    document.documentElement.style.setProperty('--scw-barra', `${barra}px`)
    document.body.style.paddingRight = barra ? `${barra}px` : ''
    document.body.style.overflow = 'hidden'
    if (caixaRef.current) caixaRef.current.focus()

    const onKey = (e) => { if (e.key === 'Escape') fecharRef.current() }
    window.addEventListener('keydown', onKey)
    /* O menu continua valendo por cima da tela: ir para uma página, ou abrir o "Mais", fecha o painel. */
    const onMenu = (e) => { if (e.target.closest?.('.scw-header a, .scw-abas a, .scw-abas button')) fecharRef.current() }
    document.addEventListener('click', onMenu)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onMenu)
      document.body.style.overflow = overflowAnterior
      document.body.style.paddingRight = ''
      document.documentElement.style.removeProperty('--scw-barra')
      if (gatilho && typeof gatilho.focus === 'function') gatilho.focus()
    }
  }, [open, montada])

  /* Os ícones do menu leem de novo a cor que está embaixo deles enquanto a tela passa. */
  React.useEffect(() => {
    if (!montada) return undefined
    const avisa = () => window.dispatchEvent(new Event('scw-fundo'))
    const ts = [60, 180, 320, 560].map((ms) => window.setTimeout(avisa, ms))
    return () => { ts.forEach(window.clearTimeout); window.setTimeout(avisa, 30) }
  }, [montada, open])

  /* Trocar de passo leva o foco e a leitura ao título novo. */
  const abriu = React.useRef(false)
  React.useEffect(() => {
    if (!open) { abriu.current = false; return }
    if (abriu.current) { caixaRef.current?.scrollTo(0, 0); tituloRef.current?.focus({ preventScroll: true }) }
    abriu.current = true
  }, [passo, open])

  if (!montada) return null

  const prenderTab = (ev) => {
    if (ev.key !== 'Tab') return
    const caixa = caixaRef.current
    if (!caixa) return
    const itens = [...caixa.querySelectorAll(FOCAVEIS)]
    if (!itens.length) return
    const primeiro = itens[0]
    const ultimo = itens[itens.length - 1]
    if (ev.shiftKey && document.activeElement === primeiro) { ev.preventDefault(); ultimo.focus() }
    else if (!ev.shiftKey && document.activeElement === ultimo) { ev.preventDefault(); primeiro.focus() }
  }

  const enviarOrg = async (ev) => {
    ev.preventDefault()
    if (enviandoOrg) return
    setErroOrg(null)
    setEnviandoOrg(true)
    /* Só conta pessoal desde 02/10/2026 (a senha compartilhada saiu). A
       sessão vai para sessionStorage.scw_org_conta; o painel a lê no boot e
       a muda para o aparelho (painel-app/src/lib/sessaoGuardada.js). */
    const r = await entrarComoContaOrganizacao({
      email: usuarioOrg,
      senha: senhaOrg,
      signIn: entrarNoSupabase,
      guardar: (chave, valor) => window.sessionStorage.setItem(chave, valor),
    })
    if (!r.ok) {
      setEnviandoOrg(false)
      setErroOrg(r.erro)
      if (campoOrgRef.current) campoOrgRef.current.focus()
      return
    }
    /* Navegação normal do navegador, não `navigate()`: o painel é outro
       bundle. Sempre /painel/ (com barra): é o escopo do service worker —
       entrar por /organizacao/ deixava o push travado esperando um SW que
       nunca controla a página (§10.4-b, auditoria 28/09/2026). */
    window.location.href = '/painel/'
  }

  const enviarMarca = async (ev) => {
    ev.preventDefault()
    if (enviandoMarca) return
    setErroMarca(null)
    setEnviandoMarca(true)
    const r = await entrarComoMarca({
      nome: nomeMarca,
      senha: senhaMarca,
      signIn: entrarNoSupabase,
      guardar: (chave, valor) => window.sessionStorage.setItem(chave, valor),
    })
    if (!r.ok) {
      setEnviandoMarca(false)
      setErroMarca(r.erro)
      return
    }
    /* Mesma navegação e mesmo motivo da organização. A sessão que acabou de
       ser gravada em sessionStorage.scw_marca é o que o painel lê no boot
       para abrir direto — sem passar pelo próprio formulário de login dele. */
    window.location.href = '/painel/'
  }

  /* No servidor de desenvolvimento a porta abre a área de demonstração. */
  const abrir = (qual) => (import.meta.env.DEV ? window.location.assign(`/painel?${qual === 'organizacao' ? 'org' : 'marca'}`) : setPasso(qual))
  const LOGIN = {
    organizacao: {
      enviar: enviarOrg, enviando: enviandoOrg, erro: erroOrg && RECADO[erroOrg],
      nome: usuarioOrg, senha: senhaOrg, campo: campoOrgRef,
      mudarNome: (v) => { setUsuarioOrg(v); if (erroOrg) setErroOrg(null) },
      mudarSenha: (v) => { setSenhaOrg(v); if (erroOrg) setErroOrg(null) },
    },
    marca: {
      enviar: enviarMarca, enviando: enviandoMarca, erro: erroMarca && RECADO_MARCA[erroMarca],
      nome: nomeMarca, senha: senhaMarca,
      mudarNome: (v) => { setNomeMarca(v); if (erroMarca) setErroMarca(null) },
      mudarSenha: (v) => { setSenhaMarca(v); if (erroMarca) setErroMarca(null) },
    },
  }[passo]
  const P = T.portas.find((p) => p.id === passo)
  const voltar = () => {
    if (semMovimento()) { setPasso('boasVindas'); return }
    setVoltando(true)
    window.setTimeout(() => { setVoltando(false); setPasso('boasVindas') }, TROCA)
  }

  return (
    <div
      className={'scw-acesso' + (fechando ? ' is-fechando' : '')}
      role="presentation"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className={'scw-acesso__caixa' + (fechando ? ' is-fechando' : '')}
        role="dialog"
        aria-modal="true"
        aria-labelledby="scw-acesso-titulo"
        aria-hidden={fechando ? 'true' : undefined}
        tabIndex={-1}
        ref={caixaRef}
        onKeyDown={prenderTab}
      >
        <span className="scw-acesso__puxador" aria-hidden="true" ref={puxadorRef} />
        <div className="scw-acesso__topo">
          <h2 id="scw-acesso-titulo" ref={P ? undefined : tituloRef} tabIndex={-1}>{T.titulo}</h2>
          <p>{T.lead}</p>
        </div>

        <div className="scw-acesso__portas" data-passo={P ? P.id : undefined}>
          {T.portas.map((p) => (
            <div key={p.id} className="scw-acesso__porta" data-porta={p.id}>
              <React.Suspense fallback={null}><CenaDesenhada nome="painel" titulo={p.cena} params={p.id === 'marca' ? PARTICIPANTE : ORGANIZACAO} /></React.Suspense>
              {P
                ? <p className="scw-acesso__texto"><b>{p.nome}</b></p>
                : (
                  <button type="button" className="scw-acesso__texto" onClick={() => abrir(p.id)}>
                    <b>{p.nome}</b>
                    <span>{p.texto}</span>
                    <span className="scw-bt"><span className="scw-bt__texto">{T.entrarPorta}</span></span>
                  </button>
                )}
            </div>
          ))}
        {P && (
          <div className={'scw-acesso__login' + (voltando ? ' is-saindo' : '')} data-porta={P.id} key={P.id}>
            <div className="scw-acesso__volta">
              <button type="button" className="scw-acesso__redondo" aria-label={T.voltar} onClick={voltar}><IconeSCW nome="voltar" tamanho={24} /></button>
              <h3 ref={tituloRef} tabIndex={-1}>{P.login}</h3>
            </div>
            <form className="scw-acesso__form" onSubmit={LOGIN.enviar} noValidate>
              <label>
                <span>{P.campo}</span>
                <input
                  ref={LOGIN.campo}
                  type="text"
                  name={P.id === 'organizacao' ? 'usuario' : 'nome'}
                  autoComplete="username"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={LOGIN.nome}
                  onChange={(e) => LOGIN.mudarNome(e.target.value)}
                  aria-invalid={LOGIN.erro ? 'true' : undefined}
                  aria-describedby={LOGIN.erro ? 'scw-acesso-erro' : undefined}
                />
              </label>
              <label>
                <span>{T.senha}</span>
                <input
                  type="password"
                  name="senha"
                  autoComplete="current-password"
                  value={LOGIN.senha}
                  onChange={(e) => LOGIN.mudarSenha(e.target.value)}
                  aria-invalid={LOGIN.erro ? 'true' : undefined}
                  aria-describedby={LOGIN.erro ? 'scw-acesso-erro' : undefined}
                />
              </label>
              {/* `role="alert"`: anuncia o erro sem tirar o foco do campo. */}
              {LOGIN.erro && <p className="scw-acesso__erro" id="scw-acesso-erro" role="alert">{LOGIN.erro}</p>}
              <button type="submit" className="scw-bt" disabled={LOGIN.enviando}>
                <IconeSCW nome={LOGIN.enviando ? 'carregando' : 'cadeado'} tamanho={26} className={LOGIN.enviando ? 'scw-gira' : ''} />
                <span className="scw-bt__texto">{LOGIN.enviando ? T.conferindo : T.entrar}</span>
              </button>
              {P.primeiro && (
                <>
                  <button type="button" className="scw-acesso__primeiro" onClick={() => setMostrarPrimeiro((v) => !v)} aria-expanded={mostrarPrimeiro}>{P.primeiro.pergunta}</button>
                  {mostrarPrimeiro && <p className="scw-acesso__nota">{P.primeiro.texto}</p>}
                </>
              )}
            </form>
          </div>
        )}
        </div>

        <div className="scw-acesso__pe">
          {/* O manifesto do site aponta para o painel: um toque instala o app; sem
              o evento do navegador, abre /painel/, que tem a própria captura. */}
          <button type="button" className="scw-bt scw-bt--claro" onClick={instalarPainel}><IconeSCW nome="download" tamanho={26} /><span className="scw-bt__texto">{T.instalar}</span></button>
          <Botao desenho="instagram" claro href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">{T.equipe}</Botao>
        </div>
        <button type="button" className="scw-acesso__redondo scw-acesso__fechar" aria-label={T.fechar} onClick={onClose}><IconeSCW nome="fechar" tamanho={24} /></button>
      </div>
    </div>
  )
}
