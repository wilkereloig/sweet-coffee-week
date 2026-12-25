/* A entrada do Painel SCW dentro do site (AccessDialog.jsx). `cena` descreve o desenho da porta para o leitor de tela. */
export const ACESSO = {
  titulo: 'Bem-vindo ao Painel SCW.',
  lead: 'Escolha por onde você entra.',
  portas: [
    {
      id: 'organizacao', nome: 'Sou da organização', texto: 'As marcas, as inscrições e a edição.', login: 'Entrar como organização', campo: 'Usuário',
      cena: 'Eline Eulália confere a lista da edição num tablet; a cada item, uma casa acende e abre o toldo.',
    },
    {
      id: 'marca', nome: 'Sou participante', texto: 'O combo, os pedidos e as vendas do dia.', login: 'Entrar como participante', campo: 'Login da marca',
      cena: 'Uma confeiteira põe a bebida ao lado do bolo e da empada, e o computador do balcão avisa que chegou um pedido.',
      primeiro: { pergunta: 'É o seu primeiro acesso?', texto: 'Use os mesmos dois campos, com a senha que a organização mandou. Depois de entrar, você escolhe uma sua.' },
    },
  ],
  senha: 'Senha',
  entrar: 'Entrar no painel',
  entrarPorta: 'Entrar',
  conferindo: 'Conferindo…',
  voltar: 'Voltar',
  fechar: 'Fechar',
  instalar: 'Instalar o app',
  equipe: 'Falar com a equipe',
}
