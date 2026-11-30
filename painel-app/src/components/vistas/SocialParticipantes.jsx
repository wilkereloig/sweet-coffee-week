import React from 'react'
import { rpc, SUPABASE_URL } from '../../lib/rpc'
import { CHAVE_SESSAO } from '../../../../src/lib/adminAccess'
import { Folha } from '../Folha'
import { useNomeDaTela } from '../Trilha'
import { Carregando, Erro, Vazio, Selo, Botao, Secao, LogoMarca } from '../ui'
import { confirmar } from '../Confirmar'
import { Autor } from '../Avatar'
import { urlLogo } from '../../lib/logos'
import { baixarArquivo, arquivadoFora, TEXTO_ARQUIVADO } from '../../lib/redesArquivos'
import * as R from '../../lib/redes'
import { textoHorarioFestival } from '../../lib/publicacao'
import { traduzirRedes } from './RedesFicha'
import { usePendencia } from '../../lib/pendencias'
import { useSincronizar, useGuarda } from '../../lib/sync/react'
import { AvisoMudancaExterna } from '../AvisoMudancaExterna'
import { useLeitura } from '../../lib/leituraVivaReact'
import { textoDoCombo, textoDeTodos } from '../../lib/combosTexto'
import { paraTexto, contarAlteracoes } from '../../lib/alteracoesCampo'
import { resumoDeLinhas, datasDoFestival } from '../../lib/horarioFestival'
import { gerarWordCombos } from '../../lib/combosWord'
import { CartaoParticipante } from './social/CartaoParticipante'
import '../../styles/social-combos.css'

/*
 * Social media › Participantes (17/10/2026): a ficha EDITORIAL de cada casa —
 * logo, marca, tema, combo, componentes, fotos, unidades e serviço — para quem
 * escreve as postagens. É o MESMO registro da ficha do participante, lido pela
 * projeção pública (`montar_publico`): sem telefone, e-mail, CNPJ, custos nem
 * pagamento. Não é outro cadastro de combo.
 *
 * Editar (editorial.editar): nome, descrição e proposta do combo; nome e
 * descrição dos componentes. ⚠️ A versão publicada no site NÃO muda — o combo
 * aprovado fica marcado "alterado depois da aprovação" e a curadoria revisa.
 * Copiar a descrição para uma legenda cria um texto independente: mudar o
 * combo depois não reescreve legenda nenhuma.
 */

const lerSenha = () => { try { return sessionStorage.getItem(CHAVE_SESSAO) || '' } catch { return '' } }
const ALVO = { vista: 'social', aba: 'participantes' }
export const CHAVE_NOVA_POSTAGEM = 'scw_social_nova_postagem'
const fotoUrl = (path) => (path ? SUPABASE_URL + '/storage/v1/object/public/edicao-publico/' + path.split('/').map(encodeURIComponent).join('/') : null)
const PAPEL_FOTO = { combo_principal: 'Principal do combo', combo_galeria: 'Galeria do combo', item: 'Componente', loja: 'Loja' }
const TIPO_ITEM = { doce: 'Doce', salgado: 'Salgado', bebida: 'Bebida' }
const LIMITES = { combo_nome: 80, combo_descricao: 5000, combo_proposta: 2000, item_nome: 80, item_descricao: 5000 }
const ROTULO = { combo_nome: 'Nome do combo', combo_descricao: 'Descrição do combo', combo_proposta: 'Proposta / apresentação editorial' }
const n = (v) => (v == null ? '' : String(v))

const ERROS = {
  versao_desatualizada: 'A marca ou outra pessoa salvou este combo enquanto você editava.',
  campo_invalido: 'Esse campo não é editável por aqui.',
  texto_longo: 'Um dos textos passou do limite.',
  item_invalido: 'Um componente não pertence a este combo. Atualize a ficha.',
}
const traduzir = (m) => { for (const [k, v] of Object.entries(ERROS)) if (String(m).includes(k)) return v; return traduzirRedes(m) }

// O que mudou no formulário em relação ao lido (só isso vai ao servidor) vive em lib/redes.js (R.mudancasEditoriais).

function TextoCopiavel({ texto, rotulo, onCopiado }) {
  const [ok, setOk] = React.useState(false)
  React.useEffect(() => { if (!ok) return undefined; const t = setTimeout(() => setOk(false), 2500); return () => clearTimeout(t) }, [ok])
  if (!texto) return <p className="ui-nota">Sem {rotulo.toLowerCase()} cadastrada.</p>
  return (
    <div className="sp-texto">
      <p>{texto}</p>
      <Botao variante="secundario" icone={ok ? 'feito' : 'copiar'}
        onClick={() => navigator.clipboard.writeText(texto).then(() => { setOk(true); onCopiado(rotulo + ' copiada.') }, () => onCopiado('Não consegui copiar. Selecione o texto e copie à mão.'))}>
        {ok ? 'Copiada' : 'Copiar ' + rotulo.toLowerCase()}
      </Botao>
    </div>
  )
}

function FichaEditorial({ participacaoId, pode, navegar, onFechar, onMudou }) {
  const [f, setF] = React.useState(null)
  const [erro, setErro] = React.useState(null)
  // Combo em edição (null = ninguém editando): registro em três vias (R.reduzirEditorial). A releitura — por sinal da marca
  // ou de outra pessoa, reconexão — NUNCA troca o que a pessoa digitou; o que ela não tocou acompanha o servidor; o mesmo
  // campo mudado dos dois lados vira conflito e ela escolhe. Salvar manda o que ela mudou, com o que o servidor tem como "esperado".
  const [reg, despachar] = React.useReducer(R.reduzirEditorial, null)
  const [salvando, setSalvando] = React.useState(false)
  const [aviso, setAviso] = React.useState('')
  const [erroAcao, setErroAcao] = React.useState(null)
  const [falhaBaixa, setFalhaBaixa] = React.useState(null) // { fonte, nome } que não baixou
  const baixar = (fonte, nome) => { setFalhaBaixa(null); baixarArquivo(fonte, nome).catch((e) => setFalhaBaixa({ fonte, nome, arquivado: arquivadoFora(e) })) }

  // Só a leitura MAIS NOVA vale (resposta velha, ficha fechada ou conta trocada não escrevem). Silenciosa: depois da
  // primeira carga nada vira "Carregando…"; se falhar, a ficha continua com o que tem. Devolve a resposta · null (falhou)
  // · undefined (atrasada, já substituída).
  const guarda = useGuarda()
  const carregar = React.useCallback(async () => {
    const vale = guarda()
    try {
      const r = await rpc('editorial_ficha', { p_secret: lerSenha(), p_participacao: participacaoId })
      if (!vale()) return undefined
      setF(r); setErro(null)
      despachar({ tipo: 'servidor', servidor: R.achatarEditavel(r.editavel) }) // sem edição aberta não faz nada
      return r
    } catch (e) { if (!vale()) return undefined; setErro(e.message); return null }
  }, [participacaoId, guarda])
  React.useEffect(() => { carregar() }, [carregar])
  // A marca, a curadoria ou outra pessoa mexeram no combo, na casa, nas fotos, nas unidades ou na versão do site; ou saiu postagem.
  useSincronizar(['editorial', 'participantes', 'cadastro', 'unidades', 'publicacao', 'logos', 'redes'], async () => { if ((await carregar()) === null) throw new Error('editorial_ficha') })
  React.useEffect(() => { if (!aviso) return undefined; const t = setTimeout(() => setAviso(''), 4000); return () => clearTimeout(t) }, [aviso])

  const editando = !!reg
  const lido = reg && f ? R.aEditavel(reg.base, f.editavel) : null // o que ela viu confirmado (o "esperado" do servidor)
  const form = reg && f ? R.aEditavel(reg.local, f.editavel) : null // o que está na tela
  const mudou = lido && form ? R.mudancasEditoriais(lido, form) : {}
  const sujo = Object.keys(mudou).length > 0
  const conflitos = reg ? Object.keys(reg.conflitos) : []
  const pend = usePendencia(sujo, { rotulo: 'Combo de “' + ((f && f.marca) || 'participante') + '”: edição não salva', salvar: () => salvar() })
  // Registro aberto que mudou por fora e pede escolha: o indicador de sincronização e o "Atualizar agora" ficam sabendo.
  React.useEffect(() => { if (conflitos.length) pend.sinalizarExterno(); else pend.limparExterno() }, [conflitos.length > 0, f && f.marca]) // eslint-disable-line react-hooks/exhaustive-deps

  function editar() {
    despachar({ tipo: 'iniciar', editavel: f.editavel })
    setErroAcao(null)
  }
  const set = (campo, valor) => despachar({ tipo: 'editar', campo, valor })
  async function salvar() {
    if (!reg || !f) return true
    if (conflitos.length) { setErroAcao('Escolha acima qual versão vale nos campos que mudaram antes de salvar.'); return false }
    if (!sujo) { despachar({ tipo: 'sair' }); return true }
    setSalvando(true); setErroAcao(null)
    try {
      const r = await rpc('editorial_salvar', { p_secret: lerSenha(), p_participacao: participacaoId, p_esperado: lido, p_dados: mudou })
      setF(r); despachar({ tipo: 'sair' })
      setAviso('Salvo. A versão do site não mudou — a curadoria foi avisada para revisar.')
      onMudou()
      return true
    } catch (e) {
      if (/versao_desatualizada/.test(e.message)) {
        // Salvaram o mesmo texto antes: traz o combo de agora; a mesclagem separa o que acompanha do que conflita.
        await carregar()
        setErroAcao(ERROS.versao_desatualizada + ' Veja o que mudou acima.')
      } else setErroAcao(traduzir(e.message))
      return false
    } finally { setSalvando(false) }
  }
  // Toda saída da ficha (X, Esc, criar postagem, ficha completa, abrir postagem) pergunta se há texto não salvo.
  async function sair(fn) {
    if (sujo) await new Promise((ok) => setTimeout(ok, 30))
    if (sujo && !(await confirmar('Sair sem salvar? O texto que você digitou no combo se perde.', { acao: 'Sair sem salvar' }))) return
    fn()
  }
  const fechar = () => sair(onFechar)
  function criarPostagem(comDescricao) {
    // Texto copiado AGORA: a legenda nasce independente do combo.
    const legenda = comDescricao ? [f.editavel.combo_nome, f.editavel.combo_descricao].filter(Boolean).join('\n\n') : ''
    // O @ da casa já entra nas menções (a pessoa só confere).
    const mencoes = R.arrobaDe(f.atual && f.atual.casa && f.atual.casa.instagram)
    try { sessionStorage.setItem(CHAVE_NOVA_POSTAGEM, JSON.stringify({ participante_id: f.participante_id, edicao_codigo: f.edicao_codigo, legenda, mencoes, titulo: f.marca })) } catch { /* modo privado */ }
    sair(() => navegar({ vista: 'social', aba: 'planejamento', filtros: { item: 'novo', volta: 'part:' + f.participante_id + ':' + (f.edicao_codigo || '') } }))
  }

  if (!f) {
    return <Folha aberto titulo="Participante" sub="Carregando…" onFechar={onFechar} larga="ampla" cheia>
      {erro ? <Erro texto={traduzir(erro)} onTentar={carregar} /> : <Carregando linhas={6} />}
    </Folha>
  }
  const casa = (f.atual && f.atual.casa) || {}
  const combo = (f.atual && f.atual.combo) || {}
  const pub = f.publicado && f.publicado.conteudo && f.publicado.conteudo.combo
  const difere = pub && (n(pub.nome) !== n(combo.nome) || n(pub.descricao) !== n(combo.descricao))
  const unidades = (f.atual && f.atual.unidades) || []
  const podeEditar = pode('editorial.editar')
  const rotulosCombo = { ...ROTULO, ...Object.fromEntries((f.editavel.itens || []).flatMap((it) => [
    ['item:' + it.id + ':nome', (TIPO_ITEM[it.tipo] || 'Componente') + ' — nome'], ['item:' + it.id + ':descricao', (TIPO_ITEM[it.tipo] || 'Componente') + ' — descrição']])) }
  // Rótulo por htmlFor (o texto digitado num textarea dentro do <label> entraria no nome acessível).
  const idDe = (k) => 'sp-' + participacaoId + '-' + k
  const campoCombo = (k, linhas) => (
    <div className="og-campo sp-campo" key={k}>
      <span><label htmlFor={idDe(k)}>{ROTULO[k]}</label></span>
      {linhas ? <textarea id={idDe(k)} rows={linhas} maxLength={LIMITES[k]} value={n(form[k])} onChange={(e) => set(k, e.target.value)} />
        : <input id={idDe(k)} maxLength={LIMITES[k]} value={n(form[k])} onChange={(e) => set(k, e.target.value)} />}
      <small className="rd-campo__nota">{n(form[k]).length}/{LIMITES[k]}</small>
    </div>
  )

  return (
    <Folha aberto titulo={f.marca} sub={[f.tema ? 'Tema: ' + f.tema : 'Sem tema definido', f.edicao_codigo].filter(Boolean).join(' · ')} onFechar={fechar} larga="ampla" cheia>
      <div className="sp-ficha">
        <header className="sp-cabeca">
          <div className="sp-logo">
            <LogoMarca url={casa.logo ? urlLogo(casa.logo.path) : null} nome={f.marca} tamanho={72} />
            {casa.logo && casa.logo.path && <Botao variante="secundario" icone="baixar" soIcone aria-label={'Baixar a logo de ' + f.marca}
              onClick={() => baixar({ bucket: 'logos', path: casa.logo.path }, (f.marca + '-logo.' + (casa.logo.path.split('.').pop() || 'png')).replace(/\s+/g, '-').toLowerCase())}>Baixar logo</Botao>}
          </div>
          <div>
            <p className="sp-cabeca__selos">
              <Selo dominio="combo" valor={f.combo_status} />
              {f.alterado_apos_aprovacao ? <Selo tom="atencao">Alterado depois da aprovação</Selo>
                : f.publicado ? <Selo tom="ok">No site (versão {f.publicado.versao})</Selo> : <Selo tom="neutro">Ainda não está no site</Selo>}
            </p>
            <p className="sp-cabeca__info">{[f.tema_edicao && 'Tema da edição: ' + f.tema_edicao, casa.instagram && 'Instagram: ' + (R.arrobaDe(casa.instagram) || casa.instagram)].filter(Boolean).join(' · ')}</p>
          </div>
          <div className="ui-acoes">
            {pode('redes.editar') && <Botao icone="mais" variante="destaque" onClick={() => criarPostagem(false)}>Criar postagem</Botao>}
            {pode('redes.editar') && f.editavel.combo_descricao && <Botao variante="secundario" icone="copiar" onClick={() => criarPostagem(true)}>Criar postagem com a descrição</Botao>}
            {pode('dado.ler') && <Botao variante="secundario" icone="ficha" onClick={() => sair(() => navegar({ vista: 'participantes', aba: 'lista', filtros: { item: f.participante_id } }))}>Ficha completa</Botao>}
          </div>
        </header>
        {aviso && <p className="og-aviso" role="status">{aviso}</p>}
        {falhaBaixa && (
          <div className="og-aviso rd-falha" role="alert">
            <p>{falhaBaixa.arquivado ? 'O original “' + falhaBaixa.nome + '” ' + TEXTO_ARQUIVADO : 'Não consegui baixar “' + falhaBaixa.nome + '”. Confira a conexão.'}</p>
            <div className="ui-acoes">
              {!falhaBaixa.arquivado && <Botao icone="atualizar" onClick={() => baixar(falhaBaixa.fonte, falhaBaixa.nome)}>Tentar de novo</Botao>}
              <Botao variante="secundario" icone="fechar" soIcone aria-label="Fechar o aviso" onClick={() => setFalhaBaixa(null)}>Fechar</Botao>
            </div>
          </div>
        )}

        {reg && (
          <AvisoMudancaExterna rotulos={rotulosCombo} quem="outra pessoa"
            registro={{
              conflitos: reg.conflitos, adotados: reg.adotados,
              adotar: (c) => despachar({ tipo: 'adotar', campo: c }), manter: (c) => despachar({ tipo: 'manter', campo: c }),
              adotarTodos: () => despachar({ tipo: 'adotarTodos' }), manterTodos: () => despachar({ tipo: 'manterTodos' }),
              dispensar: () => despachar({ tipo: 'dispensar' }),
            }} />
        )}

        <Secao titulo="Combo" nota="O que está no cadastro agora. A versão do site só muda quando a curadoria publica de novo."
          acoes={podeEditar && !editando ? <Botao variante="secundario" icone="editar" soIcone aria-label="Editar os textos do combo" onClick={editar}>Editar textos</Botao> : null}>
          {editando ? (
            <form className="sp-form" onSubmit={(e) => { e.preventDefault(); salvar() }}>
              {campoCombo('combo_nome')}
              {campoCombo('combo_descricao', 4)}
              {campoCombo('combo_proposta', 4)}
              <fieldset className="sp-itens">
                <legend>Componentes</legend>
                {(form.itens || []).map((it, i) => (
                  <div className="sp-item-form" key={it.id}>
                    <p className="sp-item-form__tipo">{TIPO_ITEM[it.tipo] || 'Componente'} {it.posicao}</p>
                    <div className="og-campo"><span><label htmlFor={idDe('item-nome-' + i)}>Nome</label></span>
                      <input id={idDe('item-nome-' + i)} maxLength={LIMITES.item_nome} value={n(it.nome)} onChange={(e) => set('item:' + it.id + ':nome', e.target.value)} /></div>
                    <div className="og-campo"><span><label htmlFor={idDe('item-desc-' + i)}>Descrição</label></span>
                      <textarea id={idDe('item-desc-' + i)} rows={2} maxLength={LIMITES.item_descricao} value={n(it.descricao)} onChange={(e) => set('item:' + it.id + ':descricao', e.target.value)} /></div>
                  </div>
                ))}
              </fieldset>
              <p className="rd-campo__nota">Preço, tema, alergênicos e trocas não são editados aqui: são da marca e da curadoria.</p>
              {erroAcao && <p className="ui-nota ui-nota--erro" role="alert">{erroAcao}</p>}
              <div className="ui-acoes">
                <Botao type="submit" variante="destaque" icone="feito" disabled={salvando || !sujo || conflitos.length > 0}>{salvando ? 'Salvando…' : 'Salvar textos'}</Botao>
                <Botao variante="secundario" onClick={() => despachar({ tipo: 'sair' })} disabled={salvando}>Cancelar</Botao>
              </div>
            </form>
          ) : (
            <div className="sp-combo">
              <h3 className="sp-combo__nome">{f.editavel.combo_nome || <span className="rd-falta">Combo sem nome</span>}</h3>
              <TextoCopiavel texto={f.editavel.combo_descricao} rotulo="Descrição" onCopiado={setAviso} />
              {f.editavel.combo_proposta && <><p className="sp-rotulo">Proposta / apresentação</p><TextoCopiavel texto={f.editavel.combo_proposta} rotulo="Proposta" onCopiado={setAviso} /></>}
              <ul className="sp-itens-lista">
                {(f.editavel.itens || []).map((it) => (
                  <li key={it.id}><b>{TIPO_ITEM[it.tipo] || 'Componente'}:</b> {it.nome || <span className="rd-falta">sem nome</span>}{it.descricao ? ' — ' + it.descricao : ''}</li>
                ))}
              </ul>
            </div>
          )}
          {difere && (
            <details className="sp-publicado" open>
              <summary>Versão no site (publicada {f.publicado.publicado_em ? R.quandoTexto(f.publicado.publicado_em) : ''}) — diferente da atual</summary>
              <p><b>{pub.nome}</b></p>
              <p>{pub.descricao}</p>
            </details>
          )}
        </Secao>

        <Secao titulo="Fotos" nota="Fotos da edição deste participante. Baixar não é publicar.">
          {(f.fotos || []).length ? (
            <ul className="sp-fotos">
              {f.fotos.map((x) => (
                <li key={x.id}>
                  <span className="sp-fotos__img" style={x.largura && x.altura ? { '--razao': x.largura / x.altura } : undefined}>
                    <img src={fotoUrl(x.path)} alt={x.alt || PAPEL_FOTO[x.papel]} loading="lazy" />
                  </span>
                  <span className="rd-campo__nota">{PAPEL_FOTO[x.papel]} · {x.estado === 'aprovada' ? 'aprovada' : 'sem aprovação'}{x.credito ? ' · ' + x.credito : ''}</span>
                  <Botao variante="secundario" icone="baixar" soIcone aria-label={'Baixar foto: ' + PAPEL_FOTO[x.papel]} onClick={() => baixar({ bucket: 'edicao-publico', path: x.path }, (f.marca + ' ' + PAPEL_FOTO[x.papel]).replace(/\s+/g, '-').toLowerCase() + '.webp')}>Baixar</Botao>
                </li>
              ))}
            </ul>
          ) : <p className="ui-nota">Foto pendente.</p>}
        </Secao>

        <details className="rd-gaveta">
          <summary>Unidades e serviço ({unidades.length})</summary>
          <div className="rd-gaveta__corpo">
          <p className="rd-campo__nota">Só o que o site pode mostrar.</p>
          {unidades.length ? (
            <ul className="sp-unidades">
              {unidades.map((u, i) => {
                const e = u.endereco || {}
                const modos = u.combo && u.combo.modos ? [u.combo.modos.local && 'consumo no local', u.combo.modos.retirada && 'retirada',
                  u.combo.modos.delivery === 'sim' && 'delivery'].filter(Boolean) : []
                return (
                  <li key={u.id || i}>
                    <p><b>{u.nome || 'Unidade ' + (i + 1)}</b></p>
                    <p className="rd-campo__nota">{[[e.logradouro, e.numero].filter(Boolean).join(', '), e.bairro, e.cidade].filter(Boolean).join(' · ') || 'Endereço pendente'}</p>
                    <p className="rd-campo__nota">Horário no festival: {textoHorarioFestival(u.combo && u.combo.disponibilidade) || 'pendente'}</p>
                    {modos.length > 0 && <p className="rd-campo__nota">Combo: {modos.join(', ')}</p>}
                    {u.whatsapp && <p className="rd-campo__nota">WhatsApp da loja: {u.whatsapp}</p>}
                  </li>
                )
              })}
            </ul>
          ) : <p className="ui-nota">Nenhuma unidade publicada ainda.</p>}
          </div>
        </details>

        <details className="rd-gaveta">
          <summary>Postagens deste participante ({(f.posts || []).length})</summary>
          <div className="rd-gaveta__corpo">
          {(f.posts || []).length ? (
            <ul className="sp-posts">
              {f.posts.map((p) => (
                <li key={p.id}>
                  <button type="button" className="rd-link" onClick={() => sair(() => navegar({ vista: 'social', aba: 'planejamento', filtros: { item: p.id } }))}>{p.titulo}</button>
                  <span className="rd-campo__nota"> · {p.programado_para ? R.quandoTexto(p.programado_para) : 'sem data'}</span> <Selo dominio="post_redes" valor={p.situacao} />
                </li>
              ))}
            </ul>
          ) : <p className="ui-nota">Nenhuma postagem ainda.</p>}
          </div>
        </details>

        <details className="rd-gaveta">
          <summary>Histórico editorial ({(f.historico || []).length})</summary>
          <div className="rd-gaveta__corpo">
          {(f.historico || []).length ? (
            <ol className="rd-historico">
              {f.historico.map((h) => {
                const d = h.detalhe || {}
                const campo = d.campo === 'item' ? (TIPO_ITEM[d.tipo] || 'componente').toLowerCase() : ROTULO[d.campo] ? ROTULO[d.campo].toLowerCase() : 'dados públicos'
                return <li key={h.id}><span className="rd-historico__quando">{R.quandoTexto(h.at)}</span> <Autor id={h.ator_user_id} rotulo={h.ator_rotulo} tamanho={20} /> — {h.acao === 'combo.editorial' ? 'editou ' + campo : h.acao}</li>
              })}
            </ol>
          ) : <p className="ui-nota">Nenhuma edição registrada.</p>}
          </div>
        </details>
      </div>
    </Folha>
  )
}

// Ordem e situação: "alt" = só quem tem alteração da marca não vista; "menos"/"sem" = cobertura de postagens.
const MOSTRAR = [['', 'Todos, A–Z'], ['alt', 'Só com alterações'], ['menos', 'Menos postagens primeiro'], ['sem', 'Sem postagem']]
const hoje = () => new Date().toLocaleDateString('pt-BR')

export function SocialParticipantes({ rota, navegar, pode }) {
  const f = rota.filtros || {}
  const [dados, setDados] = React.useState(null)
  const [erro, setErro] = React.useState(null)
  const [edicoes, setEdicoes] = React.useState([])
  const [busca, setBusca] = React.useState(f.q || '')
  const [aviso, setAviso] = React.useState(null) // { ok } | { erro } | { manual: { rotulo, texto } }
  const [marcando, setMarcando] = React.useState(null) // participacao_id | 'todos'
  const [gerando, setGerando] = React.useState(false)
  // Duas leituras, cada uma com a sua guarda: trocou de edição antes da resposta (ou saiu, ou trocou de conta) → a velha
  // não sobrescreve a nova. A releitura por sinal é SILENCIOSA e, se falhar, MANTÉM a lista que já está na tela.
  const guardaLista = useGuarda()
  const guardaOpcoes = useGuarda()
  const temDados = React.useRef(false)
  const carregar = React.useCallback(async (silencioso = false) => {
    const vale = guardaLista()
    try {
      const r = await rpc('editorial_participantes', { p_secret: lerSenha(), p_edicao: f.ed || null })
      if (!vale()) return true
      temDados.current = true
      setDados(r); setErro(null)
      return true
    } catch (e) {
      if (!vale()) return true
      if (!(silencioso === true && temDados.current)) setErro(e.message)
      return false
    }
  }, [f.ed, guardaLista])
  React.useEffect(() => { carregar() }, [carregar])
  // O combo, a casa, a logo, as postagens e a versão do site de cada participante.
  useSincronizar(['editorial', 'redes', 'logos', 'participantes', 'publicacao'], async () => { if (!(await carregar(true))) throw new Error('editorial_participantes') })
  // Os campos completos de cada participante (31/10/2026): combo, itens, trocas, unidades, revisões e o que a marca mudou.
  // Relê sozinha quando a marca salva qualquer coisa — é o que faz a marcação "Novo / Alterado" aparecer sem recarregar.
  const leitura = useLeitura(
    async () => (await rpc('editorial_combos', { p_secret: lerSenha(), p_edicao: f.ed || null })) || { combos: [] },
    ['editorial', 'participantes', 'cadastro', 'unidades', 'temas', 'publicacao', 'logos', 'edicao'], { chave: 'combos:' + (f.ed || '') },
  )
  const combos = leitura.dados === undefined ? null : leitura.dados
  const [erroOpcoes, setErroOpcoes] = React.useState(null)
  const temEdicoes = React.useRef(false)
  const carregarOpcoes = React.useCallback(async () => {
    const vale = guardaOpcoes()
    try {
      const o = await rpc('redes_opcoes', { p_secret: lerSenha() })
      if (!vale()) return true
      if (o) { setEdicoes(o.edicoes || []); temEdicoes.current = true }
      setErroOpcoes(null)
      return true
    } catch (e) {
      if (!vale()) return true
      if (!temEdicoes.current) setErroOpcoes(e.message) // releitura que falha mantém as edições já carregadas
      return false
    }
  }, [guardaOpcoes])
  React.useEffect(() => { carregarOpcoes() }, [carregarOpcoes])
  useSincronizar(['edicao'], async () => { if (!(await carregarOpcoes())) throw new Error('redes_opcoes') })
  const mudar = (patch, opc) => {
    const x = { ...f, ...patch }
    for (const k of Object.keys(x)) if (x[k] === undefined || x[k] === '') delete x[k]
    navegar({ ...ALVO, filtros: x }, opc)
  }
  React.useEffect(() => {
    if ((f.q || '') === busca) return undefined
    const t = setTimeout(() => mudar({ q: busca || undefined }, { substituir: true }), 300)
    return () => clearTimeout(t)
  }, [busca]) // eslint-disable-line react-hooks/exhaustive-deps
  React.useEffect(() => {
    if (!aviso || !aviso.ok) return undefined
    const t = setTimeout(() => setAviso(null), 4000)
    return () => clearTimeout(t)
  }, [aviso])

  const lista = React.useMemo(() => [...((dados && dados.participantes) || [])].sort((a, b) => String(a.marca || '').localeCompare(String(b.marca || ''), 'pt-BR')), [dados])
  const edicao = combos ? combos.edicao : null
  const datas = React.useMemo(() => (edicao && edicao.festival_inicio && edicao.festival_fim ? datasDoFestival(edicao.festival_inicio, edicao.festival_fim) : []), [edicao])
  const horario = React.useCallback((u) => resumoDeLinhas((u && u.combo && u.combo.disponibilidade) || [], datas, ''), [datas])
  // participacao_id → { bruto (marcações), d (revisado) }
  const porParticipacao = React.useMemo(() => {
    const m = new Map()
    for (const b of (combos && combos.combos) || []) m.set(b.participacao_id, { bruto: b, d: paraTexto(b) })
    return m
  }, [combos])
  const doCombo = (p) => porParticipacao.get(p.participacao_id)
  const nDe = (p) => (doCombo(p) ? contarAlteracoes(doCombo(p).bruto) : 0)
  const q = (f.q || '').toLowerCase()
  const porBusca = q
    ? lista.filter((p) => [p.marca, p.tema, p.combo_nome, doCombo(p) && (doCombo(p).d.combo || {}).nome].some((x) => String(x || '').toLowerCase().includes(q)))
    : lista
  const comAlteracao = lista.filter((p) => nDe(p) > 0)
  // Cobertura: "sem postagem" mostra quem ainda não apareceu; "menos postagens" ordena por quem precisa.
  const visiveis = f.cob === 'sem' ? porBusca.filter((p) => !Number(p.n_posts))
    : f.cob === 'alt' ? porBusca.filter((p) => nDe(p) > 0)
    : f.cob === 'menos' ? [...porBusca].sort((a, b) => Number(a.n_posts) - Number(b.n_posts) || String(a.marca).localeCompare(String(b.marca)))
    : porBusca
  const semPost = lista.filter((p) => !Number(p.n_posts)).length
  const nAlt = comAlteracao.reduce((s, p) => s + nDe(p), 0)
  // `item` = participante (o mesmo id dos links da postagem); a ficha lê a participação da edição.
  const doItem = f.item ? lista.find((p) => p.participante_id === f.item || p.participacao_id === f.item) : null
  // Uma releitura da lista que por um instante não traz a casa (ou a edição padrão mudou no servidor) NÃO fecha a ficha
  // aberta: ela teria texto digitado. Só some se a pessoa mudar o item ou a edição no endereço.
  const chaveAberta = (f.item || '') + '|' + (f.ed || '')
  const memoAberta = React.useRef({ chave: '', p: null })
  if (!f.item) memoAberta.current = { chave: '', p: null }
  else if (doItem) memoAberta.current = { chave: chaveAberta, p: doItem }
  const aberta = f.item ? doItem || (memoAberta.current.chave === chaveAberta ? memoAberta.current.p : null) : null
  useNomeDaTela('social', f.item, aberta && aberta.marca)

  async function copiar(texto, rotulo) {
    try {
      await navigator.clipboard.writeText(texto)
      setAviso({ ok: rotulo + ' copiado. É só colar no WhatsApp.' })
    } catch {
      // Sem área de transferência (contexto inseguro, permissão negada): o texto fica à vista para copiar à mão. Não finge que copiou.
      setAviso({ manual: { rotulo, texto } })
    }
  }
  const paraCopiar = visiveis.map(doCombo).filter(Boolean).map((x) => x.d)
  async function marcarVisto(participacao) {
    setMarcando(participacao || 'todos')
    try {
      await rpc('editorial_marcar_visto', { p_secret: lerSenha(), p_participacao: participacao || null, p_edicao: f.ed || null })
      await leitura.recarregar()
      setAviso({ ok: participacao ? 'Marcado como visto.' : 'Todas as alterações marcadas como vistas.' })
    } catch (e) {
      setAviso({ erro: /conta_pessoal/.test(e.message || '') ? 'Para marcar como visto, entre com a sua conta pessoal.' : traduzir(e.message) })
    } finally {
      setMarcando(null)
    }
  }
  async function baixarWord() {
    setGerando(true)
    try {
      const blob = await gerarWordCombos(paraCopiar, { edicao, posicao: hoje(), horario })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'combos-' + ((edicao && edicao.codigo) || 'edicao') + '-' + hoje().replace(/\//g, '-') + '.docx'
      document.body.appendChild(a); a.click(); a.remove()
      setTimeout(() => URL.revokeObjectURL(url), 60000)
      setAviso({ ok: 'Word gerado com ' + paraCopiar.length + (paraCopiar.length === 1 ? ' participante.' : ' participantes.') })
    } catch (e) {
      setAviso({ erro: 'Não consegui gerar o Word: ' + (e.message || 'erro desconhecido') + '.' })
    } finally {
      setGerando(false)
    }
  }
  const rotuloTodos = paraCopiar.length === 1 ? '1 participante' : paraCopiar.length + ' participantes'

  return (
    <div className="sp">
      <div className="sb-ferramentas">
        <label className="og-campo rd-busca">
          <span className="ui-oculto">Buscar participante</span>
          <input type="search" value={busca} placeholder="Buscar marca, tema ou combo" enterKeyHint="search" onChange={(e) => setBusca(e.target.value)} />
        </label>
        <label className="rd-ver">
          <span className="ui-oculto">Edição</span>
          <select value={f.ed || (dados && dados.edicao) || ''} onChange={(e) => mudar({ ed: e.target.value }, { substituir: true })}>
            {!(f.ed || (dados && dados.edicao)) && <option value="">Edição…</option>}
            {edicoes.map((e) => <option key={e.codigo} value={e.codigo}>{e.codigo} · {e.nome}</option>)}
          </select>
        </label>
        <label className="rd-ver">
          <span className="ui-oculto">Mostrar</span>
          <select value={f.cob || ''} onChange={(e) => mudar({ cob: e.target.value || undefined }, { substituir: true })}>
            {MOSTRAR.map(([k, r]) => <option key={k} value={k}>{r + (k === 'alt' ? ' (' + comAlteracao.length + ')' : k === 'sem' ? ' (' + semPost + ')' : '')}</option>)}
          </select>
        </label>
      </div>
      <div className="ui-linha-acoes scb-acoes">
        <Botao icone="copiar" disabled={!paraCopiar.length} onClick={() => copiar(textoDeTodos(paraCopiar, { edicao, data: hoje(), horario }), 'Texto de ' + rotuloTodos)}>Copiar texto de todos ({paraCopiar.length})</Botao>
        <Botao variante="secundario" icone="baixar" disabled={!paraCopiar.length || gerando} onClick={baixarWord}>{gerando ? 'Gerando Word…' : 'Baixar Word (' + paraCopiar.length + ')'}</Botao>
        {nAlt > 0 && <Botao variante="secundario" icone="feito" disabled={!!marcando} onClick={() => marcarVisto(null)}>Marcar tudo como visto</Botao>}
      </div>
      {combos && (
        <p className="ui-nota scb-resumo">
          {nAlt > 0
            ? <><b>{comAlteracao.length === 1 ? '1 participante' : comAlteracao.length + ' participantes'} com alterações</b> da marca desde a sua última visita. </>
            : 'Nenhuma alteração nova das marcas desde a sua última visita. '}
          O que a marca ainda não respondeu aparece como “Aguardando informação”. Os textos estão revisados (ortografia e pontuação); o cadastro guarda o que a marca escreveu.
        </p>
      )}
      {aviso && aviso.ok && <p className="ui-nota ui-nota--ok" role="status">{aviso.ok}</p>}
      {aviso && aviso.erro && <p className="ui-nota ui-nota--erro" role="alert">{aviso.erro}</p>}
      {aviso && aviso.manual && (
        <div className="scb-manual" role="alert">
          <p className="ui-nota ui-nota--erro">Não consegui copiar sozinho. Selecione o texto abaixo e copie ({aviso.manual.rotulo}).</p>
          <label className="og-campo">
            <span className="ui-oculto">{aviso.manual.rotulo}</span>
            <textarea readOnly rows={12} value={aviso.manual.texto} onFocus={(e) => e.target.select()} />
          </label>
          <div className="ui-linha-acoes"><Botao variante="secundario" onClick={() => setAviso(null)}>Fechar</Botao></div>
        </div>
      )}
      {erroOpcoes && <Erro titulo="Não carreguei a lista de edições" texto={traduzir(erroOpcoes)} onTentar={carregarOpcoes} />}
      {erro && <Erro texto={traduzir(erro)} onTentar={() => carregar()} />}
      {leitura.bloqueada && leitura.erro && <Erro titulo="Não carreguei os combos" texto={traduzir(leitura.erro)} onTentar={leitura.recarregar} />}
      {leitura.falhouAtualizar && <Erro titulo="Não consegui atualizar" texto={traduzir(leitura.erro)} onTentar={leitura.recarregar} />}
      {!erro && !leitura.bloqueada && (!dados || !combos) && <Carregando linhas={5} />}
      {dados && combos && (visiveis.length ? (
        <div className="scb-lista">
          {visiveis.map((p) => {
            const x = doCombo(p)
            if (!x) return null
            return (
              <CartaoParticipante key={p.participacao_id} d={x.d} bruto={x.bruto} editorial={p} datas={datas}
                valorCombo={edicao ? edicao.valor_combo : null} horario={horario}
                onAbrir={() => mudar({ item: p.participante_id })}
                onCopiar={(d) => copiar(textoDoCombo(d, null, { horario }), 'Texto de ' + d.marca)}
                onVisto={() => marcarVisto(p.participacao_id)} marcando={marcando === p.participacao_id || marcando === 'todos'} />
            )
          })}
        </div>
      ) : <Vazio titulo="Nenhum participante" icone="busca">{f.cob === 'alt' ? 'Nenhuma alteração nova das marcas.' : 'Mude a edição ou a busca.'}</Vazio>)}
      {dados && f.item && !aberta && (
        <p className="og-aviso" role="status">Este participante não está na edição {dados.edicao}. Escolha a edição dele acima.</p>
      )}
      {aberta && (
        <FichaEditorial key={aberta.participacao_id} participacaoId={aberta.participacao_id} pode={pode} navegar={navegar}
          onMudou={() => carregar(true)} onFechar={() => { const x = { ...f }; delete x.item; navegar({ ...ALVO, filtros: x }) }} />
      )}
    </div>
  )
}
