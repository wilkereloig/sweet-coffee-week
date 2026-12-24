import test from 'node:test'
import assert from 'node:assert/strict'
import { proximaParada } from '../src/hooks/useTelas.js'

const T = [{ topo: 0, altura: 800 }, { topo: 800, altura: 800 }, { topo: 1600, altura: 2000 }, { topo: 3600, altura: 800 }]
test('uma volta da roda vai ao topo da seção vizinha', () => {
  assert.equal(proximaParada(T, 0, 800, 1), 800)
  assert.equal(proximaParada(T, 800, 800, -1), 0)
  assert.equal(proximaParada(T, 300, 800, 1), 800)
  assert.equal(proximaParada(T, 1000, 800, -1), 800)
})
test('seção mais alta que a janela anda por dentro antes de passar', () => {
  assert.equal(proximaParada(T, 1600, 800, 1), 2240)
  assert.equal(proximaParada(T, 2240, 800, 1), 2800)
  assert.equal(proximaParada(T, 2800, 800, 1), 3600)
  assert.equal(proximaParada(T, 3600, 800, -1), 2800)
})
test('nas pontas não há para onde ir', () => {
  assert.equal(proximaParada(T, 3600, 800, 1), null)
  assert.equal(proximaParada(T, 0, 800, -1), null)
})
