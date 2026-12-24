import React from 'react'
import IconeSCW from '../../components/IconeSCW'
import { useMidia } from '../../components/blocos/useMidia'
import { ESTANTE } from '../../data/conteudo/sweetAwards'
import { Folha } from './Folha'

/* A escolha da edição, na mesma tela do pódio (Wilker, 24/12/2026). No computador,
   as doze num painel à esquerda; no celular, a edição atual num botão que abre as
   doze numa folha. Cada uma tem endereço próprio. */
function Lista({ edicoes, code, escolher }) {
  return (
    <ul>
      {edicoes.map((e) => (
        <li key={e.code}>
          <a href={`/sweet-awards/${e.code}`} aria-current={e.code === code ? 'page' : undefined} onClick={escolher(e.code)}>
            {e.logo && <img src={e.logo} alt="" decoding="async" />}
            <span><b>{e.tema}</b> {e.ano}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function Estante({ edicoes, code, escolher }) {
  const cel = useMidia('(max-width: 900px)')
  const atual = edicoes.find((e) => e.code === code)
  if (!cel) return <nav className="aw-estante" aria-label={ESTANTE.rotulo}><Lista edicoes={edicoes} code={code} escolher={escolher} /></nav>
  return (
    <Folha
      id="aw-edicoes-t"
      titulo={ESTANTE.rotulo}
      rotulo={`${ESTANTE.rotulo}. ${atual.tema}, ${atual.ano}`}
      className="aw-atual"
      abrir={<>
        {atual.logo && <img src={atual.logo} alt="" decoding="async" />}
        <span><b>{atual.tema}</b> {atual.ano}</span>
        <IconeSCW nome="seta-direita" tamanho={22} />
      </>}
    >
      {(fechar) => (
        <>
          <p>{atual.tema}: {atual.periodo}</p>
          <nav className="aw-estante" aria-label={ESTANTE.rotulo}><Lista edicoes={edicoes} code={code} escolher={(c) => (e) => { escolher(c)(e); fechar() }} /></nav>
        </>
      )}
    </Folha>
  )
}

export default Estante
