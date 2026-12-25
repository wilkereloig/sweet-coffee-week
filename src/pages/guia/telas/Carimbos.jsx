/* Meus carimbos: todas as casas do Guia numa parede de formas; a visitada ganha a cor do tipo
   dela. Aqui a visita é simulada (Wilker precisa ver o caminho inteiro sem ir à loja): o
   carimbo de verdade vem do QR do selo, com localização, uma vez por casa a cada 12 horas. */
import React from 'react'
import '../../../../docs/manual-marca/scw-forma.js'
import IconeSCW from '../../../components/IconeSCW'
import { CARIMBOS as T, TIPO } from '../../../data/conteudo/guiaApp'
import { useCarimbos, valeAte, zerarCarimbos, ir, dia, hora } from '../nucleo'
import { AcaoBt, Ir } from '../partes'

const CLARAS = new Set(['amarelo', 'ciano', 'laranja'])
function Forma({ casa, visita }) {
  const { cor, desenho } = TIPO[casa.tipo]
  const escuro = visita && !CLARAS.has(cor)
  return (
    <li className={visita ? 'is-visitada' : ''}>
      <Ir tela="casa" id={casa.id}>
        <scw-forma key={String(!!visita)} cor={visita ? `var(--scw-${cor})` : 'var(--scw-bege)'} ondas="20" {...(visita ? { reage: '' } : { parada: '' })}>
          <IconeSCW nome={desenho} cor={escuro ? '#FEF0DD' : '#3D1308'} cor2={escuro ? '#FDBB1A' : '#FEF0DD'} contorno={!visita} tamanho={64} />
        </scw-forma>
        <b>{casa.nome}</b>
        <span className={visita ? '' : 'gd-sr'}>{visita ? T.visitada(dia(visita)) : T.aVisitar}</span>
      </Ir>
    </li>
  )
}

export default function Carimbos({ dados }) {
  const { casas, ultimo } = useCarimbos(dados.carimbos)
  const porVisitar = dados.casas.filter((c) => !casas.includes(c.id))
  const visitadas = dados.casas.filter((c) => casas.includes(c.id)).sort((a, b) => ultimo(b.id) - ultimo(a.id))
  const [escolha, setEscolha] = React.useState((porVisitar[0] || dados.casas[0]).id)
  const [aviso, setAviso] = React.useState('')

  const carimbar = (e) => {
    e.preventDefault()
    const ate = valeAte(ultimo(escolha))
    if (!ate) { ir('carimbado', { id: escolha }); return }
    const h = hora(ultimo(escolha)), p = hora(ate)
    setAviso(T.aviso.ja(dados.casas.find((c) => c.id === escolha).nome, `${/^0?1:/.test(h) ? 'à' : 'às'} ${h}`, `${/^0?1:/.test(p) ? 'da' : 'das'} ${p}`))
  }
  return (
    <div className="gd-carimbos">
      <div className="gd-carimbos__lado">
        <h1>{T.titulo(visitadas.length)}</h1>
        <p>{T.texto} {T.faltam(porVisitar.length)}</p>
        <form className="gd-simula" onSubmit={carimbar}>
          <h2>{T.simular.titulo}</h2>
          <p>{T.simular.texto}</p>
          <label><span className="gd-sr">{T.simular.casa}</span><select value={escolha} onChange={(e) => { setEscolha(e.target.value); setAviso('') }}>{dados.casas.map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}</select></label>
          <AcaoBt type="submit" desenho="carimbo">{T.simular.botao}</AcaoBt>
          <p className="gd-simula__erros"><b>{T.simular.erros}</b>
            <button type="button" className="gd-lk" onClick={() => setAviso(T.aviso.longe)}>{T.simular.longe}</button>
            <button type="button" className="gd-lk" onClick={() => setAviso(T.aviso.semLugar)}>{T.simular.semLugar}</button>
            {visitadas.length > 0 && <button type="button" className="gd-lk" onClick={() => { zerarCarimbos(); setAviso(T.aviso.zerado) }}>{T.simular.recomecar}</button>}
          </p>
          <p className="gd-simula__aviso" role="status">{aviso}</p>
        </form>
      </div>
      <ul className="gd-parede" aria-label={T.parede}>{[...visitadas, ...porVisitar].map((c) => <Forma key={c.id} casa={c} visita={ultimo(c.id)} />)}</ul>
    </div>
  )
}
