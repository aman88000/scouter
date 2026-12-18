// Fake data and a fake API, so tests never use the internet.
import { vi } from 'vitest'
import type { Fighter } from '../types'

export function makeFighter(id: number, name = `Fighter ${id}`, race = 'Saiyan'): Fighter {
  return {
    id,
    name,
    race,
    image: '',
    ki: '1',
    maxKi: '2',
    gender: 'Male',
    affiliation: 'Z Fighter',
    description: '',
  }
}

export function fakeFetch(body: unknown, status = 200) {
  const fake = vi.fn(async () => new Response(JSON.stringify(body), { status }))
  vi.stubGlobal('fetch', fake)
  return fake
}
