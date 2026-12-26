/*
 * PEÇAS COMUNS DO SITE (25/12/2026). CSS: styles/scw-pecas.css.
 *
 *   import { CabecaDeSecao, Botao, Campo, CampoTexto, Escolha, Busca, Aviso, Estado,
 *            Carregando, Filtros, Orelhas, Pausa, Setas } from '../pecas'
 *
 * TELA COM TÍTULO   <section data-tela="" className="pp-tela" aria-labelledby="x"><CabecaDeSecao id="x" .../>…conteúdo…</section>
 *   O título sai sempre no mesmo ponto, logo abaixo do cabeçalho; o conteúdo fica com o resto da tela.
 * COR DE FUNDO      data-fundo="choco | roxo | creme | bege | laranja | ciano | amarelo | magenta" na seção (ou no painel):
 *   pinta o fundo, a letra e ajusta campo, foco, filtro, controle e ícone para aquele fundo. Não escrever cor à mão.
 */
import React from 'react'
import IconeSCW, { IconeDuplo } from '../IconeSCW'
import IconeSite from '../IconeSite'
import { CenaDesenhada } from '../blocos/CenaDesenhada'

const cls = (...c) => c.filter(Boolean).join(' ')

/* ---------------------------------------------------------------- botão ---
   Um padrão só: pílula, ícone à esquerda, Nexa Slab 900.
   tamanho  'abertura' 60 px · 'padrao' 54 · 'faixa' 46 (no celular, 54 e 46)
   destino  'festival' | 'edicoes' | 'curiosidades' | 'awards' | 'participar' | 'contato': cor da página de destino
   tom      sem destino: 'amarelo' (padrão) | 'creme' | 'choco' (envio de formulário em fundo claro ou colorido)
   Com `href` é link; sem, é <button> (`type="submit"` nos formulários). `ocupado` = envio em curso. */
export function Botao({ icone, tamanho = 'padrao', destino, tom = 'amarelo', ocupado = false, className, children, href, type = 'button', ...resto }) {
  const Peca = href ? 'a' : 'button'
  return (
    <Peca
      className={cls('scw-bt', 'pp-bt', destino ? `d-${destino}` : `pp-bt--${tom}`, className)}
      data-tam={tamanho}
      {...(href ? { href } : { type, disabled: ocupado || undefined, 'aria-busy': ocupado || undefined })}
      {...resto}
    >
      {icone && <IconeDuplo nome={icone} cor="currentColor" cor2="var(--bt-ic2)" tamanho="var(--bt-ic)" />}
      <span className="scw-bt__texto">{children}</span>
    </Peca>
  )
}

/* ------------------------------------------------------ cabeça de seção ---
   Ícone do assunto, título, apoio e ação num bloco só.
   tamanho  'tela' (o título da tela) · 'meia' (metade da tela) · 'faixa' (tira no pé ou dentro de outra seção)
   cor/det  parte forte e cor viva do ícone. Sem passar, seguem o fundo da seção.
   `nivel` 1 na página que abre pelo título. */
export function CabecaDeSecao({ id, icone, titulo, apoio, acao, tamanho = 'tela', nivel = 2, cor = 'currentColor', det = 'var(--pp-det)', className }) {
  const T = `h${nivel}`
  return (
    <header className={cls('pp-cabeca', className)} data-tam={tamanho}>
      <T id={id} className="pp-cabeca__tit scw-tit">
        {icone && <span className="pp-cabeca__ic" aria-hidden="true"><IconeSCW nome={icone} cor={cor} cor2={det} tamanho="100%" /></span>}
        <span>{titulo}</span>
      </T>
      {apoio && <p className="pp-cabeca__apoio">{apoio}</p>}
      {acao && <div className="pp-cabeca__acao">{acao}</div>}
    </header>
  )
}

/* ----------------------------------------------------------- formulário ---
   Um desenho só para os três formulários e para as buscas: pílula de 56 px, letra 17.
   ajuda = linha de apoio; erro = o que falta (troca a ajuda). `opcional` marca só o que pode ficar vazio.
   O resto das propriedades vai para o campo (name, value, onChange, autoComplete, inputMode…). */
function Moldura({ rotulo, ajuda, erro, opcional, largo, para, children }) {
  return (
    <div className={cls('pp-campo', largo && 'pp-campo--largo')} data-erro={erro ? '' : undefined}>
      <label htmlFor={para}>{rotulo}{opcional && <small> opcional</small>}</label>
      {children}
      {erro
        ? <p className="pp-campo__erro" id={`${para}-erro`}><IconeSite nome="alerta" tamanho={20} /><span>{erro}</span></p>
        : ajuda && <p className="pp-campo__ajuda" id={`${para}-ajuda`}>{ajuda}</p>}
    </div>
  )
}
const ligar = (id, ajuda, erro, opcional) => ({
  id,
  'aria-invalid': erro ? 'true' : undefined,
  'aria-describedby': erro ? `${id}-erro` : ajuda ? `${id}-ajuda` : undefined,
  'aria-required': opcional ? undefined : 'true',
})
const useCampo = (id) => { const auto = React.useId().replace(/\W/g, ''); return id || `campo-${auto}` }

export function Campo({ id, rotulo, ajuda, erro, opcional = false, largo = false, type = 'text', ...resto }) {
  const meu = useCampo(id)
  return <Moldura {...{ rotulo, ajuda, erro, opcional, largo }} para={meu}><input type={type} {...ligar(meu, ajuda, erro, opcional)} {...resto} /></Moldura>
}
export function CampoTexto({ id, rotulo, ajuda, erro, opcional = false, largo = true, rows = 3, ...resto }) {
  const meu = useCampo(id)
  return <Moldura {...{ rotulo, ajuda, erro, opcional, largo }} para={meu}><textarea rows={rows} {...ligar(meu, ajuda, erro, opcional)} {...resto} /></Moldura>
}
/* opcoes: ['Natal', …] ou [{ valor, rotulo }]. `vazio` = a primeira linha, que não conta como resposta. */
export function Escolha({ id, rotulo, ajuda, erro, opcional = false, largo = false, opcoes = [], vazio = 'Escolha', children, ...resto }) {
  const meu = useCampo(id)
  return (
    <Moldura {...{ rotulo, ajuda, erro, opcional, largo }} para={meu}>
      <select {...ligar(meu, ajuda, erro, opcional)} {...resto}>
        {vazio && <option value="">{vazio}</option>}
        {opcoes.map((o) => { const { valor = o, rotulo: nome = o } = typeof o === 'object' ? o : {}; return <option key={valor} value={valor}>{nome}</option> })}
        {children}
      </select>
    </Moldura>
  )
}
/* Busca: o mesmo campo, com a lupa dentro. `rotuloVisivel` = false só quando o título já diz o que se busca. */
export function Busca({ id, rotulo, rotuloVisivel = true, aoBuscar, value, onChange, ...resto }) {
  const meu = useCampo(id)
  return (
    <form role="search" className="pp-campo pp-busca" onSubmit={(e) => { e.preventDefault(); aoBuscar?.(value) }}>
      <label htmlFor={meu} className={rotuloVisivel ? undefined : 'scw-sr'}>{rotulo}</label>
      <div className="pp-busca__caixa">
        <input id={meu} type="search" enterKeyHint="search" autoComplete="off" value={value} onChange={onChange} {...resto} />
        <button type="submit" aria-label="Buscar"><IconeSite nome="busca" tamanho={24} /></button>
      </div>
    </form>
  )
}

/* Aviso de envio que falhou: linha inteira, logo acima do botão. */
export function Aviso({ children, acao }) {
  return <div className="pp-aviso" role="alert"><IconeSite nome="alerta" tamanho={26} /><p>{children}</p>{acao}</div>
}

/* --------------------------------------------------------------- estado ---
   Enviado, busca sem resultado, página não encontrada e erro de tela: o mesmo bloco.
   cena   'bilhete' (enviado) | 'bandeja' (não encontrada). Erro de tela e busca vazia: sem cena.
   acoes  até dois: [{ rotulo, href | aoClicar, icone, destino, tom }]
   focar  leva o leitor de tela e a rolagem ao título quando o estado troca o formulário.
   lugar  'tela' (ocupa a seção) | 'bloco' (dentro de uma coluna ou lista) */
/* A cena entra de dois jeitos. `bandeja` foi desenhada para a tela inteira: ocupa o fundo e o texto fica no lado vazio.
   `bilhete` é quadro: `cenaCor` (amarelo, ciano ou creme) tem de ser DIFERENTE do fundo da seção, senão o corte aparece. */
const COR_CENA = { amarelo: 'FDBB1A', ciano: '01AFCC', creme: 'FEF0DD' }
const CENA_CHEIA = ['bandeja']
export function Estado({ id, cena, cenaCor = 'amarelo', cenaTitulo, titulo, frase, acoes = [], link, nivel = 2, focar = false, lugar = 'tela', className }) {
  const cheia = lugar === 'tela' && CENA_CHEIA.includes(cena)
  const T = `h${nivel}`
  const tit = React.useRef(null)
  React.useEffect(() => { if (focar) tit.current?.focus() }, [focar])
  return (
    <div className={cls('pp-estado', cena && (cheia ? 'pp-estado--cheia' : 'pp-estado--cena'), className)} data-lugar={lugar} role={focar ? 'status' : undefined}>
      <div className="pp-estado__fala">
        <T id={id} ref={tit} tabIndex={-1} className="pp-estado__tit">{titulo}</T>
        {frase && <p className="pp-estado__frase">{frase}</p>}
        {acoes.length > 0 && (
          <div className="pp-acoes">
            {acoes.slice(0, 2).map(({ rotulo, aoClicar, ...a }, n) => <Botao key={rotulo} tom={n ? 'creme' : 'amarelo'} onClick={aoClicar} {...a}>{rotulo}</Botao>)}
          </div>
        )}
        {link && (link.href ? <a className="pp-link" href={link.href}>{link.rotulo}</a> : <button type="button" className="pp-link" onClick={link.aoClicar}>{link.rotulo}</button>)}
      </div>
      {cena && <div className="pp-estado__cena"><CenaDesenhada nome={cena} titulo={cenaTitulo} params={cheia ? undefined : { cor: COR_CENA[cenaCor] }} /></div>}
    </div>
  )
}

/* Carregando: chapa na cor da página; só depois de meio segundo a xícara aparece e enche. */
export function Carregando({ lugar = 'tela', texto = 'Carregando' }) {
  return (
    <div className="pp-carregando" data-lugar={lugar} role="status">
      <svg viewBox="0 0 96 84" width="96" height="84" aria-hidden="true">
        <defs><clipPath id="pp-xicara"><path d="M10 10h58v26c0 16-11 27-29 27S10 52 10 36z" /></clipPath></defs>
        <path className="a" d="M10 10h58v26c0 16-11 27-29 27S10 52 10 36z" />
        <path className="b" d="M68 17h5a13 13 0 0 1 0 26h-7l2-8h5a5 5 0 0 0 0-10h-5z" />
        <g clipPath="url(#pp-xicara)"><path className="c" d="M-40 14q10-6 20 0t20 0 20 0 20 0 20 0 20 0v60H-40z" /></g>
        <rect className="b" x="4" y="70" width="70" height="8" rx="4" />
      </svg>
      <span className="scw-sr">{texto}</span>
    </div>
  )
}

/* ------------------------------------------------------ filtro e orelha ---
   itens: [{ id, rotulo, icone? }]. `controla` = id do painel que muda.
   Filtro: troca o que se vê num quadro, em qualquer lugar. Orelha: só onde a aba emenda no painel logo abaixo.
   Opcoes: o mesmo desenho do filtro, para escolher uma resposta num formulário (não esconde conteúdo, só muda a pergunta).
   Setas do teclado andam entre as opções. */
function Abas({ tipo, resposta = false, rotulo, itens, atual, aoTrocar, controla, className }) {
  const lista = React.useRef(null)
  const tecla = (e) => {
    const passo = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    const n = itens.findIndex((i) => i.id === atual)
    const novo = e.key === 'Home' ? 0 : e.key === 'End' ? itens.length - 1 : passo ? (n + passo + itens.length) % itens.length : -1
    if (novo < 0) return
    e.preventDefault(); aoTrocar(itens[novo].id); lista.current.children[novo].focus()
  }
  return (
    <div className={cls(tipo, className)} role={resposta ? 'radiogroup' : 'tablist'} aria-label={rotulo} ref={lista} onKeyDown={tecla}>
      {itens.map((i) => (
        <button key={i.id} type="button" {...(resposta ? { role: 'radio', 'aria-checked': i.id === atual } : { role: 'tab', 'aria-selected': i.id === atual })} aria-controls={controla} tabIndex={i.id === atual ? 0 : -1} onClick={() => aoTrocar(i.id)}>
          {i.icone && <IconeDuplo nome={i.icone} cor="currentColor" cor2="var(--aba-ic)" tamanho={26} />}
          <span>{i.rotulo}</span>
        </button>
      ))}
    </div>
  )
}
export const Filtros = (p) => <Abas tipo="pp-filtros" {...p} />
export const Opcoes = (p) => <Abas tipo="pp-filtros" resposta {...p} />
export const Orelhas = (p) => <Abas tipo="pp-orelhas" {...p} />

/* ------------------------------------------------------- pausa e setas ---
   sobre: 'foto' (chapa chocolate translúcida) | 'cor' (tinta do fundo a 14%). Toque de 44 px sempre. */
export function Pausa({ pausado, aoTrocar, oQue = 'as fotos', sobre = 'foto', className }) {
  return (
    <button type="button" className={cls('pp-controle', className)} data-sobre={sobre} onClick={() => aoTrocar(!pausado)} aria-label={`${pausado ? 'Tocar' : 'Pausar'} ${oQue}`}>
      <IconeSite nome={pausado ? 'play' : 'pausa'} tamanho={20} />
    </button>
  )
}
export function Setas({ atual, total, aoIr, oQue = 'foto', sobre = 'cor', className }) {
  return (
    <div className={cls('pp-setas', className)}>
      <button type="button" className="pp-controle" data-sobre={sobre} disabled={atual <= 0} onClick={() => aoIr(atual - 1)} aria-label={`${oQue} anterior`}><IconeSite nome="seta-esquerda" tamanho={20} /></button>
      <span className="pp-setas__conta" aria-live="polite">{atual + 1} de {total}</span>
      <button type="button" className="pp-controle" data-sobre={sobre} disabled={atual >= total - 1} onClick={() => aoIr(atual + 1)} aria-label={`Próxima ${oQue}`}><IconeSite nome="seta-direita" tamanho={20} /></button>
    </div>
  )
}
