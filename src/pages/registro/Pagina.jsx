/* REGISTRO DO INTERESSE (/quero-participar/). Uma tela só: o recado à esquerda, as sete perguntas à direita.
   Enviou, a confirmação toma a tela inteira, e só ali aparece "indicar outra casa".
   O que vai para o banco: lib/registroDaCasa.js. `?demo` mostra a página inteira sem enviar nada. */
import React from 'react'
import { Aviso, Botao, Campo, Escolha, Estado } from '../../components/pecas'
import { useMidia } from '../../components/blocos/useMidia'
import { criarEnvioProtegido } from '../../lib/enviarFormulario'
import { VAZIO, registrarCasa } from '../../lib/registroDaCasa'
import { useTurnstile } from './useTurnstile'
import { formulario } from '../../data/conteudo/textos/formulario.js'
import '../../styles/paginas/registro.css'

const T = formulario.campos, I = T.itens
const TIPOS = ['Cafeteria', 'Confeitaria', 'Doceria', 'Casa de bolos', 'Padaria', 'Chocolateria', 'Sorveteria ou gelateria', 'Casa de chá', 'Creperia ou waffleria', 'Açaiteria', 'Bistrô ou restaurante', 'Bar ou pub', 'Hotel, pousada ou café de hotel', 'Empório ou mercearia', 'Food truck ou food bike', 'Cozinha sem loja física', 'Loja de presentes ou cesta gourmet', 'Escola ou ateliê de confeitaria', 'Outro']
const LINK = 'https://www.sweetcoffeeweek.com.br/quero-participar/'
const digitos = (v) => v.replace(/\D/g, '')
const CERTO = {
  whatsapp: (v) => digitos(v).length >= 10 && digitos(v).length <= 13,
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
  outro: (v, r) => r.tipo !== 'Outro' || v.trim(),
}
const conferir = (r) => Object.fromEntries(Object.keys(VAZIO).filter((k) => !(CERTO[k] ? CERTO[k](r[k], r) : r[k].trim())).map((k) => [k, I[k].erro]))
/* (84) 90000-0000 enquanto digita; número de fora do Brasil fica como a pessoa escreveu. */
const telefone = (v) => { const d = digitos(v); if (v.trim().startsWith('+') || d.length > 11) return v; return d.replace(/^(\d{2})(\d)/, '($1) $2').replace(/(\d)(\d{4})$/, d.length > 6 ? '$1-$2' : '$1$2') }

function Copiar({ texto, children, copiado, ...resto }) {
  const [foi, setFoi] = React.useState(false)
  const copia = async (e) => {
    const volta = e.currentTarget
    try { await navigator.clipboard.writeText(texto()) } catch { // navegador antigo ou sem permissão
      const a = Object.assign(document.createElement('textarea'), { value: texto() })
      document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); volta.focus()
    }
    setFoi(true); setTimeout(() => setFoi(false), 3000)
  }
  return <><Botao onClick={copia} {...resto}>{children}</Botao><span className="scw-sr" role="status">{foi ? copiado : ''}</span>{foi && <span className="pp-formulario-copiado" aria-hidden="true">{copiado}</span>}</>
}

function Enviado({ nome }) {
  const E = formulario.enviado, N = formulario.indicar
  return (
    <section data-tela="" data-mo-fora="" className="pp-tela pp-formulario-enviado" data-fundo="ciano" aria-labelledby="enviado">
      <Estado id="enviado" nivel={1} focar cena="bilhete" cenaCor="amarelo" cenaTitulo={E.leitor} titulo={E.titulo.replace('Seu recado\u00a0chegou', 'Seu\u00a0recado chegou')} frase={E.texto(nome)} acoes={[{ rotulo: E.botao.texto, href: E.botao.para, icone: 'edicao', destino: 'edicoes' }]} />
      <div className="pp-formulario-indica">
        <h2>{N.titulo}</h2>
        <div className="pp-acoes">
          <Botao icone="compartilhar" tom="creme" href={`https://wa.me/?text=${encodeURIComponent(`${N.mensagem} ${LINK}`)}`} target="_blank" rel="noopener">{N.botao.texto}</Botao>
          <Copiar tom="creme" icone="documento" texto={() => LINK} copiado={N.copiar.copiado}>{N.copiar.texto}</Copiar>
        </div>
      </div>
    </section>
  )
}

export default function Formulario() {
  const [r, setR] = React.useState(VAZIO), [erros, setErros] = React.useState({}), [fase, setFase] = React.useState('livre') // livre | enviando | falhou | enviado
  const [tentou, setTentou] = React.useState(0), form = React.useRef(null)
  const celular = useMidia('(max-width: 900px)')
  const { alvo: robo, token, renovar } = useTurnstile()
  /* A porta guarda a hora em que a página abriu: o servidor recusa envio em menos de 3 s. */
  const [rpc] = React.useState(() => criarEnvioProtegido({ token, armadilha: () => form.current?.elements['site-web'].value || '' }))
  const poe = (k) => (e) => {
    const novo = { ...r, [k]: k === 'whatsapp' ? telefone(e.target.value) : e.target.value }
    setR(novo)
    if (erros[k] && !conferir(novo)[k]) setErros(({ [k]: _, ...outros }) => outros)
  }
  React.useEffect(() => { if (tentou) form.current?.querySelector('[aria-invalid="true"]')?.focus() }, [tentou])
  React.useEffect(() => { // o botão desligado durante o envio perde o foco: devolve
    if (fase !== 'falhou' && fase !== 'semcodigo') return
    form.current?.querySelector('[type="submit"]').focus({ preventScroll: true })
    if (celular) form.current?.querySelector('.pp-aviso')?.scrollIntoView({ block: 'center' })
  }, [fase, celular])
  React.useLayoutEffect(() => { if (fase === 'enviado') scrollTo({ top: 0, behavior: 'instant' }) }, [fase])

  const enviar = async (e) => {
    e.preventDefault()
    if (fase === 'enviando') return
    const faltam = conferir(r)
    setErros(faltam)
    if (Object.keys(faltam).length) { setTentou((n) => n + 1); return }
    if (new URLSearchParams(location.search).has('demo')) { setFase('enviado'); return }
    /* Sem o código, o servidor descarta em silêncio: a pessoa veria "chegou" e o registro não existiria. */
    if (!token()) { setFase('semcodigo'); return }
    setFase('enviando')
    if (await registrarCasa(r, rpc)) { setFase('enviado'); return }
    renovar() // cada código vale um envio
    setFase('falhou')
  }
  const respostas = () => ['QUERO PARTICIPAR: SWEET & COFFEE WEEK', ...Object.keys(VAZIO).filter((k) => r[k].trim()).map((k) => `${k === 'outro' ? 'O que é' : I[k].rotulo}: ${r[k].trim()}`)].join('\n')

  if (fase === 'enviado') return <div className="scw-pg pp-formulario" data-leitura=""><Enviado nome={r.nome.trim().split(/\s+/)[0]} /></div>
  const liga = (k) => ({ id: `f-${k}`, name: k, rotulo: I[k].rotulo, ajuda: I[k].dica, erro: erros[k], value: r[k], onChange: poe(k) })
  const n = Object.keys(erros).length
  /* Computador: no lugar do apoio, sem empurrar os campos. Celular: em cima do botão, onde está o dedo. */
  const falhou = fase === 'semcodigo' ? <Aviso acao={<Copiar tom="creme" icone="documento" tamanho="faixa" texto={respostas} copiado={T.erro.copiado}>{T.erro.botao.texto}</Copiar>}><b>{T.semCodigo.titulo}</b> {T.semCodigo.texto}</Aviso> : fase === 'falhou' && (
    <Aviso acao={<Copiar tom="creme" icone="documento" tamanho="faixa" texto={respostas} copiado={T.erro.copiado}>{T.erro.botao.texto}</Copiar>}><b>{T.erro.titulo}</b> {T.erro.texto}</Aviso>
  )
  return (
    <div className="scw-pg pp-formulario" data-leitura="">
      <section id="formulario" data-tela="" data-mo-fora="" className="pp-tela pp-formulario-tela" data-fundo="ciano" aria-labelledby="formulario-titulo">
        <header className="pp-formulario-recado">
          <h1 id="formulario-titulo">{T.titulo.replace('o interesse', 'o\u00a0interesse')}</h1>
          {falhou && !celular ? falhou : <p className="pp-formulario-apoio">{T.apoio}</p>}
        </header>
        <form ref={form} className="pp-formulario-campos" data-fundo="creme" noValidate onSubmit={enviar} aria-labelledby="formulario-titulo">
          {/* A casa primeiro: são quatro perguntas; as três de quem responde fecham a conta com o botão embaixo. */}
          <div className="pp-formulario-bloco" role="group" aria-labelledby="f-sua-casa" data-parada="">
            <h2 id="f-sua-casa">{T.blocos[1]}</h2>
            <Campo {...liga('casa')} autoComplete="organization" placeholder={I.casa.exemplo} />
            <Escolha {...liga('tipo')} opcoes={TIPOS} vazio={I.tipo.vazio} />
            {r.tipo === 'Outro' && <Campo {...liga('outro')} maxLength={80} />}
            <Campo {...liga('instagram')} autoCapitalize="none" spellCheck={false} placeholder={I.instagram.exemplo} />
            <Campo {...liga('cidade')} autoComplete="address-level2" placeholder="Natal" />
          </div>
          <div className="pp-formulario-bloco" role="group" aria-labelledby="f-voce" data-parada="">
            <h2 id="f-voce">{T.blocos[0]}</h2>
            <Campo {...liga('nome')} autoComplete="name" />
            <Campo {...liga('whatsapp')} type="tel" inputMode="tel" autoComplete="tel-national" placeholder="(84) 90000-0000" />
            <Campo {...liga('email')} type="email" inputMode="email" autoComplete="email" placeholder={I.email.exemplo} />
          </div>
          <div className="pp-formulario-isca" aria-hidden="true"><label>Não preencha<input name="site-web" tabIndex={-1} autoComplete="off" /></label></div>
          <p className="scw-sr" role="alert">{tentou && n ? T.leitor.resumoErros(n) : ''}</p>
          <div className="pp-formulario-fim">
            {celular && falhou}
            <div ref={robo} className="pp-formulario-robo" />
            <Botao type="submit" icone="envelope" tamanho="abertura" tom="choco" ocupado={fase === 'enviando'}>{fase === 'enviando' ? T.botao.enviando : T.botao.texto}</Botao>
            <p>{T.aviso}</p>
          </div>
        </form>
        <p className="pp-formulario-privacidade">{T.privacidade.texto} <a className="pp-link" href={T.privacidade.link.para}>{T.privacidade.link.texto}</a></p>
      </section>
    </div>
  )
}
