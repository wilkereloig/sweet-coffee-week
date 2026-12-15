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

export const ESPERA = {
  titulo: 'As primeiras casas entram em breve.',
  texto: 'Cada casa só entra depois da prova. Quando as primeiras forem aprovadas, elas aparecem aqui e no Instagram.',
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
  faixa: 'Demonstração: casas, fotos e dados fictícios, só para mostrar como o Guia vai funcionar.',
  voltar: 'Ver a página sem a demonstração',
}
