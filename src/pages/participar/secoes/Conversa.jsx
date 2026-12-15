import React from 'react'
import { TituloSecao } from '../../../components/TituloSecao'
import { Botao } from '../../../components/Botao'
import IconeSCW from '../../../components/IconeSCW'
import { CONVERSA as T } from '../../../data/conteudo/queroParticipar'
import { PRE_CADASTRO } from '../../../data/conteudo/participar'
import { SEGMENTOS, INTERESSES } from '../../../lib/supportInterest'
import { usePropostaApoio } from '../../apoiar/usePropostaApoio'

/* ============================================================================
   11 Comece a conversa (manual B13). Uma seção, duas entradas:
   · a casa segue para o registro de interesse (/quero-participar/, página
     própria com a verificação anti-robô; ⛔ barra final obrigatória, §10.4-b);
   · a marca escreve aqui. O contrato de envio é o de sempre: validação e
     gravação em src/lib/supportInterest.js, porta anti-robô em
     src/lib/enviarFormulario.js (usePropostaApoio).
   Campo em pílula de 54 px, rótulo sempre visível em cima, erro em texto
   embaixo do campo; as opções de escolha são pílulas com ícone.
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

function FormMarca() {
  const { form, errors, sending, state, onChange, onSubmit, recomecar } = usePropostaApoio()
  const M = T.marca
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
    <form className="scw-form" onSubmit={onSubmit} noValidate>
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
        <button type="submit" className="scw-bt d-mesma" disabled={sending}>{sending ? M.enviando : M.enviar}</button>
        {state === 'error' && <p className="scw-form__erro" role="alert">{M.erro}</p>}
      </div>
    </form>
  )
}

export function Conversa({ quem, escolher, ir }) {
  return (
    <section id="conversa" className="scw-secao scw-conversa-final" aria-labelledby="qp-conversa-titulo">
      <TituloSecao id="qp-conversa-titulo" desenho="envelope" det={'#FEF0DD'}>{T.titulo}</TituloSecao>
      <div className="scw-form__escolha" role="radiogroup" aria-label={T.voce}>
        {T.opcoes.map((o) => (
          <button key={o.id} type="button" role="radio" aria-checked={quem === o.id} className={quem === o.id ? 'is-on' : undefined} onClick={() => escolher(o.id)}>
            <IconeSCW nome={o.desenho} cor="currentColor" cor2="var(--escolha-det)" tamanho={26} contorno={quem !== o.id} />
            {o.rotulo}
          </button>
        ))}
      </div>
      {quem === 'casa' ? (
        <div className="scw-form__casa">
          <p>{T.casa.texto}</p>
          <Botao desenho="loja" className="d-mesma" href={PRE_CADASTRO}>{T.casa.botao}</Botao>
          <small>{T.casa.nota}</small>
        </div>
      ) : <FormMarca />}
      <p className="scw-form__privacidade">
        {T.privacidade} <a href="/privacidade" onClick={ir('/privacidade')}>{T.politica}</a>.
      </p>
    </section>
  )
}

export default Conversa
