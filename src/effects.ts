// The hover effect for each race: a glow colour and a movement.
export interface Effect {
  color: string
  move: 'power-up' | 'float' | 'jump' | 'wobble' | 'glitch' | 'pulse'
}

const EFFECTS: Record<string, Effect> = {
  Saiyan: { color: '#ffd93d', move: 'power-up' },
  Human: { color: '#5ab8ff', move: 'jump' },
  Namekian: { color: '#7dff5a', move: 'pulse' },
  Android: { color: '#3df5ff', move: 'glitch' },
  Majin: { color: '#ff7ac8', move: 'wobble' },
  'Frieza Race': { color: '#b57aff', move: 'pulse' },
  God: { color: '#ff6b6b', move: 'float' },
  Angel: { color: '#ffffff', move: 'float' },
}

// Races not listed above get this one.
const DEFAULT_EFFECT: Effect = { color: '#5dfc9a', move: 'float' }

export function effectFor(race: string): Effect {
  return EFFECTS[race] ?? DEFAULT_EFFECT
}
