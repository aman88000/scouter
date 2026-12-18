import { expect, test } from 'vitest'
import { fetchFighter, fetchFighters } from '../api'
import { fakeFetch } from './helpers'

test('5. an unknown or invalid id gives null', async () => {
  const fake = fakeFetch({ message: 'not found' }, 400)
  expect(await fetchFighter('99999')).toBeNull()
  expect(await fetchFighter('abc')).toBeNull()
  expect(fake).toHaveBeenCalledTimes(1) // "abc" was never sent
})

test('6. a server error is reported, not hidden', async () => {
  fakeFetch({}, 500)
  await expect(fetchFighters()).rejects.toThrow('500')
})
