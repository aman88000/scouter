<!-- The <fighter-card> tag for non-Vue pages. -->
<script setup lang="ts">
import { useHost } from 'vue'
import { useFighter } from '../composables/useFighter'

// Set from HTML with the attribute fighter-id="1".
const props = defineProps<{ fighterId?: string }>()
const { fighter, isLoading, hasError, load } = useFighter(() => props.fighterId ?? '')

const host = useHost() // the <fighter-card> element itself

// Tell the page that this fighter was chosen.
function select() {
  host?.dispatchEvent(
    new CustomEvent('fighter-select', {
      detail: { ...fighter.value }, // a plain copy for the page to use
      bubbles: true, // parents and document can listen too
      composed: true, // allowed to leave the widget's shadow DOM
    }),
  )
}
</script>

<template>
  <p v-if="isLoading" class="card">Scanning...</p>

  <div v-else-if="hasError" class="card">
    <p>Could not load.</p>
    <button type="button" class="retry" @click="load">Retry</button>
  </div>

  <p v-else-if="!fighter" class="card">Fighter not found</p>

  <button v-else type="button" class="card" @click="select">
    <img :src="fighter.image" alt="" />
    <strong>{{ fighter.name }}</strong>
    <span>{{ fighter.race }}</span>
  </button>
</template>

<style>
/* :host is the <fighter-card> tag. The widget brings its own colors. */
:host {
  display: inline-block;
  width: 180px;
  font-family: system-ui, sans-serif;
}
.card {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 100%;
  min-height: 290px;
  margin: 0;
  padding: 12px;
  font: inherit;
  text-align: center;
  color: #e6fff0;
  background: #0d2117;
  border: 1px solid #1f5a3a;
  border-radius: 8px;
}
button {
  cursor: pointer;
}
button.card:hover,
button.card:focus-visible {
  border-color: #5dfc9a;
}
img {
  width: 100%;
  height: 220px;
  object-fit: contain;
}
span {
  color: #5dfc9a;
}
</style>
