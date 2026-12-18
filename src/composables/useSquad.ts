// The squad: its data, its rules, and saving it in the browser.
import { ref, watch } from 'vue'
import type { Fighter, SquadMember } from '../types'

export const MAX_SIZE = 6
export const MAX_NICKNAME = 20
export const MAX_POWER = 1_000_000
const STORAGE_KEY = 'scouter-squad'

// Saved data can be edited by hand or be out of date, so check every field.
function isMember(value: unknown): value is SquadMember {
  const m = value as SquadMember | null
  return (
    Number.isInteger(m?.id) &&
    Number.isInteger(m?.power) &&
    typeof m?.name === 'string' &&
    typeof m.nickname === 'string' &&
    typeof m.image === 'string'
  )
}

// Saved data can be missing or broken, so fall back to an empty squad.
function readSaved(): SquadMember[] {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(data) ? data.filter(isMember).slice(0, MAX_SIZE) : []
  } catch {
    return []
  }
}

// Created outside useSquad(), so every page shares the same squad.
const members = ref<SquadMember[]>(readSaved())

function save(list: SquadMember[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  } catch (error) {
    console.error(error) // storage full or blocked: the squad still works until reload
  }
}

watch(members, save, { deep: true })

// Another tab changed the squad, so read it again.
window.addEventListener('storage', (event) => {
  if (event.key === STORAGE_KEY || event.key === null) members.value = readSaved()
})

export interface FormErrors {
  nickname?: string
  power?: string
}

// Returns a message for each field that is wrong. {} means everything is fine.
function validate(nickname: string, power: string): FormErrors {
  const errors: FormErrors = {}
  const name = nickname.trim()

  if (name.length < 2 || name.length > MAX_NICKNAME) {
    errors.nickname = `Use 2 to ${MAX_NICKNAME} characters.`
  } else if (members.value.some((m) => m.nickname.toLowerCase() === name.toLowerCase())) {
    errors.nickname = 'Another member already has this nickname.'
  }

  const number = Number(power.trim())
  if (!/^\d+$/.test(power.trim()) || number < 1 || number > MAX_POWER) {
    errors.power = `Enter a whole number from 1 to ${MAX_POWER.toLocaleString('en-US')}.`
  }

  return errors
}

function add(fighter: Fighter, nickname: string, power: string) {
  const errors = validate(nickname, power)
  const isFull = members.value.length >= MAX_SIZE
  const isMember = members.value.some((m) => m.id === fighter.id)

  if (Object.keys(errors).length === 0 && !isFull && !isMember) {
    members.value.push({
      id: fighter.id,
      name: fighter.name,
      image: fighter.image,
      nickname: nickname.trim(),
      power: Number(power.trim()),
    })
  }
}

function remove(id: number) {
  members.value = members.value.filter((m) => m.id !== id)
}

export function useSquad() {
  return { members, validate, add, remove }
}
