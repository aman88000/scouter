import { beforeEach, expect, test, vi } from 'vitest'
import { makeFighter } from './helpers'

let squad: ReturnType<typeof import('../composables/useSquad').useSquad>

// The squad is shared, so give every test a new, empty one.
beforeEach(async () => {
  localStorage.clear()
  vi.resetModules()
  const { useSquad } = await import('../composables/useSquad')
  squad = useSquad()
})

test('1. rejects a bad nickname and a bad power level', () => {
  for (const power of ['', '0', '-1', '2.5', 'abc', '1000001']) {
    expect(squad.validate('K', power)).toHaveProperty('power')
    expect(squad.validate('K', power)).toHaveProperty('nickname')
  }
  expect(squad.validate('Kaka', '9001')).toEqual({})
})

test('2. rejects a nickname that is already used', () => {
  squad.add(makeFighter(1), 'Kaka', '10')
  squad.add(makeFighter(2), ' KAKA ', '10')
  expect(squad.members.value).toHaveLength(1)
})

test('3. allows at most 6 members, each fighter once', () => {
  squad.add(makeFighter(1), 'First', '10')
  squad.add(makeFighter(1), 'Again', '10')
  expect(squad.members.value).toHaveLength(1)

  for (let id = 2; id <= 7; id++) squad.add(makeFighter(id), `Member ${id}`, '10')
  expect(squad.members.value).toHaveLength(6)
})

test('9. ignores damaged saved data', async () => {
  const good = { id: 1, name: 'Goku', image: '', nickname: 'Kaka', power: 10 }
  localStorage.setItem('scouter-squad', JSON.stringify([null, { id: 2 }, 'x', good]))
  vi.resetModules()
  const { useSquad } = await import('../composables/useSquad')
  expect(useSquad().members.value).toEqual([good])
})

test('10. picks up changes made in another tab', () => {
  const other = { id: 2, name: 'Vegeta', image: '', nickname: 'Prince', power: 10 }
  localStorage.setItem('scouter-squad', JSON.stringify([other]))
  window.dispatchEvent(new StorageEvent('storage', { key: 'scouter-squad' }))
  expect(squad.members.value).toEqual([other])
})
