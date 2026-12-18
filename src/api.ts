// The only file that talks to the Dragon Ball API.
import type { Fighter, FighterDetail } from './types'

const BASE_URL = 'https://dragonball-api.com/api/characters'
const TIMEOUT_MS = 10_000

// Gives up after 10 seconds, so the page never waits forever.
function request(url: string) {
  return fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
}

export async function fetchFighters(): Promise<Fighter[]> {
  const response = await request(`${BASE_URL}?limit=100`)

  // fetch does not throw on errors like 404 or 500, so we check ourselves.
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`)
  }

  const data: { items: Fighter[] } = await response.json()
  return data.items
}

// Returns null when no fighter has this id.
export async function fetchFighter(id: string): Promise<FighterDetail | null> {
  // Ids are numbers. Anything else (or nothing) cannot match a fighter.
  if (!/^\d+$/.test(id)) return null

  const response = await request(`${BASE_URL}/${encodeURIComponent(id)}`)

  // This API answers 400 for an unknown id.
  if (response.status === 400 || response.status === 404) return null
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`)
  }

  return response.json()
}
