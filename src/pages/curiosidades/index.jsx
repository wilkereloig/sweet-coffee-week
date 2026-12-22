/*
 * CURIOSIDADES (`/curiosidades`, amarelo) — montada com os blocos do sistema
 * em 15/12/2026 (docs/manual-marca/SISTEMA.md). Só curiosidades: a premiação
 * mora no Sweet Awards (Wilker, 15/12/2026).
 *
 * Ordem: 01 Herói (B2) · os joguinhos (Wilker 22/12) · 02 As marcas que mais voltaram (B8) · 03 Dez anos em
 * fatos (B6, na cor da página) · 04 Todas as marcas, de A a Z, com busca ·
 * 05 Chamada final (B15).
 *
 * Dados: contas em ./consulta.js (tests/curiosidades.test.mjs); números de
 * festivalFacts.js; texto em src/data/conteudo/curiosidades.js.
 */
import React from 'react'
import { Botao } from '../../components/Botao'
import { HeroiForma } from '../../components/blocos/HeroiForma'
import { Ranking } from '../../components/blocos/Ranking'
import { Numeros } from '../../components/blocos/Numeros'
import { Chamada } from '../../components/blocos/Chamada'
import festivalFacts from '../../data/festivalFacts'
import { heroPhotos, instagramDaMarca, logoDaMarca } from '../../data/imageLibrary'
import { CURIOSIDADES as T } from '../../data/conteudo/curiosidades'
import { marcasDoFestival, maisParticiparam, temasDiferentes, totalEdicoes, jogos } from './consulta'
import { Jogos } from './Jogos'
import { TodasAsMarcas } from './TodasAsMarcas'

const MARCAS = marcasDoFestival()
const JOGOS = jogos(MARCAS)
const VOLTARAM = maisParticiparam(MARCAS, 10).map((m) => ({
  nome: m.nome, pos: m.pos, logo: logoDaMarca(m.nome), ig: instagramDaMarca(m.nome), valor: T.voltaram.valor(m.n), detalhe: T.voltaram.detalhe(m),
}))
const F = festivalFacts
const NUMEROS = [
  { chave: 'criacoes', valor: F.participations.value, mede: T.fatos.criacoes, icone: 'manga-confeitar' },
  { chave: 'voltam', valor: F.returnRate.value, depois: '%', mede: T.fatos.voltam, grafico: { tipo: 'anel', pct: F.returnRate.value } },
  { chave: 'novas', valor: F.newPerEdition.value, mede: T.fatos.novas, icone: 'loja' },
]
const GRUPO = {
  titulo: T.fatos.grupo,
  /* A Menção Honrosa é premiação: mora no Sweet Awards (Wilker, 15/12). */
  itens: [T.fatos.temas(temasDiferentes(), totalEdicoes), T.fatos.edicoes(totalEdicoes)],
}
/* As marcas nas lojas, sem personagem famoso. */
const FOTOS = heroPhotos('curiosidades')
const reduz = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function CuriosidadesPage({ navigate }) {
  const ir = (rota) => (e) => { e.preventDefault(); navigate?.(rota) }
  const irPara = (id) => (e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: reduz() ? 'auto' : 'smooth' }) }

  return (
    <div className="scw-pg scw-pg--curiosidades">
      <HeroiForma
        id="cu-titulo"
        fotos={FOTOS}
        titulo={<>{T.heroi.titulo[0]}<em className="scw-abre__enfase">{T.heroi.titulo[1]}</em>{T.heroi.titulo[2]}</>}
        lead={T.heroi.lead}
        acoes={<>
          <Botao desenho="estrela" className="d-curiosidades" href="#marcas" onClick={irPara('marcas')}>{T.heroi.procurar}</Botao>
          <Botao desenho="loja" claro href="#voltaram" onClick={irPara('voltaram')}>{T.heroi.voltaram}</Botao>
        </>}
      />

      <Jogos jogos={JOGOS} />

      <Ranking id="cu-voltaram-titulo" ancora="voltaram" className="scw-secao--bege" titulo={T.voltaram.titulo} desenho="loja"
        apoio={T.voltaram.apoio(totalEdicoes)} itens={VOLTARAM}>
        <p className="scw-ranking__nota">{T.voltaram.nota(totalEdicoes)}</p>
      </Ranking>

      <Numeros id="cu-fatos-titulo" titulo={T.fatos.titulo} desenho="estrela" numeros={NUMEROS} grupo={GRUPO} pagina />

      <TodasAsMarcas marcas={MARCAS} navigate={navigate} />

      <Chamada
        id="cu-chamada-titulo"
        titulo={T.chamada.titulo}
        desenho="loja"
        tinta="#3D1308"
        det="#F10767"
        acao={<Botao desenho="loja" claro href="/participar" onClick={ir('/participar')}>{T.chamada.acao}</Botao>}
      />
    </div>
  )
}

export default CuriosidadesPage
