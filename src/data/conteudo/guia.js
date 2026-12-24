/* GUIA DA DOÇURA (`/guia-da-docura`): texto público da página. Só o que o leitor
   precisa saber (conceito no _cerebro/CEREBRO.md, Wilker 10/12/2026). Regra
   comercial (preço, contrato, cotas) nunca entra aqui: o repositório é público.
   Selo do Guia, ícones dos selos temáticos e cor da página: pendência da marca. */

export const ABERTURA = {
  preparo: {
    titulo: 'O Guia da Doçura está sendo preparado.',
    lead: 'As casas de doce, café e bolo do Rio Grande do Norte que valem a visita, provadas e aprovadas pelo Sweet & Coffee Week.',
  },
  aberto: {
    titulo: 'Onde a cidade continua saindo para provar.',
    lead: 'As casas de doce, café e bolo do Rio Grande do Norte que a equipe do Sweet & Coffee Week provou e aprovou.',
  },
  instagram: 'Acompanhar no Instagram',
  casa: 'Tenho uma casa',
  busca: 'Buscar casa, doce ou bairro',
}

/* A página enquanto nenhuma casa entrou (EmBreve.jsx). */
export const BREVE = {
  titulo: 'O Guia da Doçura está chegando.',
  espera: 'As primeiras aparecem aqui em breve.',
  pausar: 'Pausar a bússola',
  tocar: 'Girar a bússola',
  /* Em ordem no relógio, a partir do alto. */
  tipos: [
    { id: 'doceria', nome: 'Doceria', alt: 'Sobremesa com calda de frutas vermelhas' },
    { id: 'cafeteria', nome: 'Cafeteria', alt: 'Xícara de café ao lado de salgados e trufas' },
    { id: 'confeitaria', nome: 'Confeitaria', alt: 'Cupcake com cobertura azul' },
    { id: 'bolos', nome: 'Bolos', alt: 'Fatia de bolo com cobertura e calda de caramelo' },
    { id: 'padaria', nome: 'Padaria', alt: 'Croissant servido com café' },
    { id: 'sorveteria', nome: 'Sorveteria', alt: 'Bola de sorvete com massa folhada e morango' },
  ],
  fazer: {
    titulo: 'O que você vai fazer com ele.',
    lista: [
      { desenho: 'binoculos', cor: 'amarelo', titulo: 'Achar onde ir', texto: 'Pelo tipo de casa, pela ocasião, pelo bairro ou no mapa.' },
      { desenho: 'pin-coracao', cor: 'ciano', titulo: 'Guardar para depois', texto: 'Toque no coração e a casa entra na sua lista.' },
      { desenho: 'carimbo', cor: 'laranja', titulo: 'Juntar carimbos', texto: 'Visite, carimbe na loja e ganhe presente dos parceiros do Guia.' },
    ],
  },
}

export const LISTA = {
  titulo: 'As casas do Guia',
  ordemPerto: 'Mais perto de mim',
  ordemBairro: 'Por bairro',
  filtrar: 'Filtrar',
  limpar: 'Limpar filtros',
  todas: 'Todas as casas',
  nenhuma: 'Nenhuma casa com esses filtros. Tire um deles para ver mais.',
  pedir: 'Peça',
  filtros: {
    tipo: { rotulo: 'Tipo de casa', opcoes: ['Doceria', 'Cafeteria', 'Confeitaria', 'Bolos', 'Padaria', 'Sorveteria'] },
    ocasiao: { rotulo: 'Ocasião', opcoes: ['Aniversário', 'Café da tarde', 'Café da manhã', 'Presente', 'Encomenda'] },
    restricao: { rotulo: 'Restrição', opcoes: ['Sem glúten', 'Sem lactose', 'Vegano'], nota: 'Só quando a própria casa confirma.' },
  },
}

export const FICHA = {
  porque: 'Por que está no Guia',
  pedir: 'O que pedir',
  quando: 'Quando abre',
  onde: 'Onde fica',
  chegar: 'Como chegar',
  salvar: 'Quero ir',
  salva: 'Na minha lista',
  carimbo: 'Na loja, leia o QR do selo do Guia e ganhe o carimbo.',
  assinante: 'Casa assinante do Guia, aprovada na prova.',
  fechar: 'Fechar',
  produto: 'Produto no Guia',
}

export const MAPA = { titulo: 'No mapa', nota: 'Toque numa casa para abrir a ficha.' }

export const PRODUTOS = {
  titulo: 'Produtos no Guia',
  texto: 'Às vezes, o que merece a visita é um doce só. O produto aprovado ganha ficha própria e o selo na foto.',
}

export const ROTEIROS = { titulo: 'Roteiros', escolher: 'Escolha um roteiro' }

export const NOTICIAS = { titulo: 'Do Guia' }

export const COMO = {
  titulo: 'Como uma casa entra no Guia',
  lista: [
    { desenho: 'loja', titulo: 'A casa pede, ou é indicada', texto: 'Qualquer casa do Rio Grande do Norte cujo forte é doce, café ou bolo pode pedir para ser avaliada. Não precisa ter participado do festival.' },
    { desenho: 'curadoria', titulo: 'A equipe prova na loja', texto: 'A visita é presencial, a conta é paga pelo festival e a palavra final é da Eline Eulália, fundadora do Sweet & Coffee Week.' },
    { desenho: 'avaliacao', titulo: 'Nem toda casa passa', texto: 'Só a casa aprovada pode entrar. Quem não passa pode pedir uma nova avaliação mais adiante.' },
    { desenho: 'guia-docura', titulo: 'Aprovada, ganha o selo', texto: 'A casa aprovada assina o Guia por um ano e recebe o selo na porta. As casas do Guia são assinantes, e a assinatura só existe depois da prova.' },
    { desenho: 'trajeto', titulo: 'Todo ano, de novo', texto: 'Antes de renovar, a casa é provada outra vez. Se não renova ou não passa, sai do Guia e tira o selo da loja.' },
  ],
}

export const SELOS = {
  titulo: 'O que cada selo diz',
  guia: { nome: 'Selo do Guia', texto: 'A casa foi provada, aprovada e está no Guia neste ano. Sem estrelas, sem níveis: ou está, ou não está.' },
  tematicos: [
    { id: 'potiguar', desenho: 'coco', nome: 'Doce potiguar', texto: 'Receita ou ingrediente do Rio Grande do Norte.' },
    { id: 'nova', desenho: 'novo', nome: 'Casa nova', texto: 'Entrou no Guia no primeiro ano de funcionamento.' },
    { id: 'festival', desenho: 'laco', nome: 'Casa do festival', texto: 'Já participou de edições do Sweet & Coffee Week.' },
  ],
  nota: 'Os selos descrevem a casa. Não são prêmio nem ranking.',
}

export const CARIMBOS = {
  titulo: 'Visite, carimbe, ganhe',
  lista: [
    { titulo: 'Vá até a casa', texto: 'Use o Guia sem conta. A conta só serve para carimbar e guardar a sua lista.' },
    { titulo: 'Leia o QR do selo', texto: 'O carimbo vale na loja: o QR fica no selo da porta. Uma vez por casa a cada 12 horas.' },
    { titulo: 'Junte casas diferentes', texto: 'Cada casa nova conta. Voltar à mesma vale extra. Ao chegar a um marco, você ganha um presente dos parceiros do Guia.' },
  ],
  cartela: 'Sua cartela',
  exemplo: 'Exemplo',
  nota: 'Grátis para quem visita. Sem ranking entre pessoas.',
}

export const PERGUNTAS = {
  titulo: 'Perguntas',
  lista: [
    { id: 'gratis', pergunta: 'Usar o Guia custa alguma coisa?', resposta: ['Não. Ler, buscar, ver o mapa, seguir roteiros e carimbar é grátis para quem visita.'] },
    { id: 'paga', pergunta: 'A casa paga para estar no Guia?', resposta: ['Sim, a casa aprovada é assinante. Mas a assinatura só existe depois da prova: casa que não passa não entra, mesmo querendo pagar.', 'A visita da avaliação é paga pelo festival.'] },
    { id: 'festival', pergunta: 'Precisa ter participado do festival?', resposta: ['Não. Casa nova também pode entrar. Quem já participou de edições ganha o selo Casa do festival.'] },
    { id: 'rota', pergunta: 'O Guia é a Rota da Doçura?', resposta: ['Não. A Rota da Doçura é o mapa de cada edição do festival. O Guia vale o ano inteiro.'] },
    { id: 'ranking', pergunta: 'Tem ranking ou lista das melhores?', resposta: ['Não. A lista começa pelo que está mais perto de você ou pelo bairro. Nunca por nota nem por quem paga mais.'] },
  ],
}

export const CHAMADA = {
  titulo: 'Tem uma casa de doce, café ou bolo no Rio Grande do Norte?',
  acao: 'Pedir a avaliação',
}

export const DEMO = {
  curta: 'Demonstração com casas fictícias',
  faixa: 'Demonstração: casas, fotos e dados fictícios, só para mostrar como o Guia vai funcionar.',
  voltar: 'Ver a página sem a demonstração',
  sair: 'Sair',
}

/* ---------- O Guia como app (Wilker, 15/12/2026): ao entrar, a casca do site sai e
   entra a do Guia, com abas próprias. ---------- */
export const APP = {
  nome: 'Guia da Doçura',
  voltarSite: 'Voltar ao site',
  abas: [
    { id: 'inicio', rotulo: 'Início', desenho: 'vitrine' },
    { id: 'explorar', rotulo: 'Explorar', desenho: 'binoculos' },
    { id: 'mapa', rotulo: 'Mapa', desenho: 'mapa-rota' },
    { id: 'quero-ir', rotulo: 'Quero ir', desenho: 'pin-coracao' },
    { id: 'carimbos', rotulo: 'Carimbos', desenho: 'carimbo' },
  ],
  saudacao: { manha: 'Bom dia.', tarde: 'Boa tarde.', noite: 'Boa noite.' },
  pergunta: 'O que vai ser hoje?',
  busca: 'Buscar casa, doce ou bairro',
  categorias: {
    titulo: 'Tipos de casa',
    lista: [
      { id: 'Doceria', desenho: 'docinho-forminha' },
      { id: 'Cafeteria', desenho: 'coador' },
      { id: 'Confeitaria', desenho: 'bolo-andares' },
      { id: 'Bolos', desenho: 'bolo-de-rolo' },
      { id: 'Padaria', desenho: 'pao-frances' },
      { id: 'Sorveteria', desenho: 'taca-sorvete' },
      { id: 'Chocolateria', desenho: 'barra-chocolate' },
      { id: 'Salgados', desenho: 'bandeja-salgados' },
      { id: 'Tapiocaria', desenho: 'tapioqueira' },
    ],
  },
  ocasioes: {
    titulo: 'Para quê?',
    lista: [
      { id: 'Aniversário', desenho: 'balao', cor: '#F10767' },
      { id: 'Presente', desenho: 'presente', cor: '#4D257E' },
      { id: 'Café da manhã', desenho: 'nascer-do-sol', cor: '#FDBB1A' },
      { id: 'Café da tarde', desenho: 'bule', cor: '#FF4810' },
      { id: 'Encomenda', desenho: 'caixa-bolo', cor: '#01AFCC' },
      { id: 'Natal', desenho: 'arvore-natal', cor: '#BE121C' },
      { id: 'Casamento', desenho: 'aliancas', cor: '#6A2C15' },
      { id: 'Lanche', desenho: 'copo-viagem', cor: '#3D1308' },
    ],
  },
  abertoPerto: 'Aberto agora',
  novas: 'Novas no Guia',
  verTudo: 'Ver tudo',
  sobre: { titulo: 'Como o Guia funciona', texto: 'Quem prova, como uma casa entra, o que cada selo diz.', acao: 'Saber mais' },
  status: { aberto: 'Aberto', fechado: 'Fechado', fechaAs: 'fecha às', abreAs: 'abre às', abreDia: 'abre', hoje: 'hoje', amanha: 'amanhã' },
  dias: ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'],
  explorar: {
    titulo: 'Explorar',
    filtros: 'Filtros',
    rapidos: [
      { id: 'aberto', rotulo: 'Aberto agora', desenho: 'relogio' },
      { id: 'perto', rotulo: 'Perto de mim', desenho: 'pin' },
      { id: 'encomenda', rotulo: 'Faz encomenda', desenho: 'caixa-bolo' },
      { id: 'Sem glúten', rotulo: 'Sem glúten', desenho: 'sem-gluten' },
      { id: 'Vegano', rotulo: 'Vegano', desenho: 'folha' },
      { id: 'Sem lactose', rotulo: 'Sem lactose', desenho: 'sem-lactose' },
    ],
    ambiente: { rotulo: 'Ambiente', opcoes: ['Para sentar', 'Balcão', 'Ao ar livre', 'Pet friendly', 'Wi-fi', 'Só encomenda'] },
    ver: (n) => (n === 1 ? 'Ver 1 casa' : `Ver ${n} casas`),
    resultado: (n) => (n === 1 ? '1 casa' : `${n} casas`),
    semGeo: 'Não deu para saber onde você está. Mostrando por bairro.',
  },
  casa: {
    voltar: 'Voltar',
    compartilhar: 'Compartilhar',
    copiado: 'Link copiado',
    para: 'Bom para',
    restricoes: 'A casa confirma',
    ambiente: 'Ambiente',
    encomenda: 'Aceita encomenda',
    perto: 'Perto daqui',
  },
  mapa: { titulo: 'Mapa', perto: 'Mostrar onde estou', semPosicao: 'Não deu para achar sua localização. Confira a permissão do navegador.', semMapa: 'O mapa não carregou agora. As casas continuam na aba Explorar.', nenhuma: 'Nenhuma casa aberta agora nesta cidade.' },
  queroIr: {
    titulo: 'Quero ir',
    vazio: 'Toque no coração de uma casa para guardar aqui. A lista fica neste aparelho.',
    explorar: 'Explorar casas',
    sugestao: 'Para começar',
    noMapa: 'Ver no mapa',
    abertas: 'Abertas agora',
    fechadas: 'Fechadas agora',
    tirada: (nome) => `${nome} saiu da lista.`,
    desfazer: 'Desfazer',
  },
  vazioReal: 'As primeiras casas entram no Guia em breve. Cada uma só entra depois da prova.',
}

/** Natal no Guia (temporada): aparece só quando alguma casa tem `natal` no dado. */
export const NATAL = {
  chamada: 'Natal no Guia',
  chamadaTexto: 'Sobremesa da ceia, presentes doces e os prazos de encomenda.',
  titulo: 'Natal no Guia',
  lead: 'Onde encomendar a sobremesa da ceia e o que dar de presente, nas casas que a equipe provou.',
  prazosTitulo: 'Encomende a tempo',
  prazosTexto: 'Último dia para pedir em cada casa.',
  grupos: [
    { id: 'ceia', nome: 'Para a ceia', desenho: 'panetone' },
    { id: 'presente', nome: 'Presentes doces', desenho: 'presente' },
  ],
  roteiro: 'presentes',
  ate: (d) => `Pedidos até ${d}`,
  naCasa: 'No Natal',
}
