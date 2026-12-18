/* Central de dúvidas do Sweet & Coffee Week — 85 perguntas em 9 assuntos à vista.
   Origem: design_handoff_site_institucional/faq-dados.js (conteúdo novo do redesign 2026).
   Fonte única: alimenta a interface (busca, filtros, accordions) e o schema FAQPage.
   Dados que mudam a cada edição ficam em EDICAO; links ficam em LINKS. */
import { proximaEdicao as PROX } from './proximaEdicao.js'
import { festivalFacts as F } from './festivalFacts.js'
import { RESULTADOS } from './resultadosEdicao.js'

const FAQ_DADOS = (function () {
  var EDICAO = {
    // Fonte: proximaEdicao.js. null => resposta segura.
    tema: PROX.tema,
    periodo: PROX.periodo,
    duracao: PROX.duracao,
    valorCombo: PROX.valorCombo,
    formatoCombo: '1 doce + 1 salgado + 1 bebida',
    cidades: 'Natal e Parnamirim',
    avaliacoes: null,
    resultados: null,
    // Última edição realizada (histórico, seguro para citar). Código, tema,
    // período e contagem vêm JUNTOS da base (festivalFacts.lastEdition): quando
    // a próxima edição for registrada, nenhum deles fica para trás.
    ultima: { code: F.lastEdition.code, tema: F.lastEdition.tema, periodo: F.lastEdition.periodo, edicoes: F.editions.value },
  };

  var LINKS = {
    participar: { rota: 'participar', label: 'Ir para Quero participar' },
    apoiar: { rota: 'apoiar', label: 'Ir para Quero participar' },
    contato: { rota: 'contato', label: 'Falar com a organização' },
    awards: { rota: 'awards', label: 'Ver o histórico do Sweet Awards' },
    edicoes: { rota: 'edicoes', label: 'Ver o histórico de edições' },
    formulario: { ancora: '#mensagem', label: 'Ir para o formulário' },
    preCadastro: { ancora: '#pre-cadastro', label: 'Ir para o registro de interesse' },
    instagram: { url: 'https://www.instagram.com/sweetcoffeeweek/', label: '@sweetcoffeeweek' },
    // Pendentes de rota própria — respostas apontam para canais oficiais até existirem:
    mapa: null,
    regulamentoRota: null,
    regulamentoAwards: null,
    areaAvaliacao: null,
    imprensa: { rota: 'contato', label: 'Enviar solicitação de imprensa' },
    pressKit: null,
  };

  var AVISO = 'As informações serão divulgadas no site e nos canais oficiais do Sweet & Coffee Week.';

  var CATEGORIAS = [
    ['todas', 'Todas'],
    ['sobre', 'Sobre o festival'],
    ['edicao', 'Próxima edição'],
    ['combos', 'Combos e estabelecimentos'],
    ['atendimento', 'Atendimento e consumo'],
    ['ingredientes', 'Ingredientes e acessibilidade'],
    ['rota', 'Rota da Doçura'],
    ['awards', 'Sweet Awards'],
    ['participacao', 'Participação de estabelecimentos'],
    ['parcerias', 'Parcerias, imprensa e criadores'],
    ['suporte', 'Suporte e problemas'],
  ];

  var P = [
    // ---------- Sobre o festival ----------
    { id: 'o-que-e-o-sweet-coffee-week', cat: 'sobre', p: 'O que é o Sweet & Coffee Week?',
      r: ['O Sweet & Coffee Week é um festival gastronômico criado em Natal, em 2016. Em cada edição, cafeterias, docerias, confeitarias, restaurantes e outras marcas participantes desenvolvem combos e experiências exclusivas inspirados em um tema central.',
          'Tradicionalmente, o combo reúne um doce, um salgado e uma bebida por um valor definido para a edição.'],
      k: ['festival', 'o que e', 'como funciona', 'gastronomia', 'natal', 'historia'] },
    { id: 'como-funciona-o-festival', cat: 'sobre', p: 'Como funciona o festival?',
      r: ['O público consulta os participantes, conhece os combos disponíveis e escolhe quais estabelecimentos quer visitar. Cada marca cria uma receita própria para o tema da edição, seguindo as regras gerais definidas pela organização.'],
      k: ['funcionamento', 'circuito', 'visitar', 'combos'] },
    { id: 'acontece-em-um-unico-local', cat: 'sobre', p: 'O Sweet & Coffee Week acontece em um único local?',
      r: ['Não. O festival é um circuito nos próprios estabelecimentos participantes. Endereços e horários são divulgados nos canais oficiais de cada edição.'],
      k: ['local', 'endereco', 'onde', 'circuito', 'mapa'] },
    { id: 'quem-pode-participar-como-publico', cat: 'sobre', p: 'Quem pode participar do festival como público?',
      r: ['Qualquer pessoa pode visitar os estabelecimentos e consumir os combos. Não é necessário fazer inscrição para participar do circuito.'],
      k: ['publico', 'inscricao', 'quem pode', 'participar'] },
    { id: 'preciso-comprar-ingresso', cat: 'sobre', p: 'Preciso comprar ingresso?',
      r: ['Não. O acesso ao festival é gratuito. O público paga apenas pelos produtos consumidos em cada estabelecimento.'],
      k: ['ingresso', 'entrada', 'gratuito', 'pagar'] },
    { id: 'acontece-somente-em-natal', cat: 'sobre', p: 'O festival acontece somente em Natal?',
      r: ['Natal é a principal cidade do circuito. Dependendo da edição, também há participantes em Parnamirim ou em outros municípios da região metropolitana.'],
      k: ['natal', 'parnamirim', 'cidades', 'regiao metropolitana'] },
    { id: 'por-que-cada-edicao-tem-tema', cat: 'sobre', p: 'Por que cada edição tem um tema?',
      r: ['O tema orienta a criação dos combos, das apresentações e das experiências oferecidas pelas marcas. Ao longo da história, o festival já trabalhou referências como infância, música, cinema, livros, viagens, cultura potiguar e celebrações.'],
      k: ['tema', 'temas', 'criacao', 'inspiracao'] },
    { id: 'quem-sao-os-sweet-lovers', cat: 'sobre', p: 'Quem são os Sweet Lovers?',
      r: ['É a comunidade que acompanha, visita, compartilha e avalia o Sweet & Coffee Week: os fãs do festival, não só quem provou um combo uma vez.'],
      k: ['sweet lovers', 'comunidade', 'fas', 'publico'] },
    { id: 'quem-idealizou-o-festival', cat: 'sobre', p: 'Quem idealizou o Sweet & Coffee Week?',
      r: ['A jornalista e diretora criativa Eline Eulália, em 2016. A realização é da F2 Experience.'],
      k: ['idealizadora', 'criadora', 'eline', 'organizacao', 'f2 experience'] },

    // ---------- Edição atual ----------
    { id: 'quando-acontece-a-proxima-edicao', cat: 'edicao', p: 'Quando acontece a próxima edição?',
      r: ['As datas são divulgadas no site e nos canais oficiais do Sweet & Coffee Week. O calendário muda a cada edição.'],
      k: ['data', 'datas', 'quando', 'proxima edicao', 'calendario'], dyn: 'periodo' },
    { id: 'quanto-tempo-dura-o-festival', cat: 'edicao', p: 'Quanto tempo dura o festival?',
      r: ['A duração é definida pela organização de cada edição. Normalmente, o circuito acontece durante vários dias consecutivos, incluindo mais de um fim de semana.'],
      k: ['duracao', 'dias', 'quanto tempo', 'periodo'], dyn: 'duracao' },
    { id: 'qual-e-o-tema-da-edicao-atual', cat: 'edicao', p: 'Qual é o tema da edição atual?',
      r: ['O tema é anunciado no site e nos canais oficiais do Sweet & Coffee Week antes de cada edição.'],
      k: ['tema atual', 'edicao atual', 'proposta'], dyn: 'tema' },
    { id: 'qual-e-o-valor-do-combo', cat: 'edicao', p: 'Qual é o valor do combo?',
      r: ['O valor oficial é anunciado antes do início de cada edição. Todos os estabelecimentos respeitam o preço definido para o combo oficial, salvo produtos adicionais pedidos pelo cliente.'],
      k: ['valor', 'preco', 'quanto custa', 'combo'], dyn: 'valorCombo' },
    { id: 'o-preco-e-o-mesmo-em-todos', cat: 'edicao', p: 'O preço é o mesmo em todos os estabelecimentos?',
      r: ['O valor do combo oficial é padronizado. Pedidos extras, substituições, adicionais, taxa de entrega e outros produtos do cardápio podem ter cobrança separada.'],
      k: ['preco', 'padronizado', 'adicionais', 'taxa'] },
    { id: 'o-combo-fica-disponivel-depois', cat: 'edicao', p: 'O combo fica disponível depois do encerramento?',
      r: ['Não há garantia. Os combos são criações especiais para o período do festival. Depois do encerramento, cada estabelecimento decide se mantém algum produto no cardápio.'],
      k: ['depois', 'encerramento', 'continua', 'cardapio'] },
    { id: 'onde-acompanho-novidades', cat: 'edicao', p: 'Onde acompanho novidades e mudanças da programação?',
      r: ['As atualizações são publicadas no site e nos canais oficiais do Sweet & Coffee Week. Mudanças de horário, indisponibilidade e comunicados específicos também podem ser divulgados pelos próprios participantes.'],
      k: ['novidades', 'programacao', 'atualizacao', 'instagram', 'canais'] },

    // ---------- Combos e estabelecimentos ----------
    { id: 'os-combos-sao-iguais-em-todos', cat: 'combos', p: 'Os combos são iguais em todos os estabelecimentos?',
      r: ['Não. Todos seguem a estrutura e o tema da edição, mas cada participante desenvolve receitas, nomes, apresentações e experiências próprias.'],
      k: ['iguais', 'diferente', 'receita', 'combo'] },
    { id: 'o-que-vem-no-combo', cat: 'combos', p: 'O que normalmente vem no combo?',
      r: ['O formato tradicional reúne um doce, um salgado e uma bebida. A composição exata pode ser adaptada pela organização em edições especiais.'],
      k: ['composicao', 'doce', 'salgado', 'bebida', 'formato'], dyn: 'formatoCombo' },
    { id: 'posso-comprar-apenas-uma-parte', cat: 'combos', p: 'Posso comprar apenas uma parte do combo?',
      r: ['O preço promocional corresponde ao combo completo. A venda separada dos itens depende da disponibilidade e da política de cada estabelecimento, e pode ter outro valor.'],
      k: ['separado', 'parte', 'unidade', 'preco'] },
    { id: 'posso-trocar-um-item-do-combo', cat: 'combos', p: 'Posso trocar um item do combo?',
      r: ['As substituições dependem do estabelecimento. Como o combo foi desenvolvido como uma experiência completa, algumas trocas podem não ser possíveis ou podem alterar o preço e a proposta original.'],
      k: ['trocar', 'substituir', 'item', 'alteracao'] },
    { id: 'produtos-criados-para-o-festival', cat: 'combos', p: 'Os produtos são criados especialmente para o festival?',
      r: ['Sim. O combo oficial é desenvolvido para a edição e segue o tema, as regras e os critérios definidos pela organização.'],
      k: ['exclusivo', 'inedito', 'criacao', 'produto'] },
    { id: 'existe-limite-de-combos-por-pessoa', cat: 'combos', p: 'Existe limite de combos por pessoa?',
      r: ['Normalmente não. O estabelecimento pode estabelecer limites temporários quando houver grande demanda ou estoque reduzido.'],
      k: ['limite', 'quantidade', 'por pessoa'] },
    { id: 'os-combos-podem-acabar', cat: 'combos', p: 'Os combos podem acabar antes do fim do dia?',
      r: ['Sim. Os produtos dependem da capacidade de produção e da disponibilidade de ingredientes de cada participante. Em dias de maior movimento, alguns itens podem se esgotar.'],
      k: ['acabar', 'esgotar', 'estoque', 'disponibilidade'] },
    { id: 'como-encontro-participantes-e-horarios', cat: 'combos', p: 'Como encontro participantes, endereços e horários?',
      r: ['Participantes, endereços e horários são divulgados nos canais oficiais de cada edição. Antes de sair, confirme o horário com o estabelecimento.'],
      k: ['participantes', 'endereco', 'horario', 'mapa', 'lista'] },
    { id: 'todos-participam-todos-os-dias', cat: 'combos', p: 'Todos os estabelecimentos participam durante todos os dias?',
      r: ['Nem sempre. Cada participante segue seus próprios dias e horários de funcionamento, e algumas marcas podem não abrir em determinados dias da semana.'],
      k: ['dias', 'horario', 'funcionamento', 'aberto'] },
    { id: 'posso-montar-um-roteiro', cat: 'combos', p: 'Posso montar um roteiro com vários participantes?',
      r: ['Sim, e é essa a proposta: descobrir marcas e endereços diferentes. Organizar as visitas por região ou horário ajuda a provar mais.'],
      k: ['roteiro', 'rota', 'varios', 'planejar'] },

    // ---------- Atendimento e consumo ----------
    { id: 'preciso-fazer-reserva', cat: 'atendimento', p: 'Preciso fazer reserva?',
      r: ['Depende do estabelecimento. Em locais pequenos, para grupos maiores ou em horários de grande movimento, a reserva pode ser recomendada ou obrigatória.'],
      k: ['reserva', 'mesa', 'grupo'] },
    { id: 'posso-consumir-no-local', cat: 'atendimento', p: 'Posso consumir no local?',
      r: ['Depende da estrutura de cada participante. Alguns oferecem mesas e atendimento completo; outros trabalham principalmente com retirada ou entrega.'],
      k: ['consumir', 'no local', 'mesa', 'salao'] },
    { id: 'combos-em-delivery', cat: 'atendimento', p: 'Os combos estão disponíveis para delivery?',
      r: ['A disponibilidade de delivery é definida por cada estabelecimento. Taxas, regiões atendidas, aplicativos e horários podem variar.'],
      k: ['delivery', 'entrega', 'ifood', 'aplicativo', 'taxa'] },
    { id: 'posso-retirar-o-pedido', cat: 'atendimento', p: 'Posso retirar o pedido no estabelecimento?',
      r: ['Quando o participante oferece retirada, o pedido pode ser solicitado pelos canais informados pela própria marca. Confirme prazo, pagamento e disponibilidade antes de se deslocar.'],
      k: ['retirada', 'takeaway', 'buscar', 'pedido'] },
    { id: 'formas-de-pagamento', cat: 'atendimento', p: 'Quais formas de pagamento são aceitas?',
      r: ['Cada estabelecimento define suas formas de pagamento. Consulte antes se aceita dinheiro, Pix, cartão, vale ou pagamento por aplicativo.'],
      k: ['pagamento', 'pix', 'cartao', 'dinheiro', 'vale'] },
    { id: 'cupons-e-fidelidade', cat: 'atendimento', p: 'Posso usar cupons, descontos ou programas de fidelidade?',
      r: ['O uso de benefícios externos depende das regras do estabelecimento, e eles podem não ser cumulativos com o preço promocional do festival.'],
      k: ['cupom', 'desconto', 'fidelidade', 'promocao'] },
    { id: 'criancas-podem-participar', cat: 'atendimento', p: 'Crianças podem participar?',
      r: ['Sim. O festival é aberto ao público. A presença de espaço infantil, cadeiras para crianças ou produtos adequados a determinadas idades depende de cada local.'],
      k: ['criancas', 'infantil', 'familia', 'kids'] },
    { id: 'animais-sao-permitidos', cat: 'atendimento', p: 'Animais são permitidos?',
      r: ['A política para animais varia entre os estabelecimentos. Confirme diretamente se o local é pet friendly e quais regras precisam ser respeitadas.'],
      k: ['pet', 'animais', 'cachorro', 'pet friendly'] },
    { id: 'posso-levar-para-viagem', cat: 'atendimento', p: 'Posso levar o combo para viagem?',
      r: ['Na maioria dos casos sim, mas depende do tipo de produto e da embalagem oferecida. Alguns itens ficam melhores quando consumidos na hora.'],
      k: ['viagem', 'embalagem', 'levar', 'para levar'] },
    { id: 'taxa-de-servico', cat: 'atendimento', p: 'O estabelecimento pode cobrar taxa de serviço?',
      r: ['A cobrança segue a política do próprio local e deve ser informada ao consumidor. O valor oficial do combo não inclui automaticamente serviços ou produtos adicionais.'],
      k: ['taxa', 'servico', 'couvert', 'cobranca'] },

    // ---------- Ingredientes e acessibilidade ----------
    { id: 'como-confirmar-ingredientes-e-alergenicos', cat: 'ingredientes', p: 'Como confirmar ingredientes e possíveis alergênicos?',
      r: ['Entre em contato diretamente com o estabelecimento antes de fazer o pedido. A marca responsável pela produção é quem pode informar ingredientes, modo de preparo e possíveis alergênicos.'],
      k: ['ingredientes', 'alergia', 'alergenico', 'alergenicos', 'composicao', 'gluten', 'lactose', 'restricao'] },
    { id: 'opcoes-sem-lactose-gluten-veganas', cat: 'ingredientes', p: 'Existem opções sem lactose, sem glúten, veganas ou vegetarianas?',
      r: ['Alguns participantes oferecem opções específicas, mas isso não é obrigatório. Confirme diretamente com o estabelecimento.'],
      k: ['lactose', 'gluten', 'vegano', 'vegetariano', 'restricao', 'intolerancia', 'alergia', 'zero lactose', 'sem gluten'] },
    { id: 'contaminacao-cruzada', cat: 'ingredientes', p: 'Uma opção sem determinado ingrediente é livre de contaminação cruzada?',
      r: ['Não necessariamente. Mesmo quando uma receita não usa determinado ingrediente, ela pode ser preparada em uma cozinha que também manipula leite, glúten, ovos, castanhas ou outros alergênicos.'],
      k: ['contaminacao cruzada', 'gluten', 'lactose', 'castanha', 'traco', 'alergia', 'alergenico', 'seguro'] },
    { id: 'alergias-graves', cat: 'ingredientes', p: 'Pessoas com alergias graves devem tomar algum cuidado especial?',
      r: ['Sim. Informe claramente a restrição antes do pedido e confirme ingredientes, utensílios, armazenamento e risco de contato cruzado. Em caso de dúvida, não consuma o produto.'],
      k: ['alergia grave', 'anafilaxia', 'cuidado', 'restricao'] },
    { id: 'informacoes-nutricionais', cat: 'ingredientes', p: 'Como confirmar informações nutricionais?',
      r: ['O festival não padroniza fichas nutricionais dos combos. Quando essas informações existirem, devem ser solicitadas diretamente ao estabelecimento responsável.'],
      k: ['nutricional', 'calorias', 'tabela', 'ficha'] },
    { id: 'como-verificar-acessibilidade', cat: 'ingredientes', p: 'Como verificar a acessibilidade de um estabelecimento?',
      r: ['A estrutura física varia entre os participantes. Consulte previamente, com o próprio estabelecimento, informações sobre entrada acessível, banheiro adaptado, estacionamento, elevador e circulação interna.'],
      k: ['acessibilidade', 'cadeira de rodas', 'rampa', 'banheiro adaptado', 'mobilidade'] },
    { id: 'atendimento-ou-adaptacao-especifica', cat: 'ingredientes', p: 'Posso solicitar atendimento ou adaptação específica?',
      r: ['A solicitação deve ser feita diretamente ao estabelecimento, com antecedência sempre que possível. A viabilidade depende da estrutura e da equipe disponível.'],
      k: ['adaptacao', 'atendimento', 'apoio', 'acessibilidade'] },

    // ---------- Rota da Doçura ----------
    { id: 'o-que-e-a-rota-da-docura', cat: 'rota', p: 'O que é a Rota da Doçura?',
      r: ['A Rota da Doçura é uma ação de engajamento que incentiva o público a visitar diferentes participantes e registrar sua jornada pelo festival. Dependendo da edição, pode incluir carimbos, desafios, sorteios, brindes ou premiações.'],
      k: ['rota da docura', 'passaporte', 'carimbo', 'sorteio'] },
    { id: 'rota-acontece-em-todas-as-edicoes', cat: 'rota', p: 'A Rota da Doçura acontece em todas as edições?',
      r: ['Não necessariamente. A ação depende do planejamento de cada edição e é anunciada oficialmente quando está ativa.'],
      k: ['rota', 'todas as edicoes', 'acontece'] },
    { id: 'como-participo-da-rota', cat: 'rota', p: 'Como participo da Rota da Doçura?',
      r: ['Consulte o regulamento vigente, obtenha o material indicado e siga as regras de validação. A participação pode exigir compras em estabelecimentos diferentes, registros, carimbos ou publicações nas redes sociais.'],
      k: ['participar', 'rota', 'regulamento', 'como funciona'] },
    { id: 'como-consigo-carimbo', cat: 'rota', p: 'Como consigo um carimbo ou validação?',
      r: ['A validação normalmente acontece após a compra do combo oficial. É necessário apresentar o material da rota ao estabelecimento e seguir o procedimento informado pela organização.'],
      k: ['carimbo', 'validacao', 'selo', 'comprovar'] },
    { id: 'compras-repetidas-contam', cat: 'rota', p: 'Compras repetidas no mesmo estabelecimento contam mais de uma vez?',
      r: ['Depende do regulamento da edição. Algumas ações consideram apenas participantes diferentes; outras podem permitir mais de um registro no mesmo local.'],
      k: ['repetida', 'mesmo estabelecimento', 'contar', 'regulamento'] },
    { id: 'participar-sem-publicar', cat: 'rota', p: 'Posso participar sem publicar nas redes sociais?',
      r: ['Depende da mecânica da ação. Quando uma publicação fizer parte da validação ou do sorteio, essa exigência estará indicada no regulamento.'],
      k: ['redes sociais', 'publicar', 'instagram', 'story'] },
    { id: 'perdi-o-passaporte', cat: 'rota', p: 'O que acontece se eu perder meu mapa, cartão ou passaporte?',
      r: ['Registros perdidos podem não ser recuperados. Guarde o material em bom estado e, quando permitido, fotografe-o para manter um registro pessoal.'],
      k: ['perdi', 'passaporte', 'cartao', 'mapa'] },
    { id: 'como-sei-se-fui-contemplado', cat: 'rota', p: 'Como sei se fui contemplado?',
      r: ['Os resultados são divulgados pelos canais oficiais, conforme o cronograma da promoção. A organização também pode entrar em contato usando os dados fornecidos pelo participante.'],
      k: ['sorteio', 'contemplado', 'resultado', 'ganhador'] },
    { id: 'regulamento-da-rota', cat: 'rota', p: 'Onde encontro o regulamento completo da Rota da Doçura?',
      r: ['Nas edições com Rota da Doçura, o regulamento é divulgado nos canais oficiais do Sweet & Coffee Week.'],
      k: ['regulamento', 'regras', 'rota'] },

    // ---------- Sweet Awards ----------
    { id: 'o-que-e-o-sweet-awards', cat: 'awards', p: 'O que é o Sweet Awards?',
      r: ['É a premiação do festival. Desde 2019, reconhece os combos e as casas que se destacam em cada categoria, a partir da avaliação do público.'],
      k: ['sweet awards', 'premiacao', 'premio', 'reconhecimento'] },
    { id: 'categorias-avaliadas', cat: 'awards', p: 'Quais são as categorias avaliadas?',
      r: ['As categorias podem mudar por edição. Entre as já utilizadas estão Melhor Combo, Melhor Doce, Melhor Salgado, Melhor Bebida, Melhor Atendimento, Melhor Apresentação, Melhor Criatividade e Encantamento em Loja.'],
      k: ['categorias', 'melhor combo', 'melhor doce', 'atendimento'] },
    { id: 'quem-pode-votar', cat: 'awards', p: 'Quem avalia os combos?',
      r: ['Desde 2022, só o público: os Sweet Lovers que provaram o combo. De 2020.2 a 2021.2, um Júri Técnico avaliou em paralelo. As regras de cada edição ficam no regulamento.'],
      k: ['votar', 'voto', 'juri', 'publico', 'sweet lovers'] },
    { id: 'como-faco-uma-avaliacao', cat: 'awards', p: 'Como faço uma avaliação?',
      r: ['O caminho para avaliar é divulgado nos canais oficiais durante a edição. Podem ser pedidas informações para evitar avaliações duplicadas ou inválidas.'],
      k: ['avaliar', 'avaliacao', 'votar', 'nota'] },
    { id: 'preciso-consumir-para-avaliar', cat: 'awards', p: 'Preciso consumir o combo para avaliar?',
      r: ['Sim. A avaliação deve vir de uma experiência real de consumo, não de fotos, divulgação ou preferência pela marca.'],
      k: ['consumir', 'avaliar', 'experiencia', 'voto'] },
    { id: 'o-que-considerar-na-avaliacao', cat: 'awards', p: 'O que deve ser considerado na avaliação?',
      r: ['Considere sabor, equilíbrio entre os itens, apresentação, criatividade, relação com o tema, atendimento e a experiência geral no estabelecimento.'],
      k: ['criterios', 'avaliacao', 'sabor', 'apresentacao'] },
    { id: 'posso-alterar-minha-avaliacao', cat: 'awards', p: 'Posso alterar minha avaliação depois de enviá-la?',
      r: ['Depende do funcionamento da plataforma. Antes de confirmar, revise com cuidado as notas e as informações preenchidas.'],
      k: ['alterar', 'editar', 'avaliacao', 'corrigir'] },
    { id: 'como-os-votos-sao-validados', cat: 'awards', p: 'Como as avaliações são validadas?',
      r: ['O sistema e a organização podem aplicar critérios para identificar duplicidades, comportamentos incomuns, cadastros inválidos ou tentativas de manipulação.'],
      k: ['validacao', 'voto', 'fraude', 'duplicado'] },
    { id: 'mais-seguidores-vence', cat: 'awards', p: 'O estabelecimento com mais seguidores vence automaticamente?',
      r: ['Não. O resultado segue os critérios e o processo de avaliação definidos para cada categoria.'],
      k: ['seguidores', 'instagram', 'vence', 'popularidade'] },
    { id: 'o-que-acontece-em-caso-de-empate', cat: 'awards', p: 'O que acontece em caso de empate?',
      r: ['A organização pode aplicar critérios de desempate previstos no regulamento ou reconhecer mais de um participante na mesma colocação.'],
      k: ['empate', 'desempate', 'colocacao'] },
    { id: 'quando-os-resultados-sao-divulgados', cat: 'awards', p: 'Quando os resultados são divulgados?',
      r: ['Os vencedores são anunciados após o encerramento das avaliações, a conferência dos resultados e a validação da organização.'],
      k: ['resultado', 'divulgacao', 'vencedores', 'quando'], dyn: 'resultados' },
    { id: 'vencedores-de-edicoes-anteriores', cat: 'awards', p: 'Onde encontro os vencedores das edições anteriores?',
      r: ['Os resultados históricos ficam na página do Sweet Awards, com o pódio de cada categoria por edição.'],
      k: ['vencedores', 'historico', 'edicoes anteriores', 'podio'], link: 'awards' },
    { id: 'premio-em-dinheiro', cat: 'awards', p: 'Os vencedores recebem prêmio em dinheiro?',
      r: ['A premiação e os benefícios variam por edição. O reconhecimento pode incluir troféus, certificados, divulgação, materiais de comunicação ou outros benefícios previstos no regulamento.'],
      k: ['premio', 'dinheiro', 'trofeu', 'beneficio'] },

    // ---------- Participação de estabelecimentos ----------
    { id: 'como-demonstrar-interesse-em-participar', cat: 'participacao', p: 'Como uma marca gastronômica demonstra interesse em participar?',
      r: ['A marca registra o interesse pelo formulário da página Quero participar, para as próximas edições, ou fala com a organização pelo canal indicado. Quando um novo processo de seleção abrir, a equipe envia as orientações.'],
      k: ['participar', 'inscricao', 'pre-cadastro', 'marca', 'interesse'], link: 'participar' },
    { id: 'quais-tipos-de-negocios', cat: 'participacao', p: 'Quais tipos de negócios podem participar?',
      r: ['A seleção pode incluir cafeterias, docerias, confeitarias, restaurantes, sorveterias, padarias, marcas autorais e outros negócios gastronômicos compatíveis com a proposta da edição.'],
      k: ['tipos', 'cafeteria', 'doceria', 'restaurante', 'quem pode'] },
    { id: 'e-obrigatorio-ter-loja-fisica', cat: 'participacao', p: 'É obrigatório ter loja física?',
      r: ['Depende do formato da edição. Marcas sem ponto físico podem ser aceitas quando houver estrutura de produção, retirada, entrega ou participação presencial compatível com o regulamento.'],
      k: ['loja fisica', 'ponto', 'delivery', 'sem loja'] },
    { id: 'pre-cadastro-garante-participacao', cat: 'participacao', p: 'Registrar interesse garante participação?',
      r: ['Não. O formulário registra o interesse da marca. A participação depende da análise da organização, da disponibilidade de vagas, da adequação ao projeto e do cumprimento dos requisitos.'],
      k: ['pre-cadastro', 'garante', 'vaga', 'selecao'] },
    { id: 'como-os-participantes-sao-selecionados', cat: 'participacao', p: 'Como os participantes são selecionados?',
      r: ['A organização pode considerar qualidade, regularidade do negócio, capacidade operacional, atendimento, localização, proposta de combo, alinhamento com o tema e disponibilidade de vagas.'],
      k: ['selecao', 'curadoria', 'criterios', 'escolha'] },
    { id: 'existe-taxa-de-participacao', cat: 'participacao', p: 'Existe taxa de participação?',
      r: ['As condições comerciais são apresentadas diretamente às marcas durante o processo de inscrição ou seleção.'],
      k: ['taxa', 'custo', 'valor', 'participacao'] },
    { id: 'precisa-criar-combo-exclusivo', cat: 'participacao', p: 'O estabelecimento precisa criar um combo exclusivo?',
      r: ['Sim. O participante desenvolve uma experiência inédita e alinhada ao tema, respeitando a composição, o valor, os prazos e as orientações do festival.'],
      k: ['combo exclusivo', 'inedito', 'criar', 'receita'] },
    { id: 'casa-recebe-relatorio-das-avaliacoes', cat: 'participacao', p: 'A casa recebe o resultado das avaliações?',
      r: ['Sim. Depois de cada edição, toda casa participante recebe o relatório das avaliações que recebeu.'],
      k: ['relatorio', 'avaliacoes', 'resultado', 'notas', 'retorno'] },
    { id: 'e-obrigatorio-decorar', cat: 'participacao', p: 'É obrigatório decorar o estabelecimento?',
      r: ['A ambientação completa pode não ser obrigatória, mas a marca deve usar corretamente os materiais oficiais e apresentar o festival de forma clara. Experiências adicionais são estimuladas quando forem viáveis.'],
      k: ['decoracao', 'ambientacao', 'loja', 'materiais'] },
    { id: 'combo-durante-todo-o-festival', cat: 'participacao', p: 'O participante precisa oferecer o combo durante todo o festival?',
      r: ['Sim, nos dias e horários previamente informados. Eventuais indisponibilidades devem ser comunicadas ao público e à organização.'],
      k: ['todos os dias', 'disponibilidade', 'horario', 'obrigacao'] },
    { id: 'alterar-combo-depois-de-aprovado', cat: 'participacao', p: 'A marca pode alterar o combo depois de aprovado?',
      r: ['Alterações devem ser comunicadas e autorizadas pela organização. Mudanças sem aprovação podem comprometer a divulgação e a participação no festival.'],
      k: ['alterar', 'mudar combo', 'aprovacao'] },
    { id: 'uso-de-personagens-e-marcas', cat: 'participacao', p: 'O estabelecimento pode usar personagens, filmes ou marcas conhecidas?',
      r: ['Qualquer referência deve respeitar direitos autorais, marcas registradas e direitos de imagem. A participação no festival não autoriza o uso indevido de propriedades intelectuais de terceiros.'],
      k: ['personagem', 'direitos autorais', 'marca registrada', 'filme'] },
    { id: 'como-os-estabelecimentos-participam-do-sweet-awards', cat: 'participacao', p: 'Como os estabelecimentos participam do Sweet Awards?',
      r: ['Os participantes concorrem de acordo com as categorias e as regras da edição. A inscrição no festival não garante indicação, colocação ou prêmio.'],
      k: ['sweet awards', 'concorrer', 'participante', 'premiacao'] },
    { id: 'materiais-de-divulgacao', cat: 'participacao', p: 'A organização fornece materiais de divulgação?',
      r: ['Os participantes recebem orientações e materiais oficiais definidos para a edição. Cada marca também é responsável por divulgar sua participação e apresentar corretamente seu combo ao público.'],
      k: ['materiais', 'divulgacao', 'kit', 'artes'] },

    // ---------- Parcerias, imprensa e criadores ----------
    { id: 'como-patrocinar-ou-apoiar', cat: 'parcerias', p: 'Como uma empresa pode patrocinar ou apoiar o festival?',
      r: ['A empresa fala com a organização pelo canal comercial, apresentando dados, objetivos e interesse. A equipe avalia formatos de patrocínio, ativações, benefícios e compatibilidade com o projeto.'],
      k: ['patrocinio', 'apoio', 'empresa', 'cota', 'comercial'], link: 'apoiar' },
    { id: 'tipos-de-parceria', cat: 'parcerias', p: 'Quais tipos de parceria são possíveis?',
      r: ['As possibilidades incluem patrocínio, apoio institucional, fornecimento de produtos, benefícios para o público, mídia, conteúdo, experiências, infraestrutura e ações promocionais.'],
      k: ['parceria', 'permuta', 'fornecedor', 'midia'] },
    { id: 'imprensa-solicita-informacoes', cat: 'parcerias', p: 'Como profissionais de imprensa solicitam informações?',
      r: ['Pelo formulário desta página, com o assunto “Imprensa e entrevistas”. Por ele chegam pedidos de releases, dados, imagens, entrevistas e credenciamento.'],
      k: ['imprensa', 'jornalista', 'release', 'credenciamento', 'entrevista'], link: 'imprensa' },
    { id: 'o-festival-possui-press-kit', cat: 'parcerias', p: 'O festival possui press kit?',
      r: ['Quando disponível, o press kit reúne apresentação institucional, releases, imagens, logos, informações da edição e contatos para entrevistas.'],
      k: ['press kit', 'imprensa', 'material', 'logo'] },
    { id: 'criadores-de-conteudo', cat: 'parcerias', p: 'Como criadores de conteúdo podem propor uma parceria?',
      r: ['A proposta deve ser enviada pelo canal indicado, com apresentação, perfil, público, formatos de conteúdo e ideia de participação. O envio não garante contratação ou credenciamento.'],
      k: ['criador', 'influenciador', 'conteudo', 'parceria', 'ugc'], link: 'contato' },
    { id: 'credenciamento-para-influenciadores', cat: 'parcerias', p: 'Existe credenciamento para influenciadores?',
      r: ['O credenciamento depende da estratégia de comunicação de cada edição. Critérios, vagas e contrapartidas são definidos pela organização.'],
      k: ['credenciamento', 'influenciador', 'vagas', 'contrapartida'] },
    { id: 'uso-da-marca-do-festival', cat: 'parcerias', p: 'Posso usar a marca do Sweet & Coffee Week em uma publicação ou produto?',
      r: ['O uso editorial para divulgar a participação deve seguir os materiais e as orientações oficiais. Aplicações comerciais, produtos, eventos ou campanhas próprias exigem autorização prévia.'],
      k: ['marca', 'logo', 'uso', 'autorizacao'] },
    { id: 'solicitar-entrevista', cat: 'parcerias', p: 'Como solicitar entrevista com a organização?',
      r: ['Envie a pauta, o veículo, o formato, o prazo e os dados de contato pelo formulário desta página, com o assunto “Imprensa e entrevistas”. A equipe responde conforme a disponibilidade.'],
      k: ['entrevista', 'pauta', 'imprensa', 'organizacao'], link: 'contato' },

    // ---------- Suporte e problemas ----------
    { id: 'problema-com-meu-pedido', cat: 'suporte', p: 'O que faço se tiver um problema com meu pedido?',
      r: ['Fale primeiro com o estabelecimento responsável. A produção, a cobrança, a entrega, a troca e o atendimento do pedido são feitos diretamente pela marca participante.'],
      k: ['problema', 'pedido', 'reclamacao', 'erro'] },
    { id: 'responsavel-por-cobrancas-e-reembolsos', cat: 'suporte', p: 'Quem é responsável por cobranças, cancelamentos ou reembolsos?',
      r: ['O estabelecimento que realizou a venda é responsável pela transação e deve orientar o consumidor conforme sua política e a legislação aplicável.'],
      k: ['reembolso', 'cancelamento', 'cobranca', 'estorno', 'pagamento'] },
    { id: 'como-relato-experiencia-inadequada', cat: 'suporte', p: 'Como relato uma experiência inadequada?',
      r: ['Registre as informações importantes, como estabelecimento, data, horário e descrição do ocorrido. Depois, procure a marca e, se necessário, envie o relato para o atendimento do festival.'],
      k: ['relato', 'reclamacao', 'experiencia', 'atendimento'], link: 'contato' },
    { id: 'obrigar-troca', cat: 'suporte', p: 'O Sweet & Coffee Week pode obrigar um estabelecimento a realizar uma troca?',
      r: ['A organização pode intermediar a comunicação e verificar o cumprimento das regras do festival, mas a solução comercial é tratada com o estabelecimento responsável.'],
      k: ['troca', 'obrigar', 'organizacao', 'responsabilidade'] },
    { id: 'informacao-incorreta-no-site', cat: 'suporte', p: 'Encontrei uma informação incorreta no site. Como aviso?',
      r: ['Use o canal de atendimento e informe a página, o estabelecimento e o dado que precisa de correção. A equipe faz a verificação.'],
      k: ['erro', 'informacao incorreta', 'site', 'corrigir'], link: 'contato' },
    { id: 'denunciar-votos-suspeitos', cat: 'suporte', p: 'Como denunciar avaliações ou ações suspeitas?',
      r: ['Envie o relato pelo canal oficial, incluindo evidências quando possível. A organização pode analisar registros e aplicar as regras do regulamento.'],
      k: ['denuncia', 'voto', 'fraude', 'suspeita'], link: 'contato' },
    { id: 'como-entro-em-contato', cat: 'suporte', p: 'Como entro em contato com o Sweet & Coffee Week?',
      r: ['Use o formulário desta página ou os canais oficiais do festival. Para agilizar, selecione o assunto correto e inclua todas as informações necessárias.'],
      k: ['contato', 'falar', 'atendimento', 'email', 'instagram'], link: 'formulario' },
  ];

  /* Respostas marcadas com `dyn` dependem da próxima edição. Com o dado
     confirmado em proximaEdicao.js, a resposta cita o dado; com null, fica a
     genérica escrita acima (A4). Tela e schema FAQPage leem o mesmo `P`. */
  var ANO = PROX.ano ? ' de ' + PROX.ano : '';
  var DINAMICA = {
    periodo: EDICAO.periodo && {
      r: ['A próxima edição acontece de ' + EDICAO.periodo + ANO + (EDICAO.tema ? ', com o tema ' + EDICAO.tema : '') +
        '. Participantes, combos e valor são divulgados no site e nos canais oficiais do Sweet & Coffee Week.'],
    },
    /* Sem edição em cartaz não existe "edição atual": a pergunta fala da
       próxima. Com o tema confirmado, cita o tema; sem ele, diz que ainda não
       foi anunciado e lembra a última realizada (dado do acervo). */
    tema: EDICAO.tema ? {
      p: 'Qual é o tema da próxima edição?',
      r: ['O tema da próxima edição é ' + EDICAO.tema + (EDICAO.periodo ? ', de ' + EDICAO.periodo + ANO : '') +
        '. Cada participante cria o próprio combo a partir dele.'],
    } : {
      p: 'Qual é o tema da próxima edição?',
      r: ['O tema da próxima edição ainda não foi anunciado: ele sai no site e nos canais oficiais do Sweet & Coffee Week antes de cada edição. A última edição realizada foi a ' +
        EDICAO.ultima.tema + (EDICAO.ultima.periodo ? ', de ' + EDICAO.ultima.periodo : '') + '.'],
    },
    /* Edição em destaque com o Sweet Awards em apuração (resultadosEdicao.js):
       a resposta diz onde acompanhar. Divulgado o resultado, volta a genérica. */
    resultados: RESULTADOS.awards.estado === 'em-apuracao' && {
      r: ['Os vencedores são anunciados após o encerramento das avaliações, a conferência dos resultados e a validação da organização.',
        'O resultado da edição ' + RESULTADOS.tema + ' está em apuração. Ele sai primeiro no Instagram do festival (@sweetcoffeeweek) e depois entra na página do Sweet Awards.'],
      link: 'awards',
    },
  };
  P.forEach(function (q) {
    var d = q.dyn && DINAMICA[q.dyn];
    if (!d) return;
    if (d.p) q.p = d.p;
    if (d.link) q.link = d.link;
    q.r = d.r;
  });

  /* Rota da Doçura fora da tela, da busca e do schema: as respostas falam de uma
     ação com passaporte, e a Rota hoje é o mapa da edição (plano 01 §9). O texto
     fica guardado; para voltar, revisar e tirar 'rota' daqui. */
  var OCULTOS = ['rota'];
  return {
    edicao: EDICAO, links: LINKS, aviso: AVISO,
    categorias: CATEGORIAS.filter(function (c) { return OCULTOS.indexOf(c[0]) < 0; }),
    perguntas: P.filter(function (q) { return OCULTOS.indexOf(q.cat) < 0; }),
  };
})();

export { FAQ_DADOS }
export default FAQ_DADOS
