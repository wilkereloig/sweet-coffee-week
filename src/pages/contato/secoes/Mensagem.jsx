/*
 * A mensagem, num balão: aqui quem fala é a pessoa. Rótulo real em cada campo,
 * erro junto do campo, e "enviada" só quando a gravação confirma
 * (useFormularioContato → submitContact).
 */
import React from 'react'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../../../config/channels'
import { CONTACT_SUBJECTS } from '../../../data/contactFaq'
import IconeSCW from '../../../components/IconeSCW'
import { NotaPrivacidade } from '../../../components/NotaPrivacidade'
import { FORMULARIO as F, NOME_ASSUNTO } from '../../../data/conteudo/contato'
import { idCampo, useFormularioContato } from '../useFormularioContato'

const LinkInstagram = () => <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">{INSTAGRAM_HANDLE}</a>

function Campo({ chave, form, erros, mudarCampo, dica, children }) {
  const id = idCampo(chave)
  const erro = erros[chave]
  const descricao = [dica && `${id}-dica`, erro && `${id}-erro`].filter(Boolean).join(' ')
  return (
    <div className={`scw-form__campo scw-form__campo--largo ctt-campo--${chave}`}>
      <label htmlFor={id}>{F.campos[chave].rotulo}</label>
      {dica && <p className="ctt-dica" id={`${id}-dica`}>{dica}</p>}
      {children({
        id, name: chave, value: form[chave], onChange: mudarCampo(chave), required: true,
        'aria-invalid': erro ? true : undefined, 'aria-describedby': descricao || undefined,
      })}
      {erro && <p className="scw-form__erro" id={`${id}-erro`}>{erro}</p>}
    </div>
  )
}

export function Mensagem({ assunto, comeco }) {
  const { form, erros, estado, mudarCampo, definirAssunto, enviar, recomecar } = useFormularioContato(comeco)
  const okRef = React.useRef(null)
  const envio = assunto?.envio
  React.useEffect(() => { if (envio) definirAssunto(envio) }, [envio, definirAssunto])
  /* A confirmação é mais baixa que o formulário: no celular a página encolhe e ela
     ficaria acima da tela. Só rola se não estiver inteira à vista. */
  React.useLayoutEffect(() => {
    const el = okRef.current
    if (estado !== 'ok' || !el) return
    const { top, bottom } = el.getBoundingClientRect()
    if (top < 0 || bottom > window.innerHeight) el.scrollIntoView({ block: 'center', behavior: 'instant' })
    el.focus({ preventScroll: true })
  }, [estado])

  const enviando = estado === 'enviando'
  const base = { form, erros, mudarCampo }
  const c = F.campos
  return (
    <section id="mensagem" className="ctt-mensagem" data-tela="coluna" aria-label={F.titulo} data-mo-fora>
      {estado === 'ok' ? (
        <div className="ctt-mensagem__balao scw-form__feito" role="status" tabIndex={-1} ref={okRef}>
          <IconeSCW nome="sucesso" cor="#3D1308" cor2="#FEF0DD" tamanho={48} />
          <h3>{F.okTitulo}</h3>
          <p>{F.okTexto}</p>
          <button type="button" className="scw-saiba" onClick={recomecar}>{F.okDeNovo}</button>
        </div>
      ) : (
        <div className="ctt-mensagem__balao">
          <div className="ctt-mensagem__abre">
            <h2 id="ctt-form-titulo" tabIndex={-1}>{F.titulo}</h2>
            <p className="ctt-mensagem__prazo">{F.prazo}</p>
          </div>
          <form className="scw-form" onSubmit={enviar} noValidate aria-busy={enviando || undefined} aria-labelledby="ctt-form-titulo">
            <Campo chave="subject" {...base}>
              {(p) => (
                <select {...p}>
                  <option value="">{c.subject.vazio}</option>
                  {CONTACT_SUBJECTS.map((a) => <option key={a} value={a}>{NOME_ASSUNTO[a] || a}</option>)}
                </select>
              )}
            </Campo>
            <Campo chave="message" dica={assunto?.envio === form.subject ? assunto?.dica : null} {...base}>{(p) => <textarea {...p} rows={comeco ? 6 : 4} />}</Campo>
            <Campo chave="name" {...base}>{(p) => <input {...p} type="text" autoComplete={c.name.autoComplete} />}</Campo>
            <Campo chave="email" {...base}>{(p) => <input {...p} type="email" inputMode="email" autoComplete={c.email.autoComplete} />}</Campo>
            <div className="scw-form__fim">
              <button type="submit" className="scw-bt d-contato" disabled={enviando}><span className="scw-bt__texto">{enviando ? F.enviando : F.enviar}</span></button>
              {estado === 'erro' && <p className="scw-form__erro" role="alert">{F.erro} <LinkInstagram />.</p>}
            </div>
          </form>
          <NotaPrivacidade className="ctt-mensagem__nota" texto={F.nota} />
        </div>
      )}
      <p className="ctt-mensagem__direto">{F.direto} <LinkInstagram /></p>
    </section>
  )
}

export default Mensagem
