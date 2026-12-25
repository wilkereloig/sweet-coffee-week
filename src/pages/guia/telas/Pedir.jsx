/* Pedir a prova. NA DEMONSTRAÇÃO NADA É ENVIADO NEM GUARDADO: o botão só abre a tela seguinte.
   O formulário de verdade depende de um lugar próprio no banco (decisão do Wilker). */
import React from 'react'
import IconeSCW from '../../../components/IconeSCW'
import { PEDIR as T, TIPOS } from '../../../data/conteudo/guiaApp'
import { ir } from '../nucleo'
import { AcaoBt, CHOCO, DET } from '../partes'

const Campo = ({ nome, dica, largo, children }) => <label className={largo ? 'is-largo' : undefined}><span>{nome}</span>{children}{dica && <small>{dica}</small>}</label>

export default function Pedir() {
  const c = T.campos
  return (
    <div className="gd-pedir-prova">
      <div className="gd-pedir-prova__lado">
        <h1>{T.titulo}</h1>
        <p>{T.texto}</p>
        <ul>{T.pontos.map(([desenho, texto]) => <li key={desenho}><i><IconeSCW nome={desenho} cor={CHOCO} cor2={DET} tamanho={26} /></i>{texto}</li>)}</ul>
      </div>
      <form autoComplete="off" onSubmit={(e) => { e.preventDefault(); ir('pedido-recebido') }}>
        <Campo nome={c.casa}><input required /></Campo>
        <Campo nome={c.tipo}><select required defaultValue=""><option value="" disabled>{c.escolha}</option>{TIPOS.map((t) => <option key={t.id}>{t.id}</option>)}<option>{c.outro}</option></select></Campo>
        <Campo nome={c.lugar}><input required /></Campo>
        <Campo nome={c.instagram}><input placeholder="@" /></Campo>
        <Campo nome={c.provar} dica={c.dica} largo><input /></Campo>
        <Campo nome={c.nome}><input required /></Campo>
        <Campo nome={c.contato}><input required /></Campo>
        <div className="is-largo"><AcaoBt type="submit" desenho="envelope">{T.botao}</AcaoBt><p>{T.privacidade}</p></div>
      </form>
    </div>
  )
}
