/*
 * Página Contato — os assuntos e o texto editorial (22/12/2026).
 *
 * O que NÃO mora aqui, de propósito:
 *  · as perguntas e respostas → src/data/faqCentral.js (fonte única; também
 *    gera o schema FAQPage). Aqui só se diz quais entram em cada assunto;
 *  · os assuntos do formulário → CONTACT_SUBJECTS em src/data/contactFaq.js
 *    (são os que o banco aceita — validateContact recusa qualquer outro);
 *  · o @ do Instagram → src/config/channels.js; as fotos → imageLibrary.js.
 */

export const ABERTURA = {
  titulo: ['Sobre o que você quer ', 'falar?'],
  buscaRotulo: 'Buscar nas respostas',
  buscaExemplo: 'Ou busque: ingresso, lactose',
  buscar: 'Ver o resultado da busca',
  escolha: 'Escolher o assunto',
  /* celular: a frase que guia, com o atalho para o formulário */
  guia: ['Escolha o assunto para ver as respostas ou', 'escreva para a organização'],
}

/* Cada assunto: as respostas dele (`cats` = assuntos inteiros da central, que
   viram abas; `perguntas` = ids escolhidos), o que o formulário já leva
   preenchido (`envio`, um dos CONTACT_SUBJECTS) e, quando existe um caminho
   melhor que escrever, o `caminho`. Toda pergunta da central aparece em algum
   assunto: tests/faq-central.test.mjs confere. */
export const ASSUNTOS = [
  {
    id: 'provar', icone: 'combo', rotulo: 'Vou provar', titulo: 'Para quem vai provar',
    cats: ['sobre', 'edicao', 'combos', 'atendimento', 'ingredientes', 'awards'],
    envio: 'Dúvida sobre a edição',
  },
  {
    id: 'casa', icone: 'loja', rotulo: 'Tenho uma casa', titulo: 'Para quem tem uma casa',
    cats: ['participacao'],
    envio: 'Estabelecimento interessado',
    caminho: { texto: 'Quer entrar nas próximas edições? O registro de interesse fica em Quero participar.', botao: 'Registrar interesse', icone: 'loja', rota: '/participar/casas', cor: 'd-participar' },
  },
  {
    id: 'marca', icone: 'apoio', rotulo: 'Quero patrocinar', titulo: 'Para quem quer patrocinar',
    perguntas: ['como-patrocinar-ou-apoiar', 'tipos-de-parceria', 'uso-da-marca-do-festival'],
    envio: 'Parceria ou patrocínio',
    caminho: { texto: 'Patrocínio, ativação, mídia e brindes: a proposta entra por Quero participar.', botao: 'Enviar proposta', icone: 'megafone', rota: '/participar/marcas', cor: 'd-participar' },
  },
  {
    id: 'imprensa', icone: 'imprensa', rotulo: 'Sou da imprensa', titulo: 'Para imprensa e criadores',
    perguntas: ['imprensa-solicita-informacoes', 'solicitar-entrevista', 'o-festival-possui-press-kit', 'criadores-de-conteudo', 'credenciamento-para-influenciadores'],
    envio: 'Imprensa e entrevistas',
    dica: 'Diga o veículo, a pauta e o prazo.',
  },
  {
    id: 'problema', icone: 'atendimento', rotulo: 'Tive um problema', titulo: 'Para resolver um problema',
    cats: ['suporte'],
    envio: 'Outro assunto',
    caminho: { texto: 'Foi com um pedido? Pagamento, entrega e troca são com a casa que fez a venda. Fale primeiro com ela.' },
    dica: 'Conte qual foi a casa, a data, o horário e o que aconteceu.',
  },
  {
    id: 'opiniao', icone: 'depoimento', rotulo: 'Quero opinar', titulo: 'A sua opinião',
    perguntas: [],
    envio: 'Sugestão ou feedback',
    dica: 'O que você gostou, o que mudaria, o que quer ver na próxima.',
  },
]

/* Antes de escolher: uma pergunta-chave de cada público. É seleção editorial,
   NÃO "as mais buscadas" (não há medição disso, A4). */
export const COMECE = {
  titulo: 'Comece por aqui',
  perguntas: [
    'preciso-comprar-ingresso',
    'quando-acontece-a-proxima-edicao',
    'qual-e-o-valor-do-combo',
    'como-encontro-participantes-e-horarios',
    'opcoes-sem-lactose-gluten-veganas',
    'problema-com-meu-pedido',
  ],
}

export const RESPOSTAS = {
  abas: 'Escolher o tema das respostas',
  indice: 'Ir para um tema',
  tituloBusca: 'Resultado da busca',
  limpar: 'Limpar busca',
  vazio: 'Nenhuma resposta com essas palavras. Tente outra, como pagamento, lactose ou patrocínio, ou escreva para a organização.',
}

/* Nome do assunto na tela quando difere do que o banco aceita (a lista é
   validada na função do Supabase; trocar lá exige migração). */
export const NOME_ASSUNTO = { 'Sugestão ou feedback': 'Sugestão ou opinião' }

/* Quem vem do Guia da Doçura (`/contato?assunto=casa&guia`) já encontra o pedido começado. */
export const PEDIDO_GUIA = 'Quero pedir a prova do Guia da Doçura.\n\nNome da casa:\nCidade:\nInstagram ou site:'

export const FORMULARIO = {
  titulo: 'Escreva para a organização',
  prazo: 'A equipe responde por e-mail, em dias úteis.',
  campos: {
    name: { rotulo: 'Seu nome', autoComplete: 'name' },
    email: { rotulo: 'E-mail', autoComplete: 'email' },
    subject: { rotulo: 'Assunto', vazio: 'Escolha o assunto' },
    message: { rotulo: 'Mensagem' },
  },
  nota: 'Usamos seus dados só para responder esta mensagem.',
  enviar: 'Enviar mensagem',
  enviando: 'Enviando…',
  erro: 'Não foi possível enviar agora. Sua mensagem continua aqui: tente de novo em alguns minutos ou fale com a gente no',
  okTitulo: 'Mensagem enviada.',
  okTexto: 'A organização do Sweet & Coffee Week recebeu sua mensagem e responde pelo e-mail informado, em dias úteis.',
  okDeNovo: 'Enviar outra mensagem',
  direto: 'Prefere mensagem direta?',
}
