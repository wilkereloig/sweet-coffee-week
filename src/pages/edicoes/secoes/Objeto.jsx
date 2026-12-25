/* O objeto que resume o tema de cada edição: a taça dos Namorados, o castelo dos Contos de Fadas… (Wilker, 25/12/2026,
   no lugar dos traços coloridos da linha dos anos). Uma tira só, na ordem das edições: docs/manual-marca/motion/edicoes/objetos.js,
   imagem por scripts/animacoes/quadros-edicoes.mjs. Tamanho por `--o`, no CSS. Sempre enfeite: o nome vai ao lado, em texto. */
import React from 'react'
import { objetosDasEdicoes } from '../../../data/imageLibrary'
import { EDICOES } from '../acervo'

const LUGAR = Object.fromEntries(EDICOES.map((e, i) => [e.code, `${(i / (EDICOES.length - 1)) * 100}% 0`]))
export const Objeto = ({ code }) => <i className="ed-objeto" aria-hidden="true" style={{ backgroundImage: `url(${objetosDasEdicoes})`, backgroundPosition: LUGAR[code], backgroundSize: `${EDICOES.length * 100}% 100%` }} />

export default Objeto
