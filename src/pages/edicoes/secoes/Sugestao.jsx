/* O fim de Edições: a mesa posta para um tema que ainda não existe (Wilker, 25/12/2026: "a gente realmente quer saber a
   opinião das pessoas… sugerir um tema, sugerir uma casa, e vamos facilitar"). Um campo e um botão, sem nome nem e-mail.
   No computador, o que a pessoa escreve aparece na lousa do cenário; enviou, as campânulas sobem e o combo aparece.
   Cenário: Cenario.jsx com `code="proxima"` · envio: lib/sugestao.js · texto: conteudo/textos/edicoes.js › fecho.
   `/edicoes#sugerir` abre direto aqui: serve para o link do Instagram. */
import React from 'react'
import { Aviso, Botao, Campo, Opcoes } from '../../../components/pecas'
import { edicoes as T } from '../../../data/conteudo/textos/edicoes.js'
import { criarEnvioProtegido } from '../../../lib/enviarFormulario'
import { MAXIMO, enviarSugestao, valeEnviar } from '../../../lib/sugestao'
import { Cenario, coresDaCapa } from './Cenario'

export const ANCORA = 'sugerir'
const MINIMO = 3300 // o servidor descarta em silêncio o envio feito em menos de 3 s
const HORAS = 20 * 36e5 // e o de uma página aberta há mais de um dia

function useEnvio() {
  const porta = React.useRef(null)
  const abrir = () => { porta.current = { rpc: criarEnvioProtegido(), desde: Date.now() } }
  if (!porta.current) abrir()
  return async (nome, corpo) => {
    if (Date.now() - porta.current.desde > HORAS) abrir()
    const falta = MINIMO - (Date.now() - porta.current.desde)
    if (falta > 0) await new Promise((ok) => setTimeout(ok, falta))
    return porta.current.rpc(nome, corpo)
  }
}

/* A lousa: a letra diminui com o tamanho do texto. */
const corpoDaLetra = (s) => (s.length < 9 ? 74 : s.length < 18 ? 58 : s.length < 34 ? 44 : 32)

export function Sugestao({ navigate }) {
  const F = T.fecho
  const [tipo, setTipo] = React.useState('tema')
  const [texto, setTexto] = React.useState('')
  const [detalhe, setDetalhe] = React.useState('')
  const [erro, setErro] = React.useState(false)
  const [estado, setEstado] = React.useState('escreve') // escreve · enviando · enviado · erro
  const enviar = useEnvio()
  const campo = React.useRef(null), titulo = React.useRef(null)
  const D = F[tipo], enviado = estado === 'enviado'
  const go = (para) => (e) => { e.preventDefault(); navigate(para) }

  const mandar = async (e) => {
    e.preventDefault()
    if (estado === 'enviando') return
    if (!valeEnviar({ texto })) { setErro(true); campo.current.querySelector('input').focus(); return }
    setEstado('enviando')
    const r = await enviarSugestao({ tipo, texto, detalhe }, enviar)
    setEstado(r.ok ? 'enviado' : 'erro')
    if (r.ok) requestAnimationFrame(() => titulo.current?.focus({ preventScroll: true }))
  }
  const outra = (qual) => { setTipo(qual); setTexto(''); setDetalhe(''); setEstado('escreve'); requestAnimationFrame(() => campo.current?.querySelector('input').focus({ preventScroll: true })) }
  const escrever = (por) => (e) => { por(e.target.value); if (erro) setErro(false); if (estado === 'erro') setEstado('escreve') }
  const naLousa = texto.replace(/\s+/g, ' ').trim()

  return (
    <section id={ANCORA} className="pp-edicoes-fecho" data-tela="" data-fundo="laranja" style={coresDaCapa('proxima')} aria-labelledby="pp-edicoes-fecho-t">
      <Cenario code="proxima" modo="fim" noCelular="faixa" alt={F.cenario} aberta={enviado}>
        <p className="pp-edicoes-lousa" aria-hidden="true" data-vazia={naLousa ? undefined : ''}><span style={{ '--corpo': corpoDaLetra(naLousa || '?') }}>{naLousa || '?'}</span></p>
      </Cenario>
      {enviado ? (
        <div className="pp-edicoes-fecho__fala" role="status">
          <h2 id="pp-edicoes-fecho-t" ref={titulo} tabIndex={-1}>{F.enviado.titulo}</h2>
          <p>{F.enviado.texto(naLousa)}</p>
          <div className="pp-edicoes-fecho__acao">
            <Botao tom="choco" tamanho="abertura" icone={tipo === 'tema' ? 'loja' : 'tema'} onClick={() => outra(tipo === 'tema' ? 'casa' : 'tema')}>{F.enviado.agora[tipo]}</Botao>
            <button type="button" className="pp-link" onClick={() => outra(tipo)}>{F.enviado.mais[tipo]}</button>
          </div>
        </div>
      ) : (
        <form className="pp-edicoes-fecho__fala" noValidate onSubmit={mandar} aria-labelledby="pp-edicoes-fecho-t">
          <h2 id="pp-edicoes-fecho-t">{D.titulo}</h2>
          <Opcoes rotulo={F.escolha} itens={F.tipos} atual={tipo} aoTrocar={(t) => { setTipo(t); setErro(false) }} controla="pp-edicoes-campos" />
          <div id="pp-edicoes-campos" className="pp-edicoes-fecho__campos" data-escreveu={naLousa ? '' : undefined} ref={campo}>
            <div className="pp-edicoes-fecho__linha">
              <Campo rotulo={D.campo} placeholder={D.exemplo} value={texto} maxLength={MAXIMO.texto} autoComplete="off" enterKeyHint="send" erro={erro && D.erro} onChange={escrever(setTexto)} />
              <Campo opcional rotulo={D.detalhe} value={detalhe} maxLength={MAXIMO.detalhe} autoComplete="off" enterKeyHint="send" onChange={escrever(setDetalhe)} />
            </div>
            {estado === 'erro' && <Aviso>{F.falhou}</Aviso>}
          </div>
          <div className="pp-edicoes-fecho__acao">
            <Botao type="submit" tom="choco" tamanho="abertura" icone="envelope" ocupado={estado === 'enviando'}>{estado === 'enviando' ? F.enviando : F.botao}</Botao>
            {tipo === 'casa' ? <a className="pp-link" href={F.link.para} onClick={go(F.link.para)}>{F.link.texto}</a> : <p>{F.nota}</p>}
          </div>
        </form>
      )}
    </section>
  )
}
