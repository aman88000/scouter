// All the data and logic for the fighter list. No HTML in here.
import { computed, ref } from 'vue'
import { fetchFighters } from '../api'
import type { Fighter } from '../types'

export function useFighters() {
  // ref = a value that the screen watches. When it changes, the screen updates.
  const fighters = ref<Fighter[]>([])
  const isLoading = ref(false)
  const hasError = ref(false)
  const search = ref('')
  const race = ref('') // '' means "all races"

  async function load() {
    isLoading.value = true
    hasError.value = false
    try {
      fighters.value = await fetchFighters()
    } catch (error) {
      console.error(error)
      hasError.value = true
    } finally {
      isLoading.value = false
    }
  }

  // Every race once, A to Z, taken from the loaded fighters.
  const races = computed(() => [...new Set(fighters.value.map((f) => f.race))].sort())

  // Recalculated automatically when fighters, search or race change.
  const filtered = computed(() => {
    const text = search.value.trim().toLowerCase()
    return fighters.value.filter(
      (f) => f.name.toLowerCase().includes(text) && (race.value === '' || f.race === race.value),
    )
  })

  return { isLoading, hasError, search, race, races, filtered, load }
}
