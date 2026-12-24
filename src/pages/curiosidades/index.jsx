/*
 * CURIOSIDADES (amarelo) — a página é das curiosidades; o teste é um espaço
 * dentro dela (Wilker, 23/12/2026: "deixar como padrão a página curiosidades
 * sem os testes"):
 *   /curiosidades        → Cartas que viram · As marcas que mais participaram ·
 *                          Ache a sua casa · convite do teste, com a primeira
 *                          pergunta, e chamada para as marcas, na mesma tela
 *                          (`/curiosidades/todas` leva ao mesmo lugar)
 *   /curiosidades/teste  → Teste: dez perguntas e a nota
 * A premiação mora no Sweet Awards. Contas em ./consulta.js; texto em
 * src/data/conteudo/curiosidades.js.
 */
import React from 'react'
import '../../styles/telas/curiosidades.css'
import '../../styles/telas/curiosidades-celular.css'
import { Botao } from '../../components/Botao'
import { Ranking } from '../../components/blocos/Ranking'
import { Chamada } from '../../components/blocos/Chamada'
import { fotoDaMarca, instagramDaMarca, logoDaMarca } from '../../data/imageLibrary'
import { CURIOSIDADES as T } from '../../data/conteudo/curiosidades'
import { marcasDoFestival, maisParticiparam, teste, momentoDaRota } from './consulta'
import { Convite } from './Convite'
import { Teste } from './Teste'
import { Cartas } from './Cartas'
import { AcheACasa } from './AcheACasa'

const MARCAS = marcasDoFestival()
const PERGUNTAS = teste(MARCAS)
const PARTICIPARAM = maisParticiparam(MARCAS, 10).map((m) => ({
  nome: m.nome, pos: m.pos, logo: logoDaMarca(m.nome), ig: instagramDaMarca(m.nome), valor: T.participaram.valor(m.n),
  foto: m.pos <= 3 ? fotoDaMarca(m.nome) : null,
}))

export function CuriosidadesPage({ path = '/curiosidades', navigate }) {
  const ir = (rota) => (e) => { e.preventDefault(); navigate?.(rota) }
  const momento = momentoDaRota(path)
  /* A resposta dada no convite entra no teste como a da primeira pergunta. */
  const [primeira, setPrimeira] = React.useState(null)
  return (
    <div className="scw-pg scw-pg--curiosidades" data-leitura={momento === 'pagina' ? '' : undefined}>
      {momento === 'teste' && <Teste perguntas={PERGUNTAS} primeira={primeira} ir={ir} />}
      {momento === 'pagina' && <>
        <Cartas ir={ir} />
        <Ranking id="cu-participaram-titulo" ancora="participaram" titulo={T.participaram.titulo} desenho="medalha" itens={PARTICIPARAM} />
        <AcheACasa marcas={MARCAS} inicial={PARTICIPARAM[0].nome} ir={ir} />
        <Convite pergunta={PERGUNTAS[0]} responder={(o) => { setPrimeira(o); navigate?.('/curiosidades/teste') }}>
          <Chamada
            id="cu-chamada-titulo"
            className="cu-chamada"
            tela={false}
            titulo={T.chamada.titulo}
            desenho="loja"
            cor="var(--scw-ciano)"
            tinta="#3D1308"
            det="#F10767"
            acao={<Botao desenho="loja" claro href="/participar" onClick={ir('/participar')}>{T.chamada.acao}</Botao>}
          />
        </Convite>
      </>}
    </div>
  )
}

export default CuriosidadesPage
