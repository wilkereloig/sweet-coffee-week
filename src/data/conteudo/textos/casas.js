import { br, SCW, AVALIACOES, PESSOAS, ESCALA, NUMEROS, PROMESSA, SEM_VAGA } from './comum.js'
import { edicaoCartoon as C } from '../../festivalFacts.js'

/* -------------------------------------------------------- TENHO UMA CASA */
export const casas = {
  abertura: {
    titulo: 'A cidade na porta da\u00a0sua\u00a0casa.',
    partes: { antes: 'A cidade ', destaque: 'na porta', depois: ' da\u00a0sua\u00a0casa.' },
    apoio: 'Você cria um combo para o tema. O\u00a0festival chama o\u00a0público para provar.',
    botao: { texto: 'Registrar interesse', para: '/quero-participar/#formulario' },
    link: { texto: 'Como funciona', para: '#passos' },
  },
  falas: {
    titulo: 'Vale a pena? Pergunte a quem já\u00a0participou.',
    /* `slug` casa com FALAS (src/data/conteudo/participar.js), que traz nome, vídeo, capa e a fala inteira.
       `trecho` é literal do vídeo (depoimentosFala.js). */
    lista: [
      { slug: 'jolie-cafe-patisserie', pergunta: 'Vale a pena?', trecho: '“Gente, vale demais!”' },
      { slug: 'mr-cupcake-confeitaria', pergunta: 'E se a minha casa for nova?', trecho: '“A gente tinha acabado de abrir a loja.”' },
      { slug: 'o-maestro-cafe', pergunta: 'Vem gente que não me conhecia?', trecho: '“Essa avalanche de Sweet Lovers.”' },
      { slug: 'casa-1190', pergunta: 'Dá trabalho?', trecho: '“11 dias extremamente exaustivos e satisfatórios.”' },
      { slug: 'paneer-patisserie', pergunta: 'O que é isso para Natal?', trecho: '“Um carnatal das docerias da cidade do Natal.”' },
    ],
    botao: { texto: 'Assistir' },
    leitor: { lista: 'Escolher a pergunta', video: (nome, casa) => `Depoimento em vídeo de ${nome}, ${casa}` },
    /* Acervo §17: oito estreantes; no pódio, Sabor de Pão, Casa Alice Doceria e Mariana's Confeitaria. */
    fato: 'Na Cartoon, oito casas participaram pela primeira vez. Três delas subiram ao pódio: Sabor de Pão, Casa Alice Doceria e Mariana’s Confeitaria.',
  },
  combinado: {
    titulo: 'O que fica com você, o que fica com o\u00a0festival.',
    numeros: [
      { chave: 'revenue', ...NUMEROS.dinheiro, texto: 'Nas 17 edições.' },
      { chave: 'avaliacoes', antes: '', valor: AVALIACOES, extenso: AVALIACOES, mede: 'avaliações na Cartoon', texto: `Feitas por ${PESSOAS} pessoas.` },
      { chave: 'notaMedia', antes: '', valor: br(C.notaMedia.value, 1), extenso: br(C.notaMedia.value, 1), mede: 'de nota média na Cartoon', texto: `As notas vão de 5 a\u00a010.`, leitor: `Nota média ${br(C.notaMedia.value, 1)}, ${ESCALA}.` },
    ],
    /* Só o que está confirmado: campanha e relatório (Wilker, 18/11/2026), materiais (faqCentral › materiais-de-divulgacao). */
    listas: [
      { titulo: 'Com você', itens: ['Criar o combo no tema', 'Receber o público', 'Divulgar na sua rede'] },
      { titulo: 'Com o festival', itens: ['Pôr a sua casa na campanha', 'Entregar os materiais oficiais', 'Mandar o relatório das suas avaliações'] },
    ],
    /* Wilker, 25/12/2026: "toda edição Eline faz o percurso provando todos os combos para divulgar". A foto do combo segue como relato. */
    percurso: 'Em toda edição, a Eline Eulália, que idealizou o festival, percorre as casas, prova todos os combos e mostra cada um para divulgar. Costuma ter também foto do\u00a0combo.',
  },
  passos: {
    ancora: 'passos',
    titulo: 'Do interesse ao combo no\u00a0balcão.',
    lista: [
      { titulo: 'Você registra o interesse', texto: 'São sete perguntas, em cerca de dois minutos.' },
      { titulo: 'A organização conversa com você', texto: 'Existe curadoria: nem toda casa entra em toda edição.' },
      { titulo: 'Você cria e testa o combo', texto: 'O tema sai e a cozinha começa. Fotos e materiais ficam no Painel SCW.' },
      { titulo: 'O festival abre e a cidade entra', texto: 'O público prova e dá nota. No fim, você recebe o relatório das suas avaliações.' },
    ],
    botao: { texto: 'Registrar interesse', para: '/quero-participar/#formulario' },
    leitor: 'Desenho de quatro lugares ao longo de um dia: na cafeteria, de manhã, Eline Eulália recebe o interesse da casa pelo celular; na confeitaria, com o Morro do Careca ao fundo, conversa com o dono; na cozinha, ele testa o combo; de noite, a casa abre e duas clientes chegam para provar.', // cena `balcao`
  },
  perguntas: {
    titulo: 'Antes de\u00a0registrar.',
    /* Respostas de src/data/faqCentral.js, encurtadas e com "casa" no lugar de "marca". `id` = o da central. */
    lista: [
      { id: 'existe-taxa-de-participacao', aberta: true, p: 'Existe taxa de participação?', r: 'As condições comerciais são apresentadas direto à casa, durante a inscrição ou a seleção.' },
      { id: 'pre-cadastro-garante-participacao', p: 'Registrar garante a minha vaga?', r: 'Não. Depende da análise da organização, das vagas e dos requisitos da edição.' },
      { id: 'quais-tipos-de-negocios', p: 'Quem pode participar?', r: 'Cafeteria, doceria, confeitaria, restaurante, sorveteria, padaria e outros negócios de comida que combinem com a edição. Sem loja física, depende do formato: precisa dar para produzir e entregar.' },
      { id: 'precisa-criar-combo-exclusivo', p: 'O combo precisa ser inédito?', r: 'Sim. Ele nasce para o tema e segue a composição, o valor e os prazos da edição.' },
      { id: 'e-obrigatorio-decorar', p: 'Preciso decorar a loja?', r: 'A decoração completa pode não ser obrigatória. Os materiais oficiais precisam estar bem usados, e quem quiser ir além é bem-vindo.' },
    ],
    todas: { texto: 'Ver todas as dúvidas', para: '/contato?assunto=casa' },
  },
  registro: {
    titulo: 'O que o formulário\u00a0pede',
    pede: ['Sobre você: nome, WhatsApp e e-mail.', 'Sobre a casa: nome, tipo, Instagram e cidade.'],
    texto: `${PROMESSA} ${SEM_VAGA}`,
    botao: { texto: 'Registrar interesse', para: '/quero-participar/#formulario' },
    troca: { texto: 'Sua empresa quer patrocinar ou apoiar?', link: { texto: 'Quero patrocinar', para: '/participar/marcas' } },
  },
}
