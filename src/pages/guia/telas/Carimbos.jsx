/* Meus carimbos: todas as casas do Guia numa parede de formas; a visitada ganha a cor do tipo
   dela. Aqui a visita é simulada, numa folha (Wilker precisa ver o caminho inteiro sem ir à loja): o
   carimbo de verdade vem do QR do selo, com localização, uma vez por casa a cada 12 horas. */
import React from 'react'
import '../../../../docs/manual-marca/scw-forma.js'
import IconeSCW from '../../../components/IconeSCW'
import { CARIMBOS as T, TIPO } from '../../../data/conteudo/guiaApp'
import { useCarimbos, valeAte, zerarCarimbos, ir, dia, hora } from '../nucleo'
import { AcaoBt, Folha, Ir, CHOCO, tintaSobre } from '../partes'

function Forma({ casa, visita }) {
  const { cor, desenho } = TIPO[casa.tipo]
  const [corpo, detalhe] = visita ? tintaSobre(cor) : [CHOCO, '#FEF0DD']
  return (
    <li className={visita ? 'is-visitada' : ''}>
      <Ir tela="casa" id={casa.id}>
        <scw-forma key={String(!!visita)} cor={visita ? `var(--scw-${cor})` : 'var(--scw-bege)'} ondas="20" {...(visita ? { reage: '' } : { parada: '' })}>
          <IconeSCW nome={desenho} cor={corpo} cor2={detalhe} contorno={!visita} tamanho={64} />
        </scw-forma>
        <b>{casa.nome}</b>
        <span className={visita ? '' : 'gd-sr'}>{visita ? T.visitada(dia(visita)) : T.aVisitar}</span>
      </Ir>
    </li>
  )
}

/** A visita de mentira, com os erros que podem acontecer na loja. */
function Simular({ casas, primeira, ultimo, temCarimbo, fechar }) {
  const [escolha, setEscolha] = React.useState(primeira)
  const [aviso, setAviso] = React.useState('')
  const carimbar = (e) => {
    e.preventDefault()
    const ate = valeAte(ultimo(escolha))
    if (!ate) { fechar(); ir('carimbado', { id: escolha }); return }
    const h = hora(ultimo(escolha)), p = hora(ate)
    setAviso(T.aviso.ja(casas.find((c) => c.id === escolha).nome, `${/^0?1:/.test(h) ? 'à' : 'às'} ${h}`, `${/^0?1:/.test(p) ? 'da' : 'das'} ${p}`))
  }
  return (
    <Folha titulo={T.simular.titulo} fechar={fechar}>
      <form className="gd-simula" onSubmit={carimbar}>
        <p>{T.simular.texto}</p>
        <label><span className="gd-sr">{T.simular.casa}</span><select value={escolha} onChange={(e) => { setEscolha(e.target.value); setAviso('') }}>{casas.map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}</select></label>
        <AcaoBt type="submit" desenho="carimbo">{T.simular.botao}</AcaoBt>
        <p className="gd-simula__erros"><b>{T.simular.erros}</b>
          <button type="button" className="gd-lk" onClick={() => setAviso(T.aviso.longe)}>{T.simular.longe}</button>
          <button type="button" className="gd-lk" onClick={() => setAviso(T.aviso.semLugar)}>{T.simular.semLugar}</button>
          {temCarimbo && <button type="button" className="gd-lk" onClick={() => { zerarCarimbos(); setAviso(T.aviso.zerado) }}>{T.simular.recomecar}</button>}
        </p>
        <p className="gd-simula__aviso" role="status">{aviso}</p>
      </form>
    </Folha>
  )
}

export default function Carimbos({ dados }) {
  const { casas, ultimo } = useCarimbos(dados.carimbos)
  const [simula, setSimula] = React.useState(false)
  const fechar = React.useCallback(() => setSimula(false), [])
  const porVisitar = dados.casas.filter((c) => !casas.includes(c.id))
  const visitadas = dados.casas.filter((c) => casas.includes(c.id)).sort((a, b) => ultimo(b.id) - ultimo(a.id))
  return (
    <div className="gd-carimbos">
      <div className="gd-carimbos__lado">
        <h1>{T.titulo(visitadas.length)}</h1>
        <p>{T.texto} {T.faltam(porVisitar.length)}</p>
        <AcaoBt desenho="carimbo" onClick={() => setSimula(true)}>{T.simular.abrir}</AcaoBt>
      </div>
      <ul className="gd-parede" aria-label={T.parede}>{[...visitadas, ...porVisitar].map((c) => <Forma key={c.id} casa={c} visita={ultimo(c.id)} />)}</ul>
      {simula && <Simular casas={dados.casas} primeira={(porVisitar[0] || dados.casas[0]).id} ultimo={ultimo} temCarimbo={visitadas.length > 0} fechar={fechar} />}
    </div>
  )
}
