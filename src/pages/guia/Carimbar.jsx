/* Carimbar e o que já foi visitado: o leitor (na demonstração a câmera não abre: a pessoa escolhe a casa), a rosquinha
   que se cobre a cada visita e a parede das casas. O carimbo de verdade vem do QR do selo, com localização, uma vez por
   casa a cada 12 horas; aqui dá para ver também os erros que podem acontecer na loja. */
import React from 'react'
import '../../../docs/manual-marca/scw-forma.js'
import IconeSCW from '../../components/IconeSCW'
import { CARIMBOS as T, TIPO } from '../../data/conteudo/guiaApp'
import { useCarimbos, valeAte, zerarCarimbos, ir, dia, hora } from './nucleo'
import { AcaoBt, Folha, Ir, CHOCO, tintaSobre } from './partes'
import { SimboloGuia } from './Logo'
import { LOGO_GUIA as L } from './logo.gerado.js'

/** Quem já foi visitada (a mais nova primeiro) e quem falta. */
export function useVisitas(dados) {
  const { casas, ultimo } = useCarimbos(dados.carimbos)
  const daVez = dados.casas.filter((c) => casas.includes(c.id)).sort((a, b) => ultimo(b.id) - ultimo(a.id))
  return { ultimo, visitadas: daVez, faltam: dados.casas.filter((c) => !casas.includes(c.id)) }
}

export function FolhaCarimbar({ dados, primeira, fechar }) {
  const { ultimo, visitadas, faltam } = useVisitas(dados)
  const [escolha, setEscolha] = React.useState(() => primeira || (faltam[0] || dados.casas[0]).id)
  const [aviso, setAviso] = React.useState('')
  const S = T.simular
  const carimbar = (e) => {
    e.preventDefault()
    const ate = valeAte(ultimo(escolha))
    if (!ate) { fechar(); ir('carimbado', { id: escolha }); return }
    const h = hora(ultimo(escolha)), p = hora(ate)
    setAviso(T.aviso.ja(dados.casas.find((c) => c.id === escolha).nome, `${/^0?1:/.test(h) ? 'à' : 'às'} ${h}`, `${/^0?1:/.test(p) ? 'da' : 'das'} ${p}`))
  }
  return (
    <Folha titulo={T.leitor.titulo} fechar={fechar}>
      <form className="gd-simula" onSubmit={carimbar}>
        <div className="gd-leitor" aria-hidden="true"><i /><SimboloGuia tamanho={104} escuro /></div>
        <p>{T.leitor.texto} {S.texto}</p>
        <label><span className="gd-sr">{S.casa}</span><select value={escolha} onChange={(e) => { setEscolha(e.target.value); setAviso('') }}>{dados.casas.map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}</select></label>
        <AcaoBt type="submit" desenho="carimbo">{S.botao}</AcaoBt>
        <p className="gd-simula__erros"><b>{S.erros}</b>
          <button type="button" className="gd-lk" onClick={() => setAviso(T.aviso.longe)}>{S.longe}</button>
          <button type="button" className="gd-lk" onClick={() => setAviso(T.aviso.semLugar)}>{S.semLugar}</button>
          {visitadas.length > 0 && <button type="button" className="gd-lk" onClick={() => { zerarCarimbos(); setAviso(T.aviso.zerado) }}>{S.recomecar}</button>}
        </p>
        <p className="gd-simula__aviso" role="status">{aviso}</p>
      </form>
    </Folha>
  )
}

/** A rosquinha do Meu Guia: a cobertura avança pelas casas visitadas e a agulha aponta até onde se foi. */
export function RosquinhaDeVisitas({ n, total }) {
  const id = React.useId()
  const parte = n / total, volta = 2 * Math.PI * 60
  return (
    <svg className="gd-visitas" viewBox="-104 -104 208 208" role="img" aria-label={T.roda(n, total)} style={{ '--giro': `${parte * 360}deg` }}>
      <mask id={id}><circle r="60" fill="none" stroke="#fff" strokeWidth="84" strokeDasharray={`${volta * parte} ${volta}`} transform="rotate(-90)" /></mask>
      <path fill="#FDBB1A" d={L.massa} /><path fill="#FEF0DD" d={L.cobertura} />
      <g mask={`url(#${id})`}><path fill="#F10767" d={L.cobertura} /><g fill="#FEF0DD" dangerouslySetInnerHTML={{ __html: L.marcas.join('') }} /></g>
      <g className="gd-visitas__agulha"><path fill={CHOCO} stroke="#FEF0DD" strokeWidth="7" strokeLinejoin="round" paintOrder="stroke" d={L.nortePequeno} /><circle r="15" fill="#FDBB1A" /></g>
    </svg>
  )
}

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
export const Parede = ({ v }) => <ul className="gd-parede" aria-label={T.parede}>{[...v.visitadas, ...v.faltam].map((c) => <Forma key={c.id} casa={c} visita={v.ultimo(c.id)} />)}</ul>
