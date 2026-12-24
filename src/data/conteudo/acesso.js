/* A entrada do Painel SCW dentro do site (AccessDialog.jsx). */
export const ACESSO = {
  titulo: 'Bem-vindo ao Painel SCW.',
  lead: 'Escolha por onde você entra.',
  portas: [
    { id: 'organizacao', nome: 'Sou da organização', texto: 'Equipe do festival: as marcas, as inscrições e a edição.', icone: 'operacao', tinta: '#3D1308', det: '#F10767', login: 'Entrar como organização', campo: 'Usuário' },
    {
      id: 'marca', nome: 'Sou participante', texto: 'A sua casa: o combo, os pedidos e a venda de cada dia.', icone: 'loja', tinta: '#3D1308', det: '#FDBB1A', login: 'Entrar como participante', campo: 'Login da marca',
      primeiro: { pergunta: 'É o seu primeiro acesso?', texto: 'Use os mesmos dois campos, com a senha que a organização mandou. Depois de entrar, você escolhe uma sua.' },
    },
  ],
  senha: 'Senha',
  entrar: 'Entrar no painel',
  conferindo: 'Conferindo…',
  voltar: 'Voltar',
  fechar: 'Fechar',
  instalar: 'Instalar o app',
  equipe: 'Falar com a equipe',
}
