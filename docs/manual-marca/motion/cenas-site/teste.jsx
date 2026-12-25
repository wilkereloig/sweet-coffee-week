/* Bancada do componente: teste.html?c=balcao&passo=2 (uma cena na tela inteira) ou teste.html (todas, na rolagem). */
import React from 'react'
import { createRoot } from 'react-dom/client'
import '/src/styles/scw-2026.css'
import { CenaDesenhada } from '/src/components/blocos/CenaDesenhada'
const q = new URLSearchParams(location.search), params = Object.fromEntries([...q].filter(([k]) => !['c', 'a'].includes(k)))
window.avisos = []; window.prontas = []
const uma = (nome, p = params, altura = q.get('a') || '100vh') => <section key={nome + JSON.stringify(p)} style={{ position: 'relative', height: altura }}><CenaDesenhada nome={nome} params={p} titulo={`Cena ${nome}`} onAviso={(d) => window.avisos.push(d)} onPronta={() => window.prontas.push(nome)} /></section>
const App = () => q.get('c') ? uma(q.get('c')) : <>{[1, 2, 3, 4].map((passo) => uma('balcao', { passo }, '52vh'))}{uma('bilhete', { cor: 'FDBB1A' })}{uma('bandeja', {})}{uma('bolo', { n: 7 })}</>
createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
