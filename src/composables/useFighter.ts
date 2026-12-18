// Data and logic for one fighter's page.
import { ref, watch } from 'vue'
import { fetchFighter } from '../api'
import type { FighterDetail } from '../types'

export function useFighter(getId: () => string) {
  const fighter = ref<FighterDetail | null>(null)
  const isLoading = ref(false)
  const hasError = ref(false)

  async function load() {
    const id = getId()
    fighter.value = null
    isLoading.value = true
    hasError.value = false
    try {
      const result = await fetchFighter(id)
      if (id !== getId()) return // the address changed while we waited
      fighter.value = result
    } catch (error) {
      if (id !== getId()) return
      console.error(error)
      hasError.value = true
    }
    isLoading.value = false
  }

  // Load now, and again whenever the id changes.
  watch(getId, load, { immediate: true })

  return { fighter, isLoading, hasError, load }
}
