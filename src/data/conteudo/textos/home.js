import { SCW, INSTAGRAM, CASAS_CARTOON, PERIODO_CARTOON, AVALIACOES, NUMEROS } from './comum.js'
import { COMO } from '../home.js'
import { REALIZADORA } from '../realizadora.js'

/* ------------------------------------------------------------------ HOME */
export const home = {
  abertura: {
    titulo: 'O festival que põe Natal à\u00a0mesa.',
    partes: { antes: 'O festival que põe Natal ', destaque: 'à\u00a0mesa', depois: '.' },
    apoio: 'A cada edição, um tema. As casas criam um combo exclusivo, e a cidade sai para provar.',
    botao: { texto: 'Conhecer as edições', para: '/edicoes' },
    link: { texto: 'Como funciona', para: '#como-funciona' },
    leitor: 'Desenho de Natal servida em cima de um bolo, de dia.', // cena A, motion/hero
  },
  comoFunciona: {
    titulo: 'O combo é um\u00a0doce, um\u00a0salgado e\u00a0uma\u00a0bebida.', // Wilker, 25/12: a abertura conta a história; aqui se explica o combo
    apoio: 'Veja como foi com o combo d’O\u00a0Maestro\u00a0Café na edição Lovers.', // 1º em Melhor Combo, awardsData 2026.1
    /* Texto e descrição das quatro animações aprovadas em 24/12: { id, titulo, texto, cena }. */
    passos: COMO.passos,
    botao: { texto: 'Ver a edição Lovers', para: '/edicoes/2026.1' },
  },
  podio: {
    titulo: 'Obrigado, Sweet Lovers.',
    edicao: 'Cartoon, a\u00a0edição mais\u00a0recente.', // Wilker, 25/12: nunca "a última edição", que soa como se o festival tivesse acabado
    quando: PERIODO_CARTOON.replace('de 5 a 15', '5\u00a0a\u00a015').replace('de novembro', 'de\u00a0novembro'),
    apoio: 'Vocês rodaram Natal atrás dos combos, provaram, avaliaram e decidiram os\u00a0vencedores.', // só o público avaliou em 2026.2 (awardsData)
    linha: `Foram ${AVALIACOES}\u00a0avaliações em ${CASAS_CARTOON}\u00a0casas.`,
    botao: { texto: 'Ver todos os pódios', para: '/sweet-awards' },
    link: { texto: 'Conhecer os Super Sweet Lovers', para: '/sweet-awards#super-sweet-lovers' },
    nota: 'As imagens da Cartoon são ilustrativas.', // conteudo/sweetAwards.js › PODIOS.ilustrativas
  },
  quemFez: {
    titulo: 'Quem fez a Cartoon acontecer.',
    casas: { rotulo: `As ${CASAS_CARTOON} casas`, leitor: (casa, arroba) => `${casa} no Instagram, ${arroba}` },
    creditos: { patrocinador: 'Patrocinador', apoio: 'Apoio', realizacao: 'Realização' },
    botao: { texto: 'Achar a minha casa', para: '/curiosidades#casas' },
  },
  temas: {
    titulo: 'Já viramos filme, livro e conto de fadas. Por qual você\u00a0começa?',
    botao: { texto: 'Ver as 17 edições', para: '/edicoes' },
    leitor: (tema, ano) => `Ver a edição ${tema}, ${ano}`,
  },
  fala: {
    /* Trecho literal do vídeo (depoimentosFala.js › paneer-patisserie). Aspas obrigatórias. */
    titulo: '“Meio como um carnaval, um carnatal das docerias da cidade do\u00a0Natal.”',
    tituloCel: '“Um carnatal das docerias da cidade do\u00a0Natal.”', // três linhas no celular; também literal
    autor: 'Fernando Gurgel', casa: 'Paneer Pâtisserie',
    botao: { texto: 'Assistir ao depoimento' },
    leitor: 'Depoimento em vídeo de Fernando Gurgel, da Paneer Pâtisserie',
  },
  /* na mesma tela da fala */
  numeros: {
    /* 200.000 ÷ 31.375 lugares da Arena das Dunas = 6,3 (conteudo/home.js › NATAL). */
    lista: [
      { chave: 'combosSold', ...NUMEROS.combos, texto: 'Daria para pôr um combo em cada cadeira da Arena das Dunas, seis\u00a0vezes.' },
      { chave: 'revenue', ...NUMEROS.dinheiro, texto: 'Vendas nas docerias, cafés e restaurantes que participaram.' },
      { chave: 'participations', ...NUMEROS.criados },
    ],
    nota: 'De 2016 a 2026.', // a ressalva já vem em cada número
  },
  portas: {
    titulo: 'E você, entra por qual\u00a0porta?',
    portas: [
      { id: 'casa', titulo: 'Tenho uma casa', texto: 'Crie um combo para o tema e receba quem vem provar.', botao: { texto: 'Quero participar', para: '/participar/casas' } },
      { id: 'marca', titulo: 'Tenho uma marca', texto: 'Apareça na mesa, na vitrine e no celular do público.', botao: { texto: 'Quero patrocinar', para: '/participar/marcas' } },
      { id: 'publico', titulo: 'Vim provar', texto: 'Acompanhe o festival ou passeie pelas edições que já foram.', botao: { texto: 'Seguir no Instagram', para: INSTAGRAM }, link: { texto: 'Ver as edições', para: '/edicoes' } },
    ],
    f2: { texto: `O ${SCW} é uma realização da F2\u00a0Experience, desde 2016.`, link: { texto: 'Conhecer a F2 Experience', para: REALIZADORA.link.href } },
  },
}
