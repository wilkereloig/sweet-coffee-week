/*
 * SWEET AWARDS (`/sweet-awards`, roxo) — texto da página montada com os blocos
 * do sistema (15/12/2026). Estrutura e frases do site cinza
 * (docs/reestruturacao-2026-11/site-cinza/sweet-awards.html).
 *
 * Só texto. Pódios, categorias, nomes e contas vêm de awardsData.js e de
 * src/pages/sweet-awards/consulta.js; os números da Cartoon, de festivalFacts.js.
 * (src/data/conteudo/sweet-awards.js é o texto da versão anterior da página,
 * mantido enquanto os testes dela existirem.)
 */
import { edicaoCartoon as C } from '../festivalFacts.js'

const ICONES = { avaliacoes: 'estrela', avaliadores: 'pessoas' }
/* A nota média vira medidor de 0 a 10 (Wilker 15/12: número com gráfico). */
const GRAFICOS = { notaMedia: { tipo: 'medidor', valor: C.notaMedia.value, max: 10, legenda: `${C.notas10.value}% das notas foram 10.` } }
export const numero = (chave) => ({ chave, ...C[chave], valor: C[chave].value, icone: ICONES[chave], grafico: GRAFICOS[chave] })

/* 01 Herói (B2). */
export const HEROI = {
  titulo: { antes: 'O prêmio que nasce ', destaque: 'das avaliações', depois: '.' },
  lead: 'A cada edição, quem prova os combos dá a nota e define o pódio de cada categoria.',
  acao: (tema) => `Ver os vencedores da ${tema}`,
  secundaria: 'Como funciona',
}

/* 02 Pódios (B9) com o seletor de edição. */
export const PODIOS = {
  titulo: 'Todos os pódios, edição por edição.',
  escolher: 'Escolher a edição',
  folhaTitulo: 'As edições premiadas',
  fechar: 'Fechar',
  verEdicao: 'Ver a edição',
  verTodas: (n) => `Ver as ${n} categorias`,
  trilhas: { juri_tecnico: 'Júri Técnico', sweet_lovers: 'Sweet Lovers' },
  /* Categorias que a Cartoon não teve (as outras: conteudo/home.js). */
  categorias: { 'Melhor Sabor': ['Sabor', 'coracao'], 'Delivery/Takeaway': ['Delivery', 'trajeto'] },
  nota: 'Empate divide a mesma colocação.',
  ilustrativas: 'As imagens da Cartoon são ilustrativas.',
  mencao: (categoria) => `Menção honrosa em ${categoria}:`,
}

/* 03 A última edição em números (B6). */
export const NUMEROS = {
  titulo: 'A Cartoon, avaliada por quem provou.',
  numeros: ['avaliacoes', 'avaliadores', 'notaMedia'].map(numero),
  nota: 'Na edição Cartoon, de 05 a 15 de novembro de 2026.',
}

/* 04 Como funciona (B10). */
export const COMO = {
  titulo: 'Quem prova dá a nota.',
  passos: [
    { desenho: 'combo', titulo: 'Prova o combo', texto: 'Na casa, com o doce, o salgado e a bebida criados para o tema.' },
    { desenho: 'estrela', titulo: 'Avalia cada critério', texto: 'Doce, salgado, bebida, apresentação, atendimento, criatividade e encantamento em loja.' },
    { desenho: 'medalha', titulo: 'A organização apura', texto: 'Confere as avaliações e fecha o pódio de cada categoria.' },
  ],
  combo: 'O Melhor Combo é a média de doce, salgado e bebida. As categorias mudam de uma edição para outra.',
  historiaTitulo: 'Como o prêmio mudou',
  historia: [
    { quando: '2019', texto: 'Uma categoria só, Melhor Combo, avaliado pelo público.' },
    { quando: '2020.2 a 2021.2', texto: 'Um Júri Técnico avaliou junto com o público.' },
    { quando: 'Desde 2022', texto: 'Só o público avalia; a organização confere e apura.' },
  ],
  perguntas: 'Perguntas sobre a avaliação',
}

/* 05 Super Sweet Lover. Nomes e desenhos: conteudo/home.js (ULTIMA_EDICAO.lovers). */
export const LOVERS = {
  titulo: 'Super Sweet Lover.',
  texto: 'Para os Sweet Lovers que mais visitaram as casas na Caça aos Carimbos da Cartoon.',
}

/* 06 Quem mais subiu ao pódio (B8). */
export const HALL = {
  titulo: 'Quem mais subiu ao pódio.',
  apoio: ({ marcas, premios, edicoes }) => `${marcas} marcas, ${premios} colocações, ${edicoes} edições premiadas.`,
  valor: (r) => `${r.total} prêmios`,
  detalhe: (r) => `${r.p1} de 1º lugar`,
  inicio: 10,
  todas: (n) => `Ver as ${n} marcas premiadas`,
  menos: 'Ver só as dez primeiras',
  nota: 'Soma de 1º, 2º e 3º lugares, do Júri Técnico e dos Sweet Lovers. Menção honrosa não conta.',
}

/* 07 Chamada final (B15). A premiação inteira mora nesta página (Wilker,
   15/12): a chamada leva a casa ao próximo pódio. */
export const CHAMADA = {
  titulo: 'O próximo pódio começa com uma casa.',
  acao: 'Quero participar',
  escrever: 'Tem algo a dizer sobre o festival? Escreva para a organização',
}
