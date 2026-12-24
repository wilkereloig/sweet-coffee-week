import React from 'react'
import { TituloSecao } from '../../../components/TituloSecao'
import { FotoAcervo } from '../../../components/FotoAcervo'
import { fotosQueroParticipar } from '../../../data/imageLibrary'
import IconeSCW from '../../../components/IconeSCW'
import { CONVERSA as T } from '../../../data/conteudo/queroParticipar'
import { SEGMENTOS, INTERESSES, validateSupport } from '../../../lib/supportInterest'
import { usePropostaApoio } from '../../apoiar/usePropostaApoio'

/* ============================================================================
   A proposta da marca (manual B13). O contrato de envio é o de sempre: validação
   e gravação em src/lib/supportInterest.js, porta anti-robô em
   src/lib/enviarFormulario.js (usePropostaApoio). Campo em pílula de 54 px,
   rótulo sempre visível em cima, erro em texto embaixo do campo.
   ========================================================================= */
function Campo({ id, rotulo, erro, opcional, children }) {
  return (
    <div className="scw-form__campo">
      <label htmlFor={id}>{rotulo}{opcional && <small> ({opcional})</small>}</label>
      {children}
      {erro && <p className="scw-form__erro" id={`${id}-erro`}>{erro}</p>}
    </div>
  )
}

/* A mesma largura em que telas/participar.css reparte o formulário. */
const CELULAR = '(max-width: 900px)'
const assina = (f) => { const m = matchMedia(CELULAR); m.addEventListener('change', f); return () => m.removeEventListener('change', f) }
const ehCelular = () => matchMedia(CELULAR).matches

function FormMarca({ nota }) {
  const { form, errors, sending, state, onChange, onSubmit, recomecar } = usePropostaApoio()
  const M = T.marca
  /* No celular o formulário vira duas partes, uma por tela. O que é obrigatório
     está na primeira: com erro, ela volta antes de o foco ir ao campo. */
  const [parte, setParte] = React.useState(0)
  React.useLayoutEffect(() => { if (Object.keys(errors).length) setParte(0) }, [errors])
  const falta = React.useSyncExternalStore(assina, ehCelular, () => false) && parte === 0
  /* Na primeira parte o botão só avança; com erro, é a validação de sempre que o mostra. */
  const enviar = (e) => {
    if (!falta || !validateSupport(form).ok) return onSubmit(e)
    e.preventDefault()
    setParte(1)
    requestAnimationFrame(() => document.getElementById('cv-segmento')?.focus({ preventScroll: true }))
    return undefined
  }
  const liga = (campo, erro = errors[campo]) => ({
    id: `cv-${campo}`, name: campo, value: form[campo], onChange: onChange(campo),
    'aria-invalid': erro ? 'true' : undefined, 'aria-describedby': erro ? `cv-${campo}-erro` : undefined,
  })
  if (state === 'success') {
    return (
      <div className="scw-form__feito" role="status">
        <IconeSCW nome="sucesso" cor="#3D1308" cor2="#FEF0DD" tamanho={48} />
        <h3>{M.sucesso.titulo}</h3>
        <p>{M.sucesso.texto}</p>
        <button type="button" className="scw-saiba" onClick={recomecar}>{M.sucesso.outra}</button>
      </div>
    )
  }
  return (
    <form className="scw-form" data-parte={parte} onSubmit={enviar} noValidate>
      <div className="qp-partes" role="group" aria-label="Partes da proposta">
        {['Contato', 'Proposta'].map((nome, i) => <button key={nome} type="button" aria-pressed={parte === i} onClick={() => setParte(i)}>{i + 1}. {nome}</button>)}
      </div>
      <Campo id="cv-nome" rotulo={M.campos.nome} erro={errors.nome}><input type="text" autoComplete="name" {...liga('nome')} /></Campo>
      <Campo id="cv-empresa" rotulo={M.campos.empresa} erro={errors.empresa}><input type="text" autoComplete="organization" {...liga('empresa')} /></Campo>
      <Campo id="cv-email" rotulo={M.campos.email} erro={errors.email || errors.contato}><input type="email" inputMode="email" autoComplete="email" {...liga('email', errors.email || errors.contato)} /></Campo>
      <Campo id="cv-whatsapp" rotulo={M.campos.whatsapp} erro={errors.whatsapp}><input type="tel" inputMode="tel" autoComplete="tel" {...liga('whatsapp')} /></Campo>
      <Campo id="cv-segmento" rotulo={M.campos.segmento}>
        <select {...liga('segmento')}><option value="">{M.escolha}</option>{SEGMENTOS.map((s) => <option key={s}>{s}</option>)}</select>
      </Campo>
      <Campo id="cv-interesse" rotulo={M.campos.interesse}>
        <select {...liga('interesse')}><option value="">{M.escolha}</option>{INTERESSES.map((s) => <option key={s}>{s}</option>)}</select>
      </Campo>
      <div className="scw-form__campo scw-form__campo--largo">
        <label htmlFor="cv-mensagem">{M.campos.mensagem} <small>({M.opcional})</small></label>
        <textarea rows={3} {...liga('mensagem')} />
      </div>
      <div className="scw-form__fim">
        <button type="submit" className="scw-bt d-mesma" disabled={sending}><span className="scw-bt__texto">{sending ? M.enviando : falta ? 'Continuar' : M.enviar}</span></button>
        {state === 'error' && <p className="scw-form__erro" role="alert">{M.erro}</p>}
        {nota}
      </div>
    </form>
  )
}

export function Proposta({ ir }) {
  return (
    <section id="proposta" className="scw-secao scw-conversa-final qp-proposta" aria-labelledby="qp-proposta-titulo">
      <div>
        <TituloSecao id="qp-proposta-titulo" desenho="envelope" det="#FEF0DD">{T.marca.titulo}</TituloSecao>
        <p className="qp-registro__lead">{T.marca.texto}</p>
        <div className="qp-proposta__foto"><FotoAcervo foto={fotosQueroParticipar('proposta')} papel="cheia" /></div>
      </div>
      <div>
        <FormMarca nota={<p className="scw-form__privacidade">{T.privacidade} <a href="/privacidade" onClick={ir('/privacidade')}>{T.politica}</a>.</p>} />
      </div>
    </section>
  )
}

export default Proposta
