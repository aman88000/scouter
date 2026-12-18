import { expect, test } from 'vitest'
import { useFighters } from '../composables/useFighters'
import { fakeFetch, makeFighter } from './helpers'

test('4. search and race filter work together', async () => {
  fakeFetch({
    items: [
      makeFighter(1, 'Goku', 'Saiyan'),
      makeFighter(2, 'Vegeta', 'Saiyan'),
      makeFighter(3, 'Gowasu', 'God'),
    ],
  })
  const { load, search, race, filtered } = useFighters()
  await load()
  const names = () => filtered.value.map((f) => f.name)

  search.value = '  GO '
  expect(names()).toEqual(['Goku', 'Gowasu'])

  race.value = 'Saiyan'
  expect(names()).toEqual(['Goku'])
})
