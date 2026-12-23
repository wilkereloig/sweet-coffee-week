/*
 * CURIOSIDADES (amarelo) — três momentos, cada um no seu endereço, para o
 * botão voltar funcionar (Wilker, 22/12/2026):
 *   /curiosidades        → Convite: fazer o teste ou ir direto
 *   /curiosidades/teste  → Teste: dez perguntas e a nota
 *   /curiosidades/todas  → o Mural das edições · As marcas que mais participaram ·
 *                          Todas as marcas, de A a Z · Chamada
 * O teste nunca divide a tela com as respostas. A premiação mora no Sweet
 * Awards. Contas em ./consulta.js; texto em src/data/conteudo/curiosidades.js.
 */
import React from 'react'
import { Botao } from '../../components/Botao'
import { Ranking } from '../../components/blocos/Ranking'
import { Chamada } from '../../components/blocos/Chamada'
import { fotoDaMarca, instagramDaMarca, logoDaMarca } from '../../data/imageLibrary'
import { CURIOSIDADES as T } from '../../data/conteudo/curiosidades'
import { marcasDoFestival, maisParticiparam, teste, momentoDaRota } from './consulta'
import { Convite } from './Convite'
import { Teste } from './Teste'
import { Mural } from './Mural'
import { TodasAsMarcas } from './TodasAsMarcas'

const MARCAS = marcasDoFestival()
const PERGUNTAS = teste(MARCAS)
const PARTICIPARAM = maisParticiparam(MARCAS, 10).map((m) => ({
  nome: m.nome, pos: m.pos, logo: logoDaMarca(m.nome), ig: instagramDaMarca(m.nome), valor: T.participaram.valor(m.n),
  foto: m.pos <= 3 ? fotoDaMarca(m.nome) : null,
}))

export function CuriosidadesPage({ path = '/curiosidades', navigate }) {
  const ir = (rota) => (e) => { e.preventDefault(); navigate?.(rota) }
  const momento = momentoDaRota(path)
  return (
    <div className="scw-pg scw-pg--curiosidades">
      {momento === 'convite' && <Convite ir={ir} />}
      {momento === 'teste' && <Teste perguntas={PERGUNTAS} ir={ir} />}
      {momento === 'todas' && <>
        <Mural ir={ir} />
        <Ranking id="cu-participaram-titulo" ancora="participaram" titulo={T.participaram.titulo} desenho="loja" itens={PARTICIPARAM} />
        <TodasAsMarcas marcas={MARCAS} navigate={navigate} />
        <Chamada
          id="cu-chamada-titulo"
          titulo={T.chamada.titulo}
          desenho="loja"
          tinta="#3D1308"
          det="#F10767"
          acao={<Botao desenho="loja" claro href="/participar" onClick={ir('/participar')}>{T.chamada.acao}</Botao>}
        />
      </>}
    </div>
  )
}

export default CuriosidadesPage
