/* ============================================================================
   GUIA DA DOÇURA · DEMONSTRAÇÃO (Wilker, 15/12/2026; refeita em 24/12)
   TUDO AQUI É FICTÍCIO: casas, endereços, textos, prazos e fotos (geradas por IA para a
   demonstração, em public/images/guia-demo/). Só aparece com `?demo` no endereço, sempre
   com a faixa "Casas fictícias" na tela. Nunca usar como dado real (A4). Quando a
   primeira casa real entrar, os dados vêm do banco/painel, não deste arquivo.
   Sem horário e sem preço de propósito: mudam toda hora, a casa informa no Google.
   ========================================================================= */
const F = (nome, alt) => ({ src: `/images/guia-demo/${nome}.webp`, mini: `/images/guia-demo/${nome}-600.webp`, alt })

/* pedir = [o que pedir, ícone] · selos = potiguar, nova, festival (conteudo/guiaApp.js) */
const casas = [
  {
    id: 'mare-mansa', nome: 'Maré Mansa Doceria', tipo: 'Doceria', bairro: 'Ponta Negra', cidade: 'Natal', endereco: 'Rua Fictícia das Ondas, 120', lat: -5.8789, lng: -35.1752,
    fotos: [F('casa-mare-mansa', 'Fatia de torta de cocada queimada no balcão de uma doceria com azulejo azul'), F('produto-torta-cocada', 'Torta de cocada queimada inteira, com uma fatia retirada')],
    porque: 'Doceria pequena, de balcão, que faz poucas coisas e faz bem. A torta de cocada queimada tem a massa fina e o coco tostado na hora certa, sem açúcar demais.',
    pedir: [['Torta de cocada queimada', 'fatia-de-torta'], ['Cocada de forno', 'coco'], ['Café coado', 'coador']],
    ocasioes: ['Café da tarde', 'Presente'], restricoes: [], ambiente: ['Balcão', 'Para sentar'], selos: ['potiguar'], encomenda: true,
  },
  {
    id: 'areia-fina', nome: 'Café Areia Fina', tipo: 'Cafeteria', bairro: 'Petrópolis', cidade: 'Natal', endereco: 'Avenida Exemplo, 455', lat: -5.7905, lng: -35.1963,
    fotos: [F('casa-areia-fina', 'Espresso tônica com gelo e fatia de bolo de milho numa bancada clara')],
    porque: 'Abriu este ano e já acerta no café: grão torrado em Natal, extração cuidadosa e um bolo de milho que pede a segunda fatia.',
    pedir: [['Espresso tônica de caju', 'cafe-gelado'], ['Bolo de milho cremoso', 'bolo']],
    ocasioes: ['Café da tarde', 'Café da manhã'], restricoes: ['Sem lactose'], ambiente: ['Para sentar', 'Wi-fi'], selos: ['nova'], encomenda: false,
  },
  {
    id: 'dona-celeste', nome: 'Confeitaria Dona Celeste', tipo: 'Confeitaria', bairro: 'Tirol', cidade: 'Natal', endereco: 'Rua Modelo, 78', lat: -5.7978, lng: -35.2057,
    fotos: [F('casa-dona-celeste', 'Bolo de chocolate com ganache e morangos numa boleira de vidro'), F('produto-bolo-celeste', 'Bolo de chocolate inteiro com ganache e morangos')],
    porque: 'Confeitaria de família, de encomenda. O bolo de chocolate é úmido de verdade e a ganache não esconde o sabor do cacau.',
    pedir: [['Bolo de chocolate com ganache', 'bolo-andares'], ['Torta de morango', 'fatia-de-torta'], ['Brigadeiro de colher', 'brigadeiro']],
    ocasioes: ['Aniversário', 'Encomenda'], restricoes: [], ambiente: ['Balcão'], selos: ['festival'], encomenda: true,
  },
  {
    id: 'bolos-da-vila', nome: 'Bolos da Vila', tipo: 'Bolos', bairro: 'Pipa', cidade: 'Tibau do Sul', endereco: 'Beco Inventado, 9', lat: -6.2287, lng: -35.0466,
    fotos: [F('casa-bolos-da-vila', 'Bolo de macaxeira com coco numa mesa de varanda com toalha de chita'), F('produto-bolo-macaxeira', 'Bolo de macaxeira com coco, com uma fatia cortada')],
    porque: 'Varanda de casa, bolo saindo do forno a tarde inteira. A macaxeira vem de produtor da região e o bolo é sem glúten por natureza.',
    pedir: [['Bolo de macaxeira com coco', 'bolo'], ['Bolo de rolo de goiaba', 'bolo-de-rolo']],
    ocasioes: ['Café da tarde', 'Encomenda'], restricoes: ['Sem glúten'], ambiente: ['Ao ar livre', 'Pet friendly'], selos: ['potiguar'], encomenda: true,
  },
  {
    id: 'atelie-cajui', nome: 'Ateliê Cajuí', tipo: 'Doceria', bairro: 'Lagoa Nova', cidade: 'Natal', endereco: 'Rua da Demonstração, 301', lat: -5.8222, lng: -35.2113,
    fotos: [F('casa-atelie-cajui', 'Caixa de presente aberta com brigadeiros cobertos de castanha de caju')],
    porque: 'Doce fino com ingrediente daqui. A castanha de caju aparece em quase tudo, e a linha vegana não fica devendo à tradicional.',
    pedir: [['Brigadeiro de castanha de caju', 'brigadeiro'], ['Caixa presente com 12', 'caixa-bolo']],
    ocasioes: ['Presente', 'Aniversário', 'Encomenda'], restricoes: ['Vegano'], ambiente: ['Balcão'], selos: ['nova', 'potiguar'], encomenda: true,
  },
  {
    id: 'torra-do-sertao', nome: 'Torra do Sertão', tipo: 'Cafeteria', bairro: 'Candelária', cidade: 'Natal', endereco: 'Avenida de Teste, 1020', lat: -5.841, lng: -35.2135,
    fotos: [F('casa-torra-do-sertao', 'Xícara de café coado e queijadinhas num balcão de madeira com sacos de café')],
    porque: 'Torra o próprio café e serve no coador de pano, como em casa de vó. A queijadinha é a melhor companhia do coado.',
    pedir: [['Café coado no pano', 'coador'], ['Queijadinha', 'docinho-forminha']],
    ocasioes: ['Café da manhã', 'Café da tarde'], restricoes: [], ambiente: ['Para sentar', 'Wi-fi'], selos: ['festival', 'potiguar'], encomenda: false,
  },
  {
    id: 'padoca-ribeira', nome: 'Padoca Ribeira', tipo: 'Padaria', bairro: 'Ribeira', cidade: 'Natal', endereco: 'Rua Imaginária, 44', lat: -5.7783, lng: -35.2009,
    fotos: [F('casa-padoca-ribeira', 'Bandeja de sonhos com açúcar no balcão de uma padaria antiga')],
    porque: 'Padaria antiga do centro histórico. O sonho sai quente de manhã cedo e o recheio vai até a ponta.',
    pedir: [['Sonho de doce de leite', 'donut'], ['Pão doce trançado', 'pao-frances']],
    ocasioes: ['Café da manhã'], restricoes: [], ambiente: ['Balcão'], selos: ['festival'], encomenda: true,
  },
  {
    id: 'gelato-ventania', nome: 'Gelato Ventania', tipo: 'Sorveteria', bairro: 'Capim Macio', cidade: 'Natal', endereco: 'Rua Simulada, 610', lat: -5.8593, lng: -35.199,
    fotos: [F('casa-gelato-ventania', 'Casquinha com sorvete de mangaba e de cajá diante de uma vitrine de sorvetes')],
    porque: 'Sorvete feito com fruta do Nordeste no ponto certo. Os de fruta são todos sem leite, e a mangaba é a razão da visita.',
    pedir: [['Sorvete de mangaba', 'sorvete'], ['Sorvete de cajá', 'taca-sorvete']],
    ocasioes: ['Café da tarde', 'Presente'], restricoes: ['Sem lactose', 'Vegano'], ambiente: ['Para sentar', 'Pet friendly'], selos: ['nova', 'potiguar'], encomenda: false,
  },
  {
    id: 'flor-de-sal', nome: 'Brigaderia Flor de Sal', tipo: 'Doceria', bairro: 'Tirol', cidade: 'Natal', endereco: 'Rua Fictícia do Brigadeiro, 210', lat: -5.7952, lng: -35.201,
    fotos: [F('casa-brigaderia', 'Brigadeiros gourmet em forminhas sobre uma bancada de mármore claro')],
    porque: 'Brigadeiro de verdade, enrolado na hora, com chocolate bom e o ponto certo. O de flor de sal equilibra o doce e vicia.',
    pedir: [['Brigadeiro de flor de sal', 'brigadeiro'], ['Brigadeiro de café', 'brigadeiro'], ['Caixa com 9', 'caixa-bolo']],
    ocasioes: ['Aniversário', 'Presente', 'Encomenda', 'Casamento'], restricoes: [], ambiente: ['Balcão'], selos: ['festival'], encomenda: true,
  },
  {
    id: 'tapioca-do-alto', nome: 'Tapiocaria do Alto', tipo: 'Tapiocaria', bairro: 'Alecrim', cidade: 'Natal', endereco: 'Travessa Exemplo, 33', lat: -5.803, lng: -35.218,
    fotos: [F('casa-tapiocaria', 'Tapioca recheada de queijo coalho e coco com uma xícara de café coado')],
    porque: 'Goma fresca, chapa quente e recheio generoso. A de coco com queijo coalho é o café da manhã potiguar inteiro num prato.',
    pedir: [['Tapioca de coco com queijo coalho', 'tapioca'], ['Café coado', 'coador'], ['Tapioca de doce de leite', 'tapioca']],
    ocasioes: ['Café da manhã', 'Lanche'], restricoes: ['Sem glúten'], ambiente: ['Para sentar'], selos: ['potiguar'], encomenda: false,
  },
  {
    id: 'rolo-da-cidade-alta', nome: 'Bolo de Rolo da Cidade Alta', tipo: 'Bolos', bairro: 'Cidade Alta', cidade: 'Natal', endereco: 'Rua da Demonstração Antiga, 15', lat: -5.786, lng: -35.208,
    fotos: [F('casa-bolo-de-rolo', 'Bolo de rolo de goiabada fatiado sobre uma tábua de madeira')],
    porque: 'Camadas finas como papel, enroladas uma a uma. Leva para viagem embalado e chega inteiro.',
    pedir: [['Bolo de rolo de goiaba', 'bolo-de-rolo'], ['Bolo de rolo de doce de leite', 'bolo-de-rolo']],
    ocasioes: ['Presente', 'Café da tarde', 'Encomenda'], restricoes: [], ambiente: ['Balcão'], selos: ['potiguar'], encomenda: true,
  },
  {
    id: 'cacau-do-morcego', nome: 'Chocolateria Ponta do Morcego', tipo: 'Chocolateria', bairro: 'Areia Preta', cidade: 'Natal', endereco: 'Avenida Simulada da Praia, 88', lat: -5.792, lng: -35.188,
    fotos: [F('casa-chocolateria', 'Bombons e barras de chocolate artesanal sobre papel manteiga')],
    porque: 'Chocolate feito do cacau à barra, com recheios de fruta daqui. O bombom de caju é o presente certo para quem vem de fora.',
    pedir: [['Bombom de caju', 'docinho-forminha'], ['Barra 70% com castanha', 'barra-chocolate']],
    ocasioes: ['Presente', 'Casamento'], restricoes: ['Vegano'], ambiente: ['Balcão'], selos: ['nova', 'potiguar'], encomenda: true,
  },
  {
    id: 'fornada-redinha', nome: 'Fornada da Redinha', tipo: 'Padaria', bairro: 'Redinha', cidade: 'Natal', endereco: 'Rua Inventada do Rio, 7', lat: -5.757, lng: -35.214,
    fotos: [F('casa-croissant', 'Croissants e pães de chocolate numa cesta de vime no balcão')],
    porque: 'Fermentação longa e manteiga de verdade do outro lado da ponte. Chegue cedo, porque o croissant acaba.',
    pedir: [['Croissant de manteiga', 'pao-frances'], ['Pão de chocolate', 'pao-frances']],
    ocasioes: ['Café da manhã', 'Lanche'], restricoes: [], ambiente: ['Balcão', 'Ao ar livre'], selos: ['nova'], encomenda: true,
  },
  {
    id: 'cuscuz-e-coado', nome: 'Cuscuz & Coado', tipo: 'Cafeteria', bairro: 'Lagoa Seca', cidade: 'Natal', endereco: 'Rua Modelo do Café, 140', lat: -5.8085, lng: -35.2105,
    fotos: [F('casa-cuscuz', 'Cuscuz com manteiga, ovos e queijo coalho grelhado com café')],
    porque: 'O café da manhã de casa, servido com capricho. Cuscuz no ponto, queijo coalho na chapa e café passado na hora.',
    pedir: [['Cuscuz completo', 'colher'], ['Café coado', 'coador'], ['Bolo de milho', 'bolo']],
    ocasioes: ['Café da manhã'], restricoes: ['Sem glúten'], ambiente: ['Para sentar', 'Pet friendly'], selos: ['potiguar', 'festival'], encomenda: false,
  },
  {
    id: 'cafe-raizes', nome: 'Café Raízes', tipo: 'Cafeteria', bairro: 'Nova Descoberta', cidade: 'Natal', endereco: 'Rua Verde Fictícia, 52', lat: -5.8245, lng: -35.202,
    fotos: [F('casa-vegano', 'Bolo vegano de banana com aveia fatiado num café com plantas')],
    porque: 'Cardápio todo vegetal sem parecer dieta. O bolo de banana é úmido, pouco doce e sai com café de grão local.',
    pedir: [['Bolo de banana com aveia', 'bolo'], ['Café com leite de castanha', 'cafe']],
    ocasioes: ['Café da tarde', 'Café da manhã'], restricoes: ['Vegano', 'Sem lactose', 'Sem glúten'], ambiente: ['Para sentar', 'Wi-fi', 'Pet friendly'], selos: ['nova'], encomenda: true,
  },
  {
    id: 'casa-pinha', nome: 'Casa Pinha Confeitaria', tipo: 'Confeitaria', bairro: 'Capim Macio', cidade: 'Natal', endereco: 'Rua Simulada do Natal, 25', lat: -5.856, lng: -35.206,
    fotos: [F('casa-panetone', 'Panetone artesanal aberto numa mesa com pinhas e luzes de Natal')],
    porque: 'Panetone de fermentação natural, macio e perfumado. Tem o ano inteiro, e em dezembro a fila é grande.',
    pedir: [['Panetone de frutas', 'panetone'], ['Chocotone', 'panetone'], ['Torta natalina', 'fatia-de-torta']],
    ocasioes: ['Presente', 'Encomenda'], restricoes: [], ambiente: ['Balcão', 'Para sentar'], selos: ['festival'], encomenda: true,
  },
  {
    id: 'atelie-lua', nome: 'Ateliê Lua Doces Finos', tipo: 'Confeitaria', bairro: 'Lagoa Nova', cidade: 'Natal', endereco: 'Rua Exemplo das Flores, 400', lat: -5.829, lng: -35.216,
    fotos: [F('casa-bem-casado', 'Bem-casados embalados em papel crepom branco numa bandeja de prata')],
    porque: 'Doce fino de festa feito como antigamente: massa leve, recheio na medida e embalagem caprichada. Só por encomenda.',
    pedir: [['Bem-casado de doce de leite', 'docinho-forminha'], ['Camafeu de nozes', 'docinho-forminha']],
    ocasioes: ['Casamento', 'Presente', 'Encomenda'], restricoes: [], ambiente: ['Só encomenda'], selos: [], encomenda: true,
  },
]

const roteiros = [
  { id: 'zona-sul', nome: 'Um sábado de doce na Zona Sul', resumo: 'Do café coado ao sorvete, terminando perto do mar.', casas: ['torra-do-sertao', 'gelato-ventania', 'mare-mansa'] },
  { id: 'manha-potiguar', nome: 'Manhã potiguar', resumo: 'Tapioca no Alecrim, cuscuz em Lagoa Seca e bolo de rolo para levar.', casas: ['tapioca-do-alto', 'cuscuz-e-coado', 'rolo-da-cidade-alta'] },
  { id: 'presentes', nome: 'Três presentes doces', resumo: 'Bombom de caju, brigadeiro e bem-casado: a lista de presentes numa tarde.', casas: ['cacau-do-morcego', 'flor-de-sal', 'atelie-lua'] },
  { id: 'centro', nome: 'Café da manhã no Centro', resumo: 'Sonho quente na Ribeira, café em Petrópolis e a encomenda do bolo no Tirol.', casas: ['padoca-ribeira', 'areia-fina', 'dona-celeste'] },
]

/* Temporada: entra e sai pela data. Item com prazo vencido some sozinho (nucleo.js). cena = número do cenário desenhado (guia-app/lugares.js); sem ele, a foto. */
const temporadas = [
  {
    id: 'natal', nome: 'Natal no Guia', naCasa: 'No Natal', desenho: 'arvore-natal', cor: 'natal', de: '2026-12-01', ate: '2026-12-24', foto: F('casa-panetone', 'Panetone aberto numa mesa com pinhas e luzes de Natal'),
    resumo: 'A sobremesa da ceia e o presente doce, com o último dia para pedir em cada casa.',
    grupos: [
      { id: 'ceia', nome: 'Para a ceia', desenho: 'panetone' },
      { id: 'presente', nome: 'Para dar de presente', desenho: 'presente' },
    ],
    itens: [
      { casa: 'casa-pinha', grupo: 'ceia', nome: 'Panetone de frutas', ate: '2026-12-24' },
      { casa: 'fornada-redinha', grupo: 'ceia', nome: 'Rabanada assada', ate: '2026-12-24' },
      { casa: 'rolo-da-cidade-alta', grupo: 'ceia', nome: 'Bolo de rolo inteiro', ate: '2026-12-24' },
      { casa: 'dona-celeste', grupo: 'ceia', nome: 'Torta de nozes', ate: '2026-12-19' },
      { casa: 'mare-mansa', grupo: 'presente', nome: 'Cocada em pote de vidro', ate: '2026-12-24' },
      { casa: 'casa-pinha', grupo: 'presente', nome: 'Chocotone na caixa', ate: '2026-12-24' },
      { casa: 'cacau-do-morcego', grupo: 'presente', nome: 'Caixa de bombons de caju', ate: '2026-12-22' },
      { casa: 'flor-de-sal', grupo: 'presente', nome: 'Caixa com 16 brigadeiros', ate: '2026-12-21' },
    ],
  },
  {
    id: 'ferias', nome: 'Férias no Guia', naCasa: 'Nas férias', desenho: 'sorvete', cor: 'ciano', cena: 1, de: '2026-12-25', ate: '2027-02-28', foto: F('casa-gelato-ventania', 'Casquinha com sorvete de mangaba e de cajá diante de uma vitrine'),
    resumo: 'O que provar no calor e o doce que aguenta a viagem de volta.',
    grupos: [
      { id: 'calor', nome: 'Para o calor', desenho: 'picole' },
      { id: 'mala', nome: 'Para levar na mala', desenho: 'caixa-bolo' },
    ],
    itens: [
      { casa: 'gelato-ventania', grupo: 'calor', nome: 'Sorvete de mangaba' },
      { casa: 'areia-fina', grupo: 'calor', nome: 'Espresso tônica de caju' },
      { casa: 'bolos-da-vila', grupo: 'calor', nome: 'Bolo de macaxeira na varanda' },
      { casa: 'rolo-da-cidade-alta', grupo: 'mala', nome: 'Bolo de rolo embalado' },
      { casa: 'cacau-do-morcego', grupo: 'mala', nome: 'Barra 70% com castanha' },
      { casa: 'mare-mansa', grupo: 'mala', nome: 'Cocada em pote de vidro' },
    ],
  },
  {
    id: 'pascoa', nome: 'Páscoa no Guia', naCasa: 'Na Páscoa', desenho: 'barra-chocolate', cor: 'laranja', de: '2027-03-01', ate: '2027-03-28', foto: F('casa-chocolateria', 'Bombons e barras de chocolate artesanal sobre papel manteiga'),
    resumo: 'Ovo, bombom e torta, com o último dia para pedir em cada casa.',
    grupos: [
      { id: 'ovo', nome: 'Ovos e bombons', desenho: 'docinho-forminha' },
      { id: 'almoco', nome: 'Para o almoço de domingo', desenho: 'fatia-de-torta' },
    ],
    itens: [
      { casa: 'cacau-do-morcego', grupo: 'ovo', nome: 'Ovo 70% com castanha', ate: '2027-03-24' },
      { casa: 'flor-de-sal', grupo: 'ovo', nome: 'Ovo de brigadeiro de colher', ate: '2027-03-25' },
      { casa: 'dona-celeste', grupo: 'almoco', nome: 'Torta de chocolate com morango', ate: '2027-03-26' },
      { casa: 'mare-mansa', grupo: 'almoco', nome: 'Torta de cocada inteira', ate: '2027-03-27' },
    ],
  },
]

export const GUIA_DEMO = {
  casas,
  novas: ['mare-mansa', 'dona-celeste', 'areia-fina', 'gelato-ventania', 'atelie-cajui', 'cacau-do-morcego'],
  roteiros,
  temporadas,
  /* Já esteve no Guia e saiu: o endereço dela mostra a tela "não está mais". */
  sairam: ['salgaderia-esquina'],
  /* Visitas de exemplo: casa e há quantos dias. */
  carimbos: [{ casa: 'areia-fina', dias: 12 }, { casa: 'torra-do-sertao', dias: 3 }],
}
