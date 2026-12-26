import React from 'react'
import { rpc, chamarFuncao } from '../../lib/rpc'
import {
  ORIGENS, filtrados, dataCurta, camposDetalhe,
  ROTULO_STATUS, RECADO_APAGAR, RECADO_ACESSO,
} from '../../lib/respostas'
import { CHAVE_SESSAO } from '../../../../src/lib/adminAccess'
import { Folha } from '../Folha'
import { useNomeDaTela } from '../Trilha'
import { Credenciais } from '../Credenciais'
import { registrarEnvio } from './AcessoMarca'
import { Carregando, Vazio, Erro, Selo } from '../ui'
import { confirmar } from '../Confirmar'
import { AvisoMudancaExterna } from '../AvisoMudancaExterna'
import { useSincronizar, useGuarda } from '../../lib/sync/react'
import { DOMINIOS_VISTAS, statusAEnviar } from '../../lib/syncFichas'
import { useRascunhoOrg } from '../../lib/rascunhoOrg'

// Desarme automático do botão de apagar — dois toques, não `confirm()`: o
// diálogo nativo quebra a casca de app. 6s é o mesmo tempo da versão
// estática (public/organizacao/index.html, apagarRegistro).
const APAGAR_TIMEOUT = 6000

// A ficha de uma resposta: campos do formulário, triagem (status + nota),
// acesso da marca (só quero_participar) e apagar. Porta fiel do
// abrirDetalhe()/salvar()/apagarRegistro()/criarAcesso() da versão estática
// — CLAUDE.md §5.3, restaurado no corte para React (era perda real, não
// decisão de design).
function DetalheResposta({ origem, reg, onAtualizado, onApagado, pode }) {
  const o = ORIGENS[origem]
  // Triagem em edição que RESISTE a alteração externa: a ficha é relida em silêncio (outra pessoa mudou o status,
  // reconexão) e `reg` chega novo; o que a pessoa escolheu ou digitou nunca é trocado, e um status que mudou por
  // fora nunca é reenviado velho (só vai o que ELA mudou em relação ao que a tela viu confirmado).
  const servidor = React.useMemo(() => ({ status: reg.status, nota: reg.internal_notes || '' }), [reg.status, reg.internal_notes])
  const r = useRascunhoOrg(servidor, ['status', 'nota'], { chave: origem + ':' + reg.id, rotulo: 'Triagem' })
  const status = r.local.status
  const nota = r.local.nota
  const [salvando, setSalvando] = React.useState(false)
  const [avisoSalvar, setAvisoSalvar] = React.useState(null) // { tom, texto }

  const [armado, setArmado] = React.useState(false)
  const [apagando, setApagando] = React.useState(false)
  const [avisoApagar, setAvisoApagar] = React.useState(null)
  const temporizador = React.useRef(null)

  const [criandoAcesso, setCriandoAcesso] = React.useState(false)
  const [avisoAcesso, setAvisoAcesso] = React.useState(null)
  const [credenciais, setCredenciais] = React.useState(null)

  React.useEffect(() => () => { if (temporizador.current) clearTimeout(temporizador.current) }, [])

  function desarmarApagar() {
    if (temporizador.current) { clearTimeout(temporizador.current); temporizador.current = null }
    setArmado(false)
  }

  async function salvar() {
    if (Object.keys(r.conflitos).length) {
      setAvisoSalvar({ tom: 'erro', texto: 'Estes campos mudaram enquanto você editava. Escolha qual versão vale, acima, antes de salvar.' })
      return
    }
    setSalvando(true)
    setAvisoSalvar(null)
    const senha = sessionStorage.getItem(CHAVE_SESSAO) || ''
    const enviado = r.local
    try {
      // Status só vai se a pessoa mudou: o servidor faz coalesce, e mandar o
      // valor do select de volta regrediria um status que mudou por fora
      // (ex.: "Criar acesso" leva a candidatura a aguardando_cadastro).
      const novoStatus = statusAEnviar(r)
      const mudouStatus = novoStatus !== null
      const ok = await rpc('organizacao_atualizar_registro', {
        p_secret: senha, p_origem: origem, p_id: reg.id, p_status: mudouStatus ? novoStatus : null, p_nota: enviado.nota,
      })
      if (ok !== true) throw new Error('O servidor não confirmou a gravação.')
      onAtualizado({ ...reg, status: mudouStatus ? novoStatus : reg.status, internal_notes: enviado.nota })
      r.salvou({ status: mudouStatus ? novoStatus : r.base.status, nota: enviado.nota })
      setAvisoSalvar({ tom: 'ok', texto: 'Salvo.' })
    } catch (e) {
      // O que a pessoa escreveu continua na tela — erro de rede não apaga texto.
      setAvisoSalvar({ tom: 'erro', texto: 'Não salvou: ' + e.message + ' O texto continua aqui, tente de novo.' })
    } finally {
      setSalvando(false)
    }
  }

  async function apagar() {
    if (!armado) {
      setArmado(true)
      setAvisoApagar({ tom: 'erro', texto: 'Toque de novo para apagar de vez. Some sozinho em 6 segundos.' })
      temporizador.current = setTimeout(desarmarApagar, APAGAR_TIMEOUT)
      return
    }
    desarmarApagar()
    setApagando(true)
    const senha = sessionStorage.getItem(CHAVE_SESSAO) || ''
    try {
      const r = await rpc('organizacao_apagar_registro', { p_secret: senha, p_origem: origem, p_id: reg.id })
      // Mesma regra da gravação: nada é afirmado antes do servidor confirmar.
      if (!r || r.ok !== true) throw new Error(RECADO_APAGAR[r && r.erro] || 'O servidor não confirmou a exclusão.')
      setAvisoApagar({ tom: 'ok', texto: 'Apagado.' })
      // A ficha fecha depois da mensagem aparecer: sumir na hora deixa a
      // dúvida de se apagou mesmo ou se a tela só fechou.
      setTimeout(() => onApagado(reg.id), 700)
    } catch (e) {
      setAvisoApagar({ tom: 'erro', texto: e.message })
      setApagando(false)
    }
  }

  async function criarAcesso() {
    const alvo = reg.empresa || reg.nome || 'esta marca'
    // Confirmação porque a conta nasce agora e o login fica preso ao nome do
    // estabelecimento: trocar depois é apagar e refazer.
    if (!await confirmar('Criar a conta de ' + alvo + '?\n\nA senha aparece UMA VEZ SÓ, aqui na tela. Tenha o WhatsApp à mão.')) return
    setCriandoAcesso(true)
    setAvisoAcesso(null)
    const senha = sessionStorage.getItem(CHAVE_SESSAO) || ''
    try {
      // `resp` (e não `r`): `r` é o rascunho da triagem, e aqui ele sombreava a resposta da função — a conta nascia e a
      // tela mostrava "Não criou: r.editar is not a function" (achado da auditoria de 21/10/2026).
      const resp = await chamarFuncao('criar-acesso-marca', { secret: senha, origem_id: reg.id })
      if (!resp || !resp.login || !resp.senha) throw new Error('a função não devolveu as credenciais.')
      setAvisoAcesso({ tom: 'ok', texto: 'Acesso criado. Copie ou envie agora.' })
      setCredenciais({ login: resp.login || reg.empresa, senha: resp.senha, participanteId: resp.participante_id })
      // O banco moveu a candidatura para aguardando_cadastro
      // (vincular_conta_marca): a ficha e a lista acompanham.
      r.editar('status', 'aguardando_cadastro')
      r.salvou({ status: 'aguardando_cadastro' })
      onAtualizado({ ...reg, status: 'aguardando_cadastro' })
    } catch (e) {
      const codigo = e.dados && e.dados.erro
      setAvisoAcesso({ tom: 'erro', texto: RECADO_ACESSO[codigo] || ('Não criou: ' + e.message) })
    } finally {
      setCriandoAcesso(false)
    }
  }

  const naoAprovado = reg.status !== 'aprovado' && reg.status !== 'aguardando_cadastro'

  return (
    <>
      <dl className="og-campos">
        {camposDetalhe(origem, reg).map(([rot, val]) => (
          <div key={rot}><dt>{rot}</dt><dd>{val}</dd></div>
        ))}
      </dl>

      <div className="og-bloco og-bloco--colado">
        <h3>Triagem</h3>
        <AvisoMudancaExterna registro={r} rotulos={{ status: 'Status', nota: 'Nota interna' }} />
        <label className="og-campo">
          <span>Status</span>
          <select value={status} onChange={(e) => r.editar('status', e.target.value)}>
            {o.status.map((s) => <option key={s} value={s}>{ROTULO_STATUS[s] || s}</option>)}
          </select>
        </label>
        <label className="og-campo">
          <span>Nota interna</span>
          <textarea placeholder="Só a equipe vê." value={nota} onChange={(e) => r.editar('nota', e.target.value)} />
        </label>
        {avisoSalvar && <div className="og-aviso" data-tom={avisoSalvar.tom}>{avisoSalvar.texto}</div>}
        {/* Texto visível, não só title: botão disabled não recebe hover nem
            foco de teclado (pointer-events:none no CSS) — achado de revisão
            adversarial. */}
        {!pode('triagem.editar') && <p className="og-forms__nota">Sua função não edita triagem.</p>}
        <button
          className="og-btn" type="button"
          disabled={salvando || !pode('triagem.editar')}
          title={pode('triagem.editar') ? undefined : 'Sua função não edita triagem'}
          onClick={salvar}
        >
          {salvando ? 'Salvando…' : 'Salvar'}
        </button>
      </div>

      {origem === 'quero_participar' && (
        <div className="og-bloco">
          <h3>Acesso da marca</h3>
          {credenciais ? (
            <>
              {avisoAcesso && <div className="og-aviso" data-tom={avisoAcesso.tom}>{avisoAcesso.texto}</div>}
              <Credenciais nomeMarca={reg.empresa || reg.nome} responsavel={reg.nome} telefone={reg.telefone} login={credenciais.login} senha={credenciais.senha} onRegistrar={credenciais.participanteId ? (c) => registrarEnvio([credenciais.participanteId], c) : undefined} />
            </>
          ) : (
            <>
              <p className="og-forms__nota">Cria a conta de <b>{reg.empresa || reg.nome || 'esta marca'}</b>. O
                {' '}<b>login é o nome do estabelecimento</b> e a senha é gerada forte, na hora. Ela aparece
                {' '}<b>uma vez só</b> nesta tela: depois não há como ver de novo.</p>
              {naoAprovado && <p className="og-forms__nota">Marque o status como <b>Aprovado</b> antes de criar o acesso.</p>}
              {!pode('marca.liberar') && <p className="og-forms__nota">Sua função não libera acesso de marca.</p>}
              {avisoAcesso && <div className="og-aviso" data-tom={avisoAcesso.tom}>{avisoAcesso.texto}</div>}
              <button
                className="og-btn" type="button"
                disabled={naoAprovado || criandoAcesso || !pode('marca.liberar')}
                title={pode('marca.liberar') ? undefined : 'Sua função não libera acesso de marca'}
                onClick={criarAcesso}
              >
                {criandoAcesso ? 'Criando…' : 'Criar acesso'}
              </button>
            </>
          )}
        </div>
      )}

      <div className="og-bloco og-risco">
        <h3>Apagar</h3>
        <p className="og-forms__nota">Tira a resposta do banco de vez. <b>Não tem desfazer</b>: o histórico
          guarda que houve exclusão, não o que foi apagado.</p>
        {avisoApagar && <div className="og-aviso" data-tom={avisoApagar.tom}>{avisoApagar.texto}</div>}
        {!pode('registro.apagar') && <p className="og-forms__nota">Sua função não apaga registro.</p>}
        <div className="og-risco__acoes">
          <button
            className="og-btn og-btn--vazado" type="button"
            disabled={apagando || !pode('registro.apagar')}
            title={pode('registro.apagar') ? undefined : 'Sua função não apaga registro'}
            onClick={apagar}
          >
            {apagando ? 'Apagando…' : armado ? 'Confirmar exclusão' : 'Apagar este registro'}
          </button>
        </div>
      </div>
    </>
  )
}

// Sugestão do público: chega sem nome e sem e-mail, então só se lê.
function DetalheSemTriagem({ origem, reg }) {
  return (
    <>
      <dl className="og-campos">
        {camposDetalhe(origem, reg).map(([rot, val]) => <div key={rot}><dt>{rot}</dt><dd>{val}</dd></div>)}
      </dl>
      <p className="og-forms__nota">Chegou sem nome e sem e-mail: não há a quem responder.</p>
    </>
  )
}

// `origens`: quais formulários esta lista mostra. Candidaturas (Participantes)
// é só o "Quero participar"; Recebidos do site (Contatos) é Apoiar + Contato + Sugestões.
export function Respostas({ reportarEstado, pode = () => true, rota, navegar, origens = Object.keys(ORIGENS) }) {
  const guarda = useGuarda()
  const [dados, setDados] = React.useState(null) // null = carregando
  const [erro, setErro] = React.useState(null)
  const [dias, setDias] = React.useState('')
  const [termo, setTermo] = React.useState('')
  // Formulário, status e ficha aberta moram no endereço.
  const f = rota.filtros
  const mudar = (novos, substituir = true) => navegar({ filtros: { ...f, ...novos } }, { substituir })
  const aba = origens.length === 1 ? origens[0] : (origens.includes(f.origem) ? f.origem : 'tudo')
  const status = f.status || ''
  const setStatus = (v) => mudar({ status: v })

  // true = leu. A releitura SILENCIOSA (sinal de outra pessoa, reconexão) mantém a lista, os filtros e a ficha
  // aberta como estão — a ficha aberta recebe o registro novo e protege o que está sendo digitado — e, se falhar,
  // a lista que estava na tela continua. Resposta velha e tela desmontada não gravam nada (useGuarda).
  const carregar = React.useCallback(async ({ silencioso = false } = {}) => {
    const vale = guarda()
    if (!silencioso) setErro(null)
    const senha = sessionStorage.getItem(CHAVE_SESSAO) || ''
    const chaves = origens
    try {
      const [valida, ...listas] = await Promise.all([
        rpc('admin_ping', { p_secret: senha }),
        ...chaves.map((k) => rpc(ORIGENS[k].rpc, { p_secret: senha })),
      ])
      if (!vale()) return true
      if (valida !== true) {
        if (!silencioso) setErro('A senha desta sessão não vale mais. Saia e entre de novo.')
        return false
      }
      const novo = {}
      chaves.forEach((k, i) => { const ler = ORIGENS[k].ler; novo[k] = ler ? ler(listas[i] || []) : listas[i] || [] })
      setDados(novo)
      setErro(null)
      // Alimenta quem pedir o estado (o sino hoje lê a tabela de avisos; isto
      // PainelShell, que não tem como ler o estado interno desta vista).
      if (reportarEstado) reportarEstado({ dados: novo })
      return true
    } catch (e) {
      if (!vale()) return true
      if (!silencioso) setErro(e.message)
      return false
    }
  }, [reportarEstado, origens.join(), guarda]) // eslint-disable-line react-hooks/exhaustive-deps

  React.useEffect(() => { carregar() }, [carregar])
  // Resposta nova do site, triagem de outra pessoa, candidatura que ganhou acesso: relê em silêncio.
  useSincronizar(DOMINIOS_VISTAS.respostas, async () => { if (!(await carregar({ silencioso: true }))) throw new Error('respostas') })
  const tentarDeNovo = React.useCallback(() => carregar(), [carregar])

  const vocabStatus = aba === 'tudo'
    ? [...new Set(origens.flatMap((o) => ORIGENS[o].status))]
    : ORIGENS[aba].status

  // Ficha aberta: vem do endereço (item + origem). Sem origem, procura nas
  // listas carregadas.
  const selecionado = React.useMemo(() => {
    if (!f.item || !dados) return null
    for (const o of (f.origem ? [f.origem] : origens)) {
      const reg = (dados[o] || []).find((r) => r.id === f.item)
      if (reg) return { origem: o, reg }
    }
    return null
  }, [f.item, f.origem, dados]) // eslint-disable-line react-hooks/exhaustive-deps
  useNomeDaTela(rota && rota.vista, f.item, selecionado ? ORIGENS[selecionado.origem].titulo(selecionado.reg) : null)
  const setSelecionado = (s) => mudar(s ? { item: s.reg.id, origem: s.origem } : { item: '', origem: origens.length === 1 ? '' : (aba === 'tudo' ? '' : aba) }, false)

  const itens = dados ? filtrados(dados, { aba, status, dias, termo }) : []
  const contagem = { tudo: 0 }
  origens.forEach((o) => { contagem[o] = (dados && dados[o] || []).length; contagem.tudo += contagem[o] })

  return (
    <div className="og-embutida">
      {/* Filtro, não abas: os botões mudam a MESMA lista (aria-pressed). */}
      {origens.length > 1 && <ul className="og-abas" aria-label="Filtrar por formulário">
        {[['tudo', 'Tudo', null], ...origens.map((k) => [k, ORIGENS[k].rotulo, ORIGENS[k].cor])].map(([chave, rotulo, cor]) => (
          <li key={chave}>
            <button
              type="button" className="og-aba"
              aria-pressed={aba === chave}
              onClick={() => mudar({ origem: chave === 'tudo' ? '' : chave, status: '' })}
            >
              {cor && <span className="og-aba__ponto" style={{ background: cor }} aria-hidden="true" />}
              {rotulo} {dados && <span className="og-aba__n">{contagem[chave] ?? 0}</span>}
            </button>
          </li>
        ))}
      </ul>}

      <div className="og-filtros">
        <label className="og-campo og-campo--busca">
          <span>Buscar</span>
          <input type="search" placeholder={origens.includes('sugestao') ? 'nome, empresa, e-mail ou tema' : 'nome, empresa ou e-mail'} value={termo} onChange={(e) => setTermo(e.target.value)} />
        </label>
        {vocabStatus.length > 0 && <label className="og-campo">
          <span>Status</span>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Todos</option>
            {vocabStatus.map((s) => <option key={s} value={s}>{ROTULO_STATUS[s] || s}</option>)}
          </select>
        </label>}
        <label className="og-campo">
          <span>Período</span>
          <select value={dias} onChange={(e) => setDias(e.target.value)}>
            <option value="">Sempre</option>
            <option value="7">Últimos 7 dias</option>
            <option value="30">Últimos 30 dias</option>
            <option value="90">Últimos 90 dias</option>
          </select>
        </label>
      </div>

      <div>
        {erro && <Erro texto={erro} onTentar={tentarDeNovo} />}
        {!erro && !dados && <Carregando />}
        {!erro && dados && itens.length === 0 && (
          <Vazio titulo="Nenhuma resposta aqui">{contagem.tudo === 0 ? 'Ainda não chegou nenhuma resposta.' : 'Nada com esses filtros.'}</Vazio>
        )}
        {!erro && dados && itens.length > 0 && <p className="ui-contagem">{itens.length} {itens.length === 1 ? 'resposta' : 'respostas'}</p>}
        {!erro && dados && itens.length > 0 && (
          <ul className="og-lista">
            {itens.map(({ origem, reg }) => {
              const o = ORIGENS[origem]
              return (
                <li key={origem + ':' + reg.id}>
                  <button type="button" className="og-item" onClick={() => setSelecionado({ origem, reg })}>
                    <span className="og-item__cor" style={{ background: o.cor }} aria-hidden="true" />
                    {/* Sem escapar(): JSX já escapa texto interpolado sozinho —
                        aplicar escapar() aqui mostraria "Duart&#39;s" na tela em
                        vez de "Duart's" (escapar() existe pra innerHTML, que
                        nenhum componente React usa). */}
                    <p className="og-item__nome">{o.titulo(reg) || '(sem nome)'}</p>
                    <p className="og-item__meta">{o.rotulo + (o.meta(reg) ? ' · ' + o.meta(reg) : '')}</p>
                    <span className="og-item__dir">
                      {o.status.length > 0 && <Selo tom={reg.status === 'novo' ? 'atencao' : 'neutro'}>{ROTULO_STATUS[reg.status] || reg.status}</Selo>}
                      <span className="og-item__data">{dataCurta(reg.created_at)}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      <Folha
        aberto={!!selecionado}
        titulo={selecionado ? (ORIGENS[selecionado.origem].titulo(selecionado.reg) || '(sem nome)') : ''}
        sub={selecionado ? ORIGENS[selecionado.origem].rotulo + ' · recebido em ' + new Date(selecionado.reg.created_at).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) : ''}
        onFechar={() => setSelecionado(null)}
      >
        {selecionado && !ORIGENS[selecionado.origem].status.length && <DetalheSemTriagem origem={selecionado.origem} reg={selecionado.reg} />}
        {selecionado && ORIGENS[selecionado.origem].status.length > 0 && (
          <DetalheResposta
            key={selecionado.origem + ':' + selecionado.reg.id}
            origem={selecionado.origem}
            reg={selecionado.reg}
            pode={pode}
            onAtualizado={(regNovo) => {
              setDados((d) => ({ ...d, [selecionado.origem]: d[selecionado.origem].map((r) => (r.id === regNovo.id ? regNovo : r)) }))
            }}
            onApagado={(id) => {
              setDados((d) => ({ ...d, [selecionado.origem]: d[selecionado.origem].filter((r) => r.id !== id) }))
              setSelecionado(null)
            }}
          />
        )}
      </Folha>
    </div>
  )
}

