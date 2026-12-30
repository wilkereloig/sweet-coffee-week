/* As duas telas em que a cena é a tela inteira: o carimbo que caiu e o pedido que chegou.
   O texto se apoia na borda do balcão, que vem da própria cena (`--linha`). */
import React from 'react'
import { CARIMBADO as C, RECEBIDO as R } from '../../../data/conteudo/guiaApp'
import { useCarimbos, carimbar } from '../nucleo'
import { Acao } from '../partes'
import { Cena } from '../Cena'
import Fora from './Fora'

const PC = { lado: .72, sobra: .12, zoom: .92 }
const CEL = { sobra: .2 }

function Cheia({ cena, titulo, alt, children }) {
  return (
    <div className={`gd-cheia gd-cheia--${cena}`}>
      <Cena nome={cena} alt={alt} pc={PC} cel={CEL} />
      <h1>{titulo}</h1>
      <div className="gd-cheia__balcao">{children}</div>
    </div>
  )
}

/** Chegar aqui é ter lido o QR: a tela carimba (uma vez a cada 12 horas) e comemora. */
export function Carimbado({ dados, id }) {
  const casa = dados.casas.find((c) => c.id === id)
  React.useEffect(() => { if (casa) carimbar(casa.id, dados.carimbos) }, [casa, dados])
  const { feitos, casas } = useCarimbos(dados.carimbos)
  if (!casa) return <Fora />
  const vezes = feitos.filter((c) => c.casa === id).length
  const n = casas.includes(id) ? casas.length : casas.length + 1
  return (
    <Cheia cena="carimbo" titulo={C.titulo} alt={C.cena}>
      <p>{vezes > 1 ? C.repetida(casa.nome, vezes) : n === 1 ? C.primeira(casa.nome) : C.outra(casa.nome, n)}</p>
      <div className="gd-cheia__dupla">
        <Acao tela="casa" id={id} params={{ avaliar: 1 }} tipo="amarelo" desenho="estrela">{C.avaliar}</Acao>
        <Acao tela="carimbos" tipo="creme" desenho="carimbo">{C.botao}</Acao>
      </div>
    </Cheia>
  )
}

export function PedidoRecebido() {
  return (
    <Cheia cena="pedido" titulo={R.titulo} alt={R.cena}>
      <ol>{R.passos.map(([b, texto]) => <li key={b}><b>{b}</b> {texto}</li>)}</ol>
      <Acao tela="inicio" tipo="creme" desenho="vitrine">{R.botao}</Acao>
    </Cheia>
  )
}
