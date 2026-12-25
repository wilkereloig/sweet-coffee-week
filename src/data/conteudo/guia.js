/* GUIA DA DOÇURA (`/guia-da-docura`): texto público da página. Só o que o leitor
   precisa saber (conceito no _cerebro/CEREBRO.md, Wilker 10/12/2026). Regra
   comercial (preço, contrato, cotas) nunca entra aqui: o repositório é público.
   Selo do Guia, ícones dos selos temáticos e cor da página: pendência da marca. */

/* A página enquanto nenhuma casa entrou (EmBreve.jsx; textos aprovados em 24/12/2026).
   Só promete o que existe: o aviso por e-mail entra quando houver onde guardar o
   endereço; até lá, Instagram. */
export const BREVE = {
  titulo: ['Antes de', 'indicar,', 'a gente prova.'],
  lead: ['O Guia da Doçura vai indicar onde comer doce e tomar café no Rio Grande do Norte.', 'As primeiras casas aparecem aqui depois da prova.'],
  instagram: 'Acompanhar no Instagram',
  casa: 'Tenho uma casa',
  cena: 'Num balcão de doceria, Eline Eulália prova uma fatia de bolo e escreve num caderno. Do outro lado, o confeiteiro tenta espiar.',
  pausar: 'Pausar a cena',
  tocar: 'Tocar a cena',
  pedir: { botao: 'Pedir a prova', apoio: 'A conta é nossa. Pedir não garante a entrada.', rota: '/contato?assunto=casa&guia' },
  como: {
    titulo: 'Como uma casa entra no Guia.',
    lista: [
      { desenho: 'loja', titulo: 'A casa pede a prova', texto: 'Vale para qualquer casa do Rio Grande do Norte cujo forte é doce, café ou bolo. A organização também convida.' },
      { desenho: 'avaliacao', titulo: 'A gente vai até lá', texto: 'A equipe prova na casa e paga a conta. A palavra final é da Eline Eulália, fundadora do Sweet & Coffee Week.' },
      { desenho: 'documento', titulo: 'Nem toda casa passa', texto: 'Quem não passa fica de fora, mesmo querendo pagar. Pode pedir outra prova mais adiante.' },
      { desenho: 'guia-docura', titulo: 'Aprovada, assina por ano', texto: 'Só depois da prova a casa pode assinar o Guia. Quem passa e não assina também fica de fora.' },
      { desenho: 'calendario', titulo: 'Todo ano, outra prova', texto: 'Antes de renovar, a casa é provada de novo. Se não passar, sai do Guia e tira o selo.' },
    ],
  },
  perguntas: [
    { id: 'encontrar', pergunta: 'O que eu vou encontrar no Guia?', resposta: ['Casas de doce, café e bolo que passaram na prova, com o motivo de cada uma estar lá e o que pedir quando chegar. De graça e sem criar conta.'] },
    { id: 'quando', pergunta: 'Quando o Guia abre?', resposta: ['Quando as primeiras casas passarem na prova e assinarem. Ainda não há data. A gente avisa no Instagram do festival.'] },
    { id: 'paga', pergunta: 'A casa paga para estar no Guia?', resposta: ['Paga. A casa aprovada assina por ano. Mas a prova vem antes de qualquer pagamento, quem não passa não pode assinar, e a assinatura não muda a ordem da lista.'] },
    { id: 'nota', pergunta: 'Tem nota ou ranking?', resposta: ['Não. A casa está no Guia ou não está.'] },
    { id: 'edicao', pergunta: 'Vale vaga na edição ou ponto no Sweet Awards?', resposta: ['Não. O Guia, as edições e o Sweet Awards são separados. Um não dá vantagem no outro.'] },
  ],
}

/* O título das perguntas da página pública. Os textos do app moram em guiaApp.js. */
export const PERGUNTAS = { titulo: 'Perguntas' }
