/* ============================================================================
   GUIA DA DOÇURA · DEMONSTRAÇÃO (Wilker, 15/12/2026)
   TUDO AQUI É FICTÍCIO: casas, endereços, horários, avaliações, notícias e fotos
   (fotos geradas por IA para a demonstração, em public/images/guia-demo/).
   Só aparece com `?demo` no endereço, com a faixa "Demonstração" na tela.
   Nunca usar como dado real (A4). Quando a primeira casa real entrar, os dados
   reais vêm do banco/painel, não deste arquivo.
   ========================================================================= */

/* Fotos: 11 geradas pela API da OpenAI e 10 pelo Gemini (15/12/2026), todas fictícias. */
const F = (nome) => ({ src: `/images/guia-demo/${nome}.webp`, mini: `/images/guia-demo/${nome}-600.webp` })

export const CASAS_DEMO = [
  {
    id: 'mare-mansa', nome: 'Maré Mansa Doceria', tipo: 'Doceria', bairro: 'Ponta Negra', cidade: 'Natal',
    lat: -5.8789, lng: -35.1752, foto: F('casa-mare-mansa'), alt: 'Fatia de torta de cocada queimada no balcão de uma doceria com azulejo azul',
    pedir: ['Torta de cocada queimada', 'Cocada de forno', 'Café coado'],
    ocasioes: ['Café da tarde', 'Presente'], restricoes: [], selos: ['potiguar'],
    porque: 'Doceria pequena, de balcão, que faz poucas coisas e faz bem. A torta de cocada queimada tem a massa fina e o coco tostado na hora certa, sem açúcar demais.',
    horas: { dias: [2, 3, 4, 5, 6, 0], abre: 13, fecha: 20 }, encomenda: true, ambiente: ['Balcão', 'Para sentar'],
    horario: 'Terça a domingo, 13h às 20h', endereco: 'Rua Fictícia das Ondas, 120',
  },
  {
    id: 'areia-fina', nome: 'Café Areia Fina', tipo: 'Cafeteria', bairro: 'Petrópolis', cidade: 'Natal',
    lat: -5.7905, lng: -35.1963, foto: F('casa-areia-fina'), alt: 'Espresso tônica com gelo e fatia de bolo de milho numa bancada clara',
    pedir: ['Espresso tônica de caju', 'Bolo de milho cremoso'],
    ocasioes: ['Café da tarde', 'Café da manhã'], restricoes: ['Sem lactose'], selos: ['nova'],
    porque: 'Abriu este ano e já acerta no café: grão torrado em Natal, extração cuidadosa e um bolo de milho que pede a segunda fatia.',
    horas: { dias: [1, 2, 3, 4, 5, 6], abre: 8, fecha: 19 }, encomenda: false, ambiente: ['Para sentar', 'Wi-fi'],
    horario: 'Segunda a sábado, 8h às 19h', endereco: 'Avenida Exemplo, 455',
  },
  {
    id: 'dona-celeste', nome: 'Confeitaria Dona Celeste', tipo: 'Confeitaria', bairro: 'Tirol', cidade: 'Natal',
    lat: -5.7978, lng: -35.2057, foto: F('casa-dona-celeste'), alt: 'Bolo de chocolate com ganache e morangos numa boleira de vidro',
    pedir: ['Bolo de chocolate com ganache', 'Torta de morango', 'Brigadeiro de colher'],
    ocasioes: ['Aniversário', 'Encomenda'], restricoes: [], selos: ['festival'],
    porque: 'Confeitaria de família, de encomenda. O bolo de chocolate é úmido de verdade e a ganache não esconde o sabor do cacau.',
    horas: { dias: [1, 2, 3, 4, 5, 6], abre: 9, fecha: 18 }, encomenda: true, ambiente: ['Balcão'],
    horario: 'Segunda a sábado, 9h às 18h', endereco: 'Rua Modelo, 78',
  },
  {
    id: 'bolos-da-vila', nome: 'Bolos da Vila', tipo: 'Bolos', bairro: 'Pipa', cidade: 'Tibau do Sul',
    lat: -6.2287, lng: -35.0466, foto: F('casa-bolos-da-vila'), alt: 'Bolo de macaxeira com coco numa mesa de varanda com toalha de chita',
    pedir: ['Bolo de macaxeira com coco', 'Bolo de rolo de goiaba'],
    ocasioes: ['Café da tarde', 'Encomenda'], restricoes: ['Sem glúten'], selos: ['potiguar'],
    porque: 'Varanda de casa, bolo saindo do forno a tarde inteira. A macaxeira vem de produtor da região e o bolo é sem glúten por natureza.',
    horas: { dias: [0, 1, 2, 3, 4, 5, 6], abre: 14, fecha: 21 }, encomenda: true, ambiente: ['Ao ar livre', 'Pet friendly'],
    horario: 'Todos os dias, 14h às 21h', endereco: 'Beco Inventado, 9',
  },
  {
    id: 'atelie-cajui', nome: 'Ateliê Cajuí', tipo: 'Doceria', bairro: 'Lagoa Nova', cidade: 'Natal',
    lat: -5.8222, lng: -35.2113, foto: F('casa-atelie-cajui'), alt: 'Caixa de presente aberta com brigadeiros cobertos de castanha de caju',
    pedir: ['Brigadeiro de castanha de caju', 'Caixa presente com 12'],
    ocasioes: ['Presente', 'Aniversário', 'Encomenda'], restricoes: ['Vegano'], selos: ['nova', 'potiguar'],
    porque: 'Doce fino com ingrediente daqui. A castanha de caju aparece em quase tudo, e a linha vegana não fica devendo à tradicional.',
    horas: { dias: [2, 3, 4, 5, 6], abre: 10, fecha: 19 }, encomenda: true, ambiente: ['Balcão'],
    horario: 'Terça a sábado, 10h às 19h', endereco: 'Rua da Demonstração, 301',
  },
  {
    id: 'torra-do-sertao', nome: 'Torra do Sertão', tipo: 'Cafeteria', bairro: 'Candelária', cidade: 'Natal',
    lat: -5.8410, lng: -35.2135, foto: F('casa-torra-do-sertao'), alt: 'Xícara de café coado e queijadinhas num balcão de madeira com sacos de café',
    pedir: ['Café coado no pano', 'Queijadinha'],
    ocasioes: ['Café da manhã', 'Café da tarde'], restricoes: [], selos: ['festival', 'potiguar'],
    porque: 'Torra o próprio café e serve no coador de pano, como em casa de vó. A queijadinha é a melhor companhia do coado.',
    horas: { dias: [1, 2, 3, 4, 5, 6], abre: 7, fecha: 18 }, encomenda: false, ambiente: ['Para sentar', 'Wi-fi'],
    horario: 'Segunda a sábado, 7h às 18h', endereco: 'Avenida de Teste, 1020',
  },
  {
    id: 'padoca-ribeira', nome: 'Padoca Ribeira', tipo: 'Padaria', bairro: 'Ribeira', cidade: 'Natal',
    lat: -5.7783, lng: -35.2009, foto: F('casa-padoca-ribeira'), alt: 'Bandeja de sonhos com açúcar no balcão de uma padaria antiga',
    pedir: ['Sonho de doce de leite', 'Pão doce trançado'],
    ocasioes: ['Café da manhã'], restricoes: [], selos: ['festival'],
    porque: 'Padaria antiga do centro histórico. O sonho sai quente às 7h e o recheio vai até a ponta.',
    horas: { dias: [0, 1, 2, 3, 4, 5, 6], abre: 6, fecha: 12 }, encomenda: true, ambiente: ['Balcão'],
    horario: 'Todos os dias, 6h às 12h', endereco: 'Rua Imaginária, 44',
  },
  {
    id: 'gelato-ventania', nome: 'Gelato Ventania', tipo: 'Sorveteria', bairro: 'Capim Macio', cidade: 'Natal',
    lat: -5.8593, lng: -35.1990, foto: F('casa-gelato-ventania'), alt: 'Casquinha com sorvete de mangaba e de cajá diante de uma vitrine de sorvetes',
    pedir: ['Sorvete de mangaba', 'Sorvete de cajá'],
    ocasioes: ['Café da tarde', 'Presente'], restricoes: ['Sem lactose', 'Vegano'], selos: ['nova', 'potiguar'],
    porque: 'Sorvete feito com fruta do Nordeste no ponto certo. Os de fruta são todos sem leite, e a mangaba é a razão da visita.',
    horas: { dias: [0, 1, 2, 3, 4, 5, 6], abre: 12, fecha: 22 }, encomenda: false, ambiente: ['Para sentar', 'Pet friendly'],
    horario: 'Todos os dias, 12h às 22h', endereco: 'Rua Simulada, 610',
  },
  {
    id: 'flor-de-sal', nome: 'Brigaderia Flor de Sal', tipo: 'Doceria', bairro: 'Tirol', cidade: 'Natal',
    lat: -5.7952, lng: -35.2010, foto: F('casa-brigaderia'), alt: 'Brigadeiros gourmet em forminhas sobre uma bancada de mármore claro',
    pedir: ['Brigadeiro de flor de sal', 'Brigadeiro de café', 'Caixa com 9'],
    ocasioes: ['Aniversário', 'Presente', 'Encomenda', 'Casamento'], restricoes: [], selos: ['festival'],
    porque: 'Brigadeiro de verdade, enrolado na hora, com chocolate bom e o ponto certo. O de flor de sal equilibra o doce e vicia.',
    horas: { dias: [1, 2, 3, 4, 5, 6], abre: 10, fecha: 19 }, encomenda: true, ambiente: ['Balcão'],
    horario: 'Segunda a sábado, 10h às 19h', endereco: 'Rua Fictícia do Brigadeiro, 210',
  },
  {
    id: 'tapioca-do-alto', nome: 'Tapiocaria do Alto', tipo: 'Tapiocaria', bairro: 'Alecrim', cidade: 'Natal',
    lat: -5.8030, lng: -35.2180, foto: F('casa-tapiocaria'), alt: 'Tapioca recheada de queijo coalho e coco com uma xícara de café coado',
    pedir: ['Tapioca de coco com queijo coalho', 'Café coado', 'Tapioca de doce de leite'],
    ocasioes: ['Café da manhã', 'Lanche'], restricoes: ['Sem glúten'], selos: ['potiguar'],
    porque: 'Goma fresca, chapa quente e recheio generoso. A de coco com queijo coalho é o café da manhã potiguar inteiro num prato.',
    horas: { dias: [0, 1, 2, 3, 4, 5, 6], abre: 6, fecha: 11 }, encomenda: false, ambiente: ['Para sentar'],
    horario: 'Todos os dias, 6h às 11h', endereco: 'Travessa Exemplo, 33',
  },
  {
    id: 'rolo-da-cidade-alta', nome: 'Bolo de Rolo da Cidade Alta', tipo: 'Bolos', bairro: 'Cidade Alta', cidade: 'Natal',
    lat: -5.7860, lng: -35.2080, foto: F('casa-bolo-de-rolo'), alt: 'Bolo de rolo de goiabada fatiado sobre uma tábua de madeira',
    pedir: ['Bolo de rolo de goiaba', 'Bolo de rolo de doce de leite'],
    ocasioes: ['Presente', 'Café da tarde', 'Encomenda'], restricoes: [], selos: ['potiguar'],
    porque: 'Camadas finas como papel, enroladas uma a uma. Leva para viagem embalado e chega inteiro.',
    horas: { dias: [1, 2, 3, 4, 5, 6], abre: 8, fecha: 17 }, encomenda: true, ambiente: ['Balcão'],
    horario: 'Segunda a sábado, 8h às 17h', endereco: 'Rua da Demonstração Antiga, 15',
  },
  {
    id: 'cacau-do-morcego', nome: 'Chocolateria Ponta do Morcego', tipo: 'Chocolateria', bairro: 'Areia Preta', cidade: 'Natal',
    lat: -5.7920, lng: -35.1880, foto: F('casa-chocolateria'), alt: 'Bombons e barras de chocolate artesanal sobre papel manteiga',
    pedir: ['Bombom de caju', 'Barra 70% com castanha'],
    ocasioes: ['Presente', 'Casamento', 'Natal'], restricoes: ['Vegano'], selos: ['nova', 'potiguar'],
    porque: 'Chocolate feito do cacau à barra, com recheios de fruta daqui. O bombom de caju é o presente certo para quem vem de fora.',
    horas: { dias: [2, 3, 4, 5, 6, 0], abre: 11, fecha: 20 }, encomenda: true, ambiente: ['Balcão'],
    horario: 'Terça a domingo, 11h às 20h', endereco: 'Avenida Simulada da Praia, 88',
  },
  {
    id: 'fornada-redinha', nome: 'Fornada da Redinha', tipo: 'Padaria', bairro: 'Redinha', cidade: 'Natal',
    lat: -5.7570, lng: -35.2140, foto: F('casa-croissant'), alt: 'Croissants e pães de chocolate numa cesta de vime no balcão',
    pedir: ['Croissant de manteiga', 'Pão de chocolate'],
    ocasioes: ['Café da manhã', 'Lanche'], restricoes: [], selos: ['nova'],
    porque: 'Fermentação longa e manteiga de verdade do outro lado da ponte. Chegue cedo: o croissant acaba antes das 10h.',
    horas: { dias: [2, 3, 4, 5, 6, 0], abre: 6, fecha: 13 }, encomenda: true, ambiente: ['Balcão', 'Ao ar livre'],
    horario: 'Terça a domingo, 6h às 13h', endereco: 'Rua Inventada do Rio, 7',
  },
  {
    id: 'cuscuz-e-coado', nome: 'Cuscuz & Coado', tipo: 'Cafeteria', bairro: 'Lagoa Seca', cidade: 'Natal',
    lat: -5.8085, lng: -35.2105, foto: F('casa-cuscuz'), alt: 'Cuscuz com manteiga, ovos e queijo coalho grelhado com café',
    pedir: ['Cuscuz completo', 'Café coado', 'Bolo de milho'],
    ocasioes: ['Café da manhã'], restricoes: ['Sem glúten'], selos: ['potiguar', 'festival'],
    porque: 'O café da manhã de casa, servido com capricho. Cuscuz no ponto, queijo coalho na chapa e café passado na hora.',
    horas: { dias: [0, 1, 2, 3, 4, 5, 6], abre: 6, fecha: 12 }, encomenda: false, ambiente: ['Para sentar', 'Pet friendly'],
    horario: 'Todos os dias, 6h às 12h', endereco: 'Rua Modelo do Café, 140',
  },
  {
    id: 'salgaderia-esquina', nome: 'Salgaderia da Esquina', tipo: 'Salgados', bairro: 'Neópolis', cidade: 'Natal',
    lat: -5.8700, lng: -35.2120, foto: F('casa-salgados'), alt: 'Coxinhas, empadas e pastéis numa vitrine com um suco de caju',
    pedir: ['Coxinha de frango com catupiry', 'Empada de camarão', 'Suco de caju'],
    ocasioes: ['Lanche', 'Aniversário', 'Encomenda'], restricoes: [], selos: ['festival'],
    porque: 'Salgado frito na hora, massa fina e recheio que aparece. Faz cento para festa com a mesma qualidade do balcão.',
    horas: { dias: [1, 2, 3, 4, 5, 6], abre: 9, fecha: 21 }, encomenda: true, ambiente: ['Balcão', 'Para sentar'],
    horario: 'Segunda a sábado, 9h às 21h', endereco: 'Avenida de Teste Sul, 900',
  },
  {
    id: 'cafe-raizes', nome: 'Café Raízes', tipo: 'Cafeteria', bairro: 'Nova Descoberta', cidade: 'Natal',
    lat: -5.8245, lng: -35.2020, foto: F('casa-vegano'), alt: 'Bolo vegano de banana com aveia fatiado num café com plantas',
    pedir: ['Bolo de banana com aveia', 'Café com leite de castanha'],
    ocasioes: ['Café da tarde', 'Café da manhã'], restricoes: ['Vegano', 'Sem lactose', 'Sem glúten'], selos: ['nova'],
    porque: 'Cardápio todo vegetal sem parecer dieta. O bolo de banana é úmido, pouco doce e sai com café de grão local.',
    horas: { dias: [1, 2, 3, 4, 5, 6], abre: 8, fecha: 18 }, encomenda: true, ambiente: ['Para sentar', 'Wi-fi', 'Pet friendly'],
    horario: 'Segunda a sábado, 8h às 18h', endereco: 'Rua Verde Fictícia, 52',
  },
  {
    id: 'casa-pinha', nome: 'Casa Pinha Confeitaria', tipo: 'Confeitaria', bairro: 'Capim Macio', cidade: 'Natal',
    lat: -5.8560, lng: -35.2060, foto: F('casa-panetone'), alt: 'Panetone artesanal aberto numa mesa com pinhas e luzes de Natal',
    pedir: ['Panetone de frutas', 'Chocotone', 'Torta natalina'],
    ocasioes: ['Natal', 'Presente', 'Encomenda'], restricoes: [], selos: ['festival'],
    porque: 'Panetone de fermentação natural, macio e perfumado. Em dezembro, encomende com antecedência.',
    horas: { dias: [1, 2, 3, 4, 5, 6], abre: 9, fecha: 19 }, encomenda: true, ambiente: ['Balcão', 'Para sentar'],
    horario: 'Segunda a sábado, 9h às 19h', endereco: 'Rua Simulada do Natal, 25',
  },
  {
    id: 'atelie-lua', nome: 'Ateliê Lua Doces Finos', tipo: 'Confeitaria', bairro: 'Lagoa Nova', cidade: 'Natal',
    lat: -5.8290, lng: -35.2160, foto: F('casa-bem-casado'), alt: 'Bem-casados embalados em papel crepom branco numa bandeja de prata',
    pedir: ['Bem-casado de doce de leite', 'Camafeu de nozes'],
    ocasioes: ['Casamento', 'Presente', 'Encomenda'], restricoes: [], selos: [],
    porque: 'Doce fino de festa feito como antigamente: massa leve, recheio na medida e embalagem caprichada. Só por encomenda.',
    horas: { dias: [1, 2, 3, 4, 5], abre: 9, fecha: 17 }, encomenda: true, ambiente: ['Só encomenda'],
    horario: 'Segunda a sexta, 9h às 17h (só encomenda)', endereco: 'Rua Exemplo das Flores, 400',
  },
]

// Natal (fictício): o que cada casa faz para a época, prazo de encomenda e para quê
// serve (ceia ou presente). Alimenta a tela /guia-da-docura/natal.
const NATAL_DEMO = {
  'casa-pinha': { itens: ['Panetone de frutas', 'Chocotone', 'Torta natalina'], ate: '20/12', grupos: ['ceia', 'presente'], dia24: 'Aberta no dia 24 até as 15h' },
  'dona-celeste': { itens: ['Torta de nozes', 'Pavê de chocolate'], ate: '19/12', grupos: ['ceia'] },
  'rolo-da-cidade-alta': { itens: ['Bolo de rolo inteiro de goiaba', 'Bolo de rolo de doce de leite'], ate: '22/12', grupos: ['ceia', 'presente'], dia24: 'Aberta no dia 24 até as 13h' },
  'fornada-redinha': { itens: ['Rabanada assada', 'Pão de Natal com frutas'], ate: '23/12', grupos: ['ceia'], dia24: 'Aberta no dia 24 até as 12h' },
  'cacau-do-morcego': { itens: ['Caixa de bombons de caju', 'Árvore de chocolate 70%'], ate: '22/12', grupos: ['presente'] },
  'flor-de-sal': { itens: ['Caixa de Natal com 16 brigadeiros'], ate: '21/12', grupos: ['presente'] },
  'atelie-lua': { itens: ['Camafeu de nozes', 'Bem-casado de Natal'], ate: '18/12', grupos: ['presente'] },
  'mare-mansa': { itens: ['Cocada em pote de vidro'], ate: '22/12', grupos: ['presente'] },
}
CASAS_DEMO.forEach((c) => {
  const n = NATAL_DEMO[c.id]
  if (!n) return
  c.natal = n
  if (!c.ocasioes.includes('Natal')) c.ocasioes = [...c.ocasioes, 'Natal']
})

export const PRODUTOS_DEMO = [
  { id: 'bolo-celeste', nome: 'Bolo de chocolate com ganache', casa: 'dona-celeste', foto: F('produto-bolo-celeste'), alt: 'Bolo de chocolate inteiro com ganache e morangos', texto: 'O bolo de aniversário que a cidade encomenda: úmido, com cacau de verdade.' },
  { id: 'torta-cocada', nome: 'Torta de cocada queimada', casa: 'mare-mansa', foto: F('produto-torta-cocada'), alt: 'Torta de cocada queimada inteira com uma fatia retirada', texto: 'Massa fina, coco tostado na hora e o doce na medida.' },
  { id: 'bombom-caju', nome: 'Bombom de caju', casa: 'cacau-do-morcego', foto: F('casa-chocolateria'), alt: 'Bombons artesanais com recheio de caju', texto: 'Chocolate do cacau à barra com caju daqui: o presente para quem vem de fora.' },
  { id: 'bolo-macaxeira', nome: 'Bolo de macaxeira com coco', casa: 'bolos-da-vila', foto: F('produto-bolo-macaxeira'), alt: 'Bolo de macaxeira com coco com uma fatia cortada', texto: 'Receita potiguar, sem glúten por natureza, saindo do forno a tarde inteira.' },
]

export const ROTEIROS_DEMO = [
  { id: 'zona-sul', nome: 'Um sábado de doce na Zona Sul', resumo: 'Do café da tarde ao sorvete do fim do dia, sem sair da Zona Sul.', casas: ['torra-do-sertao', 'gelato-ventania', 'mare-mansa'] },
  { id: 'manha-potiguar', nome: 'Manhã potiguar', resumo: 'Tapioca no Alecrim, cuscuz em Lagoa Seca e bolo de rolo para levar.', casas: ['tapioca-do-alto', 'cuscuz-e-coado', 'rolo-da-cidade-alta'] },
  { id: 'presentes', nome: 'Presentes de Natal', resumo: 'Chocolate, panetone e brigadeiro: três casas para resolver a lista de presentes.', casas: ['cacau-do-morcego', 'casa-pinha', 'flor-de-sal'] },
  { id: 'centro', nome: 'Café da manhã no Centro', resumo: 'Sonho quente na Ribeira, café em Petrópolis e a encomenda do bolo no Tirol.', casas: ['padoca-ribeira', 'areia-fina', 'dona-celeste'] },
]

export const NOTICIAS_DEMO = [
  { data: '12 dez', titulo: 'Três casas novas entram no Guia', texto: 'Café Areia Fina, Ateliê Cajuí e Gelato Ventania passaram na prova este mês.' },
  { data: '05 dez', titulo: 'Onde encomendar o bolo do Natal', texto: 'As confeitarias do Guia que aceitam encomenda até o dia 20.' },
  { data: '28 nov', titulo: 'O doce potiguar além da cocada', texto: 'Macaxeira, castanha, mangaba e cajá: o que as casas do Guia fazem com o que é daqui.' },
]

/* Cartela de exemplo: 3 de 5 casas visitadas (marcos ainda não decididos). */
export const CARTELA_DEMO = { visitadas: ['mare-mansa', 'areia-fina', 'torra-do-sertao'], marco: 5 }
