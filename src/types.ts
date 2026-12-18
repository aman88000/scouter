// The shape of one fighter, as the API sends it.
export interface Fighter {
  id: number
  name: string
  race: string
  image: string
  ki: string
  maxKi: string
  gender: string
  affiliation: string
  description: string
}

export interface Transformation {
  id: number
  name: string
  image: string
  ki: string
}

// The detail request returns everything above, plus these two.
export interface FighterDetail extends Fighter {
  originPlanet: { name: string } | null
  transformations: Transformation[]
}

export interface SquadMember {
  id: number // the fighter's id
  name: string
  image: string
  nickname: string
  power: number
}
