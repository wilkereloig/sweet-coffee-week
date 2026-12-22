import React from 'react'
import IconeSCW from './IconeSCW'
import { ALIASES } from './scw-icons/gerado/especificacao'

/* Controles e apoios do institucional (seta, fechar, busca, avisos) no conjunto
   novo. Mesmo contrato do registro anterior: `nome`, `tamanho`, `titulo`,
   `className`; a cor vem do texto. O painel e a edição seguem no registro v3. */
const NOVO = {
  xicara: 'cafe', local: 'pin', horario: 'relogio', informacao: 'info', duvida: 'duvidas', email: 'envelope',
  mensagem: 'depoimento', conta: 'usuario', inicio: 'casa', avancar: 'seta-direita', baixar: 'download', chave: 'usuario',
  voltar: 'seta-esquerda', concluido: 'sucesso', atencao: 'alerta', camera: 'foto', imagem: 'foto', ciclo: 'historico',
  enviar: 'seta-direita', editar: 'lapis', equipe: 'pessoas',
}
export default function IconeSite({ nome, tamanho = 20, ...resto }) {
  const canon = ALIASES[nome] || nome
  return <IconeSCW nome={NOVO[canon] || canon} tamanho={tamanho} {...resto} />
}
