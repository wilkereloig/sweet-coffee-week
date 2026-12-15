/* Marca sem logo no acervo (Wilker, 15/12/2026): um card com a inicial do nome
   no lugar da logo, nunca um espaço vazio nem logo inventada (A4). */
export function inicialDe(nome = '') {
  const l = String(nome).normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]/i)
  return l ? l[0].toUpperCase() : '?'
}
