/* CONTATO (/contato, ?assunto=, #mensagem, #imprensa), magenta. Três telas no computador:
   1 · assuntos: a coluna magenta escolhe, o painel creme responde (seis perguntas à vista antes de escolher);
   2 · mensagem, já com o assunto escolhido; depois do envio, a cena do bilhete toma o lugar do formulário;
   3 · quem faz (F2 Experience).
   "Sou da imprensa" abre mais uma: os números com a fonte e tudo o que já saiu.
   Texto: data/conteudo/textos/contato.js. Respostas: src/data/faqCentral.js. Envio: o mesmo do site. CSS: styles/paginas/contato.css. */
import React from 'react'
import '../../styles/paginas/contato.css'
import FAQ from '../../data/faqCentral.js'
import { ASSUNTOS, COMECE, NOME_ASSUNTO, PEDIDO_GUIA, RESPOSTAS } from '../../data/conteudo/contato'
import { CONTACT_SUBJECTS } from '../../data/contactFaq'
import { buscarRespostas, nomeDoTema, respostasDoAssunto } from './respostas'
import { idCampo, useFormularioContato } from './useFormularioContato'
import { rolarPara } from './rolar'
import { Realizadora } from '../../components/blocos/Realizadora'
import { useMidia } from '../../components/blocos/useMidia'
import IconeSCW from '../../components/IconeSCW'
import { semEncaixe } from '../../hooks/semEncaixe'
import { Aviso, Botao, Busca, CabecaDeSecao, Campo, CampoTexto, Escolha, Estado, Filtros } from '../../components/pecas'
import { contato } from '../../data/conteudo/textos/contato.js'

const A = contato.assuntos, I = contato.imprensa, M = contato.mensagem
const LIMITE = 14 // respostas da busca numa tela
const ROTAS = { participar: '/participar/casas', apoiar: '/participar/marcas', awards: '/sweet-awards', edicoes: '/edicoes' }
const BAIXO = '(max-width: 900px) and (max-height: 600px)' // celular de tela baixa
const fora = { target: '_blank', rel: 'noopener noreferrer' }
/* As seis à vista têm a resposta mais curta de textos/contato.js; ela vale também dentro do assunto. */
const CURTAS = Object.fromEntries(A.perguntas.map((q) => [q.id, q]))

const lerCaminho = (path) => {
  const [resto, marca = ''] = path.split('#')
  const pedido = new URLSearchParams(resto.split('?')[1] || '').get('assunto')
  const assunto = ASSUNTOS.find((a) => a.id === pedido) || (marca === I.ancora ? ASSUNTOS.find((a) => a.id === 'imprensa') : null)
  return { assunto, marca }
}
/* Escolher um assunto troca só o endereço: a página não sai do lugar e o link pode ser mandado. */
const MUDOU = 'scw-contato-assunto'
const irPara = (id) => {
  const q = new URLSearchParams(location.search)
  if (id) q.set('assunto', id); else q.delete('assunto')
  q.delete('guia')
  history.replaceState(history.state, '', `/contato${q.size ? `?${q}` : ''}`)
  dispatchEvent(new Event(MUDOU))
}
const naBarra = () => `/contato${location.search}${location.hash}`
/* Do Guia, o link chega com o pedido começado (`?assunto=casa&guia`): a mensagem já vem escrita. */
const doGuia = () => new URLSearchParams(location.search).has('guia')
let porToque = false // foi um botão daqui que mudou o endereço: ele mesmo já rola
const escrever = (e) => { e?.preventDefault(); rolarPara(M.ancora, M.ancora) }

/* ------------------------------------------------------------ respostas --- */
function linkDe(q, jaTem) {
  const curta = CURTAS[q.id]
  if (curta) return curta.link ? { texto: curta.link.texto, href: curta.link.para, ...fora } : null
  const l = q.link && FAQ.links[q.link]
  if (!l) return null
  if (l.url) return { texto: l.label, href: l.url, ...fora }
  if (l.rota === 'contato' || l.ancora === '#mensagem') return { texto: l.label, href: '#mensagem', onClick: escrever }
  return ROTAS[l.rota] && ROTAS[l.rota] !== jaTem ? { texto: l.label, href: ROTAS[l.rota] } : null
}
function Pergunta({ q, aberta, fixa, alternar, Nivel, jaTem }) {
  const curta = CURTAS[q.id]
  const { texto, ...link } = linkDe(q, jaTem) || {}
  const paragrafos = curta ? [curta.r] : q.r
  return (
    <li className={aberta || fixa ? 'is-aberta' : undefined}>
      <Nivel>
        {fixa ? <span className="pp-contato-perg">{curta?.p || q.p}</span> : (
          <button type="button" className="pp-contato-perg" id={`faq-b-${q.id}`} aria-expanded={aberta} aria-controls={`faq-p-${q.id}`} onClick={alternar}>
            <span>{curta?.p || q.p}</span><i className="scw-perguntas__sinal" aria-hidden="true" />
          </button>
        )}
      </Nivel>
      <div className="scw-perguntas__resposta" id={`faq-p-${q.id}`} {...(aberta || fixa ? {} : { inert: '' })}>
        <div>{paragrafos.map((r) => <p key={r}>{r}</p>)}{texto && <p><a className="pp-link" {...link}>{texto}</a></p>}</div>
      </div>
    </li>
  )
}
/* `jaTem`: o destino que já é o botão do painel não se repete dentro da resposta.
   Uma resposta aberta por vez, para o painel não passar da tela. Até três perguntas: tudo aberto. */
function Lista({ itens, colunas = 1, abrir = true, Nivel = 'h3', jaTem }) {
  const fixa = itens.length <= 3
  const [aberta, setAberta] = React.useState(abrir ? itens[0]?.id : null)
  const meio = Math.ceil(itens.length / colunas)
  return (
    <div className="pp-contato-lista" data-colunas={colunas} data-fixa={fixa ? '' : undefined}>
      {Array.from({ length: colunas }, (_, c) => (
        <ul key={c}>
          {itens.slice(c * meio, (c + 1) * meio).map((q) => <Pergunta key={q.id} q={q} Nivel={Nivel} jaTem={jaTem} fixa={fixa} aberta={aberta === q.id} alternar={() => setAberta(aberta === q.id ? null : q.id)} />)}
        </ul>
      ))}
    </div>
  )
}

/* ------------------------------------------------------- texto da imprensa --- */
function TextoPronto({ comLink = true }) {
  const [copiado, setCopiado] = React.useState(false)
  const texto = React.useRef(null)
  React.useEffect(() => { if (!copiado) return undefined; const t = setTimeout(() => setCopiado(false), 4000); return () => clearTimeout(t) }, [copiado])
  const copiar = async () => {
    try { await navigator.clipboard.writeText(I.paragrafos.join('\n\n')) } catch {
      /* Navegador sem permissão de copiar: seleciona o texto e tenta do jeito antigo. */
      const r = document.createRange(); r.selectNodeContents(texto.current)
      const s = getSelection(); s.removeAllRanges(); s.addRange(r)
      if (!document.execCommand('copy')) return
      s.removeAllRanges()
    }
    setCopiado(true)
  }
  return (
    <div className="pp-contato-pronto">
      <blockquote ref={texto}>{I.paragrafos.map((t) => <p key={t}>{t}</p>)}</blockquote>
      <div className="pp-acoes">
        <Botao icone="documento" tom="amarelo" onClick={copiar}><span aria-live="polite">{copiado ? I.botao.copiado : I.botao.texto}</span></Botao>
        {comLink && <a className="pp-link" href="#mensagem" onClick={escrever}>{I.link.texto}</a>}
      </div>
    </div>
  )
}

/* ---------------------------------------------------------- 1 · assuntos --- */
const Tit = ({ children, apoio }) => <header className="pp-contato-painel__topo"><h2 id="ctt-painel-t" tabIndex={-1}>{children}</h2>{apoio && <p>{apoio}</p>}</header>
function Painel({ assunto, busca, cel }) {
  const baixo = useMidia(BAIXO)
  const [tema, setTema] = React.useState('')
  const achados = React.useMemo(() => (busca.trim() ? buscarRespostas(busca) : null), [busca])
  React.useEffect(() => { setTema('') }, [assunto])
  const pe = <button type="button" className="pp-link" onClick={escrever}>{M.titulo.replace('.', '')}</button>

  if (achados) {
    const vistos = cel ? achados : achados.slice(0, LIMITE)
    const n = achados.length
    return (
      <>
        <Tit apoio={<span role="status">{n ? `${n} ${n === 1 ? 'resposta' : 'respostas'} com “${busca.trim()}”.${n > vistos.length ? ` Aqui estão as ${vistos.length} primeiras.` : ''}` : A.busca.vazio}</span>}>{RESPOSTAS.tituloBusca}</Tit>
        {n > 0 && <Lista key={busca} itens={vistos} colunas={vistos.length > 7 && !cel ? 2 : 1} abrir={vistos.length < 8} />}
        {!n && <Lista key="comece" itens={A.perguntas} abrir={false} />}
        <footer>{pe}</footer>
      </>
    )
  }
  if (assunto?.id === 'imprensa') {
    return (
      <>
        <Tit apoio={I.apoio}>{I.titulo.replace(/\.$/, "")}</Tit>
        <TextoPronto />
        <Lista key="imprensa" itens={respostasDoAssunto(assunto)} abrir={false} colunas={cel ? 1 : 2} />
      </>
    )
  }
  if (!assunto) {
    return (
      <>
        <Tit>{COMECE.titulo}</Tit>
        {/* No celular baixo a primeira começa fechada: as seis perguntas à vista de uma vez. */}
        <Lista key="comece" itens={A.perguntas} abrir={!baixo} />
        <footer>{pe}</footer>
      </>
    )
  }
  const temas = assunto.cats?.length > 1 ? assunto.cats.map((id) => ({ id, rotulo: nomeDoTema(id) })) : null
  const atual = tema || temas?.[0].id
  const { caminho } = assunto
  const acao = caminho?.botao && <Botao tamanho="faixa" icone={caminho.icone} destino="participar" href={caminho.rota}>{caminho.botao}</Botao>
  const itens = respostasDoAssunto(assunto, atual)
  return (
    <>
      <div className="pp-contato-painel__caminho"><Tit apoio={caminho?.texto}>{assunto.titulo}</Tit>{acao}</div>
      {temas && !cel && <Filtros rotulo={RESPOSTAS.abas} itens={temas} atual={atual} aoTrocar={setTema} controla="ctt-respostas" />}
      {/* No celular nada fica atrás de aba: os temas vêm um embaixo do outro. */}
      {temas && cel
        ? temas.map((t, n) => <div key={t.id} className="pp-contato-tema" role="region" data-parada={n ? '' : undefined} aria-labelledby={`tema-${t.id}`}><h3 id={`tema-${t.id}`}>{t.rotulo}</h3><Lista itens={respostasDoAssunto(assunto, t.id)} abrir={!n} Nivel="h4" /></div>)
        : <div id="ctt-respostas" role={temas ? 'tabpanel' : undefined}><Lista key={`${assunto.id}-${atual}`} itens={itens} jaTem={caminho?.rota} colunas={itens.length > 7 && !cel ? 2 : 1} abrir={itens.length < 8 || cel} /></div>}
      <footer>{pe}</footer>
    </>
  )
}

function Assuntos({ assunto, cel, aoEscrever }) {
  const [busca, setBusca] = React.useState('')
  const descer = () => requestAnimationFrame(() => { if (cel) rolarPara('ctt-painel', 'ctt-painel-t') })
  const escolher = (a) => () => {
    setBusca('')
    porToque = true
    if (a.id === 'opiniao') { irPara(a.id); aoEscrever(a); return }
    irPara(a.id === assunto?.id && !busca && !cel ? null : a.id)
    descer()
  }
  const nenhum = Boolean(busca.trim())
  return (
    <section className="pp-tela pp-contato-tela" data-tela="" data-fundo="magenta" aria-labelledby="ctt-t">
      <div className="pp-contato-lado">
        <h1 id="ctt-t">{A.partes.antes}<em>{A.partes.destaque}</em>{A.partes.depois}</h1>
        <div className="pp-contato-assuntos" role="group" aria-label={A.leitor.assuntos}>
          {A.lista.map(({ id, rotulo, dentro }) => {
            const a = ASSUNTOS.find((x) => x.id === id)
            const direto = id === 'opiniao'
            return (
              <button key={id} type="button" aria-pressed={direto ? undefined : a === assunto && !nenhum} aria-controls={direto ? M.ancora : 'ctt-painel'} onClick={escolher(a)}>
                <IconeSCW nome={a.icone} cor="var(--ic)" cor2="var(--ic2)" tamanho="100%" /><span>{rotulo}<small>{dentro}</small></span>
              </button>
            )
          })}
        </div>
        <Busca id="ctt-busca" rotulo={A.busca.rotulo} rotuloVisivel={false} placeholder={A.busca.dica} value={busca} onChange={(e) => setBusca(e.target.value)} aoBuscar={(v) => { if (v.trim()) { document.activeElement?.blur(); descer() } }} />
      </div>
      <div id="ctt-painel" className="pp-contato-painel" data-fundo="creme" data-parada="" role="region" aria-labelledby="ctt-painel-t">
        <Painel assunto={assunto?.id === 'opiniao' ? null : assunto} busca={busca} cel={cel} />
      </div>
    </section>
  )
}

/* ----------------------------------------- números e publicações, só na imprensa --- */
function Imprensa() {
  const baixo = useMidia(BAIXO)
  const { numeros: N, materias: P } = I
  return (
    <section id={I.ancora} className="pp-tela pp-contato-imprensa" data-tela="" data-fundo="bege" aria-label={ASSUNTOS.find((a) => a.id === 'imprensa').titulo}>
      <div className="pp-contato-numeros">
        <CabecaDeSecao tamanho="faixa" icone="lapis" titulo={N.titulo} />
        <dl>{N.lista.map((n, i) => <div key={n.valor} data-parada={baixo && i === 4 ? '' : undefined}><dt>{n.valor}</dt><dd>{n.texto} <span>Fonte: {n.fonte.replace(/^[AES]/, (l) => l.toLowerCase())}</span></dd></div>)}</dl>
      </div>
      <div className="pp-contato-materias" data-parada="">
        <CabecaDeSecao tamanho="faixa" icone="imprensa" titulo={P.titulo} apoio={P.apoio} />
        <ul>
          {P.lista.map((m) => (
            <li key={m.para}><a href={m.para} {...fora} aria-label={P.leitor(m)}><b>{m.veiculo}, {m.ano}</b><span>{m.texto}</span></a></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------- 2 · mensagem --- */
function Mensagem({ f, assunto }) {
  const { form, erros, estado, mudarCampo, enviar, recomecar } = f
  const enviado = estado === 'ok'
  const campo = (chave) => ({ id: idCampo(chave), name: chave, value: form[chave], onChange: mudarCampo(chave), rotulo: M.campos[chave].rotulo, erro: erros[chave] && M.campos[chave].erro })
  /* A confirmação toma o lugar do formulário: vai para o alto da tela, à vista. */
  React.useEffect(() => { if (enviado) requestAnimationFrame(() => rolarPara(M.ancora)) }, [enviado])
  const tema = assunto?.envio === form.subject ? assunto : ASSUNTOS.find((a) => a.envio === form.subject && a.envio !== 'Outro assunto')
  const dica = M.dicas[tema?.id]
  return (
    <section id={M.ancora} tabIndex={-1} className="pp-tela pp-contato-mensagem" data-tela="" data-fundo="amarelo" aria-labelledby="ctt-form-t">
      {enviado ? (
        <Estado id="ctt-form-t" cena="bilhete" cenaCor="creme" cenaTitulo={M.enviado.leitor} focar titulo={M.enviado.titulo.replace('Seu recado\u00a0chegou', 'Seu\u00a0recado chegou')} frase={M.enviado.texto}
          acoes={[{ rotulo: M.enviado.botao.texto, href: M.enviado.botao.para, icone: 'casa', tom: 'choco' }]} link={{ rotulo: M.enviado.link.texto, aoClicar: recomecar }} />
      ) : (
        <>
          <div className="pp-contato-convite">
            <CabecaDeSecao id="ctt-form-t" icone="envelope" titulo={M.titulo} apoio={M.apoio} />
            {/* O que escrever em cada caso: com isso a organização responde de primeira. */}
            <dl>
              {Object.entries(M.dicas).map(([id, texto]) => {
                const a = ASSUNTOS.find((x) => x.id === id)
                return <div key={id} className={tema?.id === id ? 'is-atual' : undefined}><IconeSCW nome={a.icone} cor="var(--scw-choco)" cor2="var(--scw-magenta)" tamanho="100%" /><dt>{A.lista.find((x) => x.id === id).rotulo}</dt><dd>{texto}</dd></div>
              })}
            </dl>
            <p>{M.direto.texto} <a className="pp-link" href={M.direto.link.para} {...fora}>{M.direto.link.texto}</a></p>
          </div>
          <form className="pp-contato-form" noValidate onSubmit={enviar} aria-labelledby="ctt-form-t">
            <Escolha {...campo('subject')} largo vazio={M.campos.subject.vazio} opcoes={CONTACT_SUBJECTS.map((v) => ({ valor: v, rotulo: NOME_ASSUNTO[v] || v }))} />
            <CampoTexto {...campo('message')} rows={5} placeholder={dica} />
            <Campo {...campo('name')} autoComplete="name" />
            <Campo {...campo('email')} type="email" inputMode="email" autoComplete="email" />
            {estado === 'erro' && <Aviso>{M.erro.antes} <a href={M.erro.link.para} {...fora}>{M.erro.link.texto}</a>.</Aviso>}
            <div className="pp-contato-form__fim">
              <Botao type="submit" tamanho="abertura" tom="choco" icone="envelope" ocupado={estado === 'enviando'}>{estado === 'enviando' ? M.botao.enviando : M.botao.texto}</Botao>
              <p>{M.nota}</p>
            </div>
          </form>
        </>
      )}
    </section>
  )
}

/* Schema FAQPage — da MESMA fonte que a tela, com todas as perguntas (inclusive as
   que a tela ainda não mostrou). */
function useSchemaFaq() {
  React.useEffect(() => {
    const anterior = document.getElementById('faq-schema')
    if (anterior) anterior.remove()
    const tag = document.createElement('script')
    tag.type = 'application/ld+json'
    tag.id = 'faq-schema'
    tag.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.perguntas.map((q) => ({
        '@type': 'Question',
        name: q.p,
        acceptedAnswer: { '@type': 'Answer', text: (q.r || []).join(' ') },
      })),
    })
    document.head.appendChild(tag)
    return () => tag.remove()
  }, [])
}

/* ------------------------------------------------------------------ página --- */
export function ContatoPage() {
  const [path, setPath] = React.useState(naBarra)
  React.useEffect(() => {
    const ler = () => { if (location.pathname.startsWith('/contato')) setPath(naBarra()) }
    addEventListener(MUDOU, ler); addEventListener('popstate', ler); addEventListener('hashchange', ler)
    return () => { removeEventListener(MUDOU, ler); removeEventListener('popstate', ler); removeEventListener('hashchange', ler) }
  }, [])
  useSchemaFaq()
  const { assunto, marca } = React.useMemo(() => lerCaminho(path), [path])
  const cel = useMidia('(max-width: 900px)')
  const [guia] = React.useState(doGuia)
  const f = useFormularioContato(guia ? PEDIDO_GUIA : '')
  const { definirAssunto } = f
  /* Quem escolhe um assunto já encontra o campo preenchido na mensagem. */
  React.useEffect(() => { if (assunto) definirAssunto(assunto.envio) }, [assunto, definirAssunto])
  React.useEffect(() => {
    if (porToque) { porToque = false; return undefined }
    const alvo = guia || marca === M.ancora || assunto?.id === 'opiniao' ? M.ancora : marca === I.ancora ? I.ancora : null
    if (!alvo || !(guia || path.includes(alvo === I.ancora || marca ? '#' : 'opiniao'))) return undefined
    const t = setTimeout(() => { semEncaixe(); document.getElementById(alvo)?.scrollIntoView({ behavior: 'instant' }) }, 400)
    return () => clearTimeout(t)
  }, [path]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="scw-pg pp-contato" data-leitura={cel ? '' : undefined} data-mo-fora>
      <Assuntos assunto={assunto} cel={cel} aoEscrever={() => requestAnimationFrame(() => escrever())} />
      {assunto?.id === 'imprensa' && <Imprensa />}
      <Mensagem f={f} assunto={assunto} />
      <Realizadora id="ctt-f2" comContato />
    </div>
  )
}
