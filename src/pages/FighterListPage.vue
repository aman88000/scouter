<!-- The list of fighters. This code was in App.vue before. -->
<script setup lang="ts">
import { onMounted } from 'vue'
import FighterCard from '../components/FighterCard.vue'
import FighterFilters from '../components/FighterFilters.vue'
import { useFighters } from '../composables/useFighters'

const { isLoading, hasError, search, race, races, filtered, load } = useFighters()

// Fetch the fighters once, when the page first appears.
onMounted(load)
</script>

<template>
  <p v-if="isLoading">Scanning...</p>

  <div v-else-if="hasError">
    <p>Could not load the fighters.</p>
    <button type="button" @click="load">Retry</button>
  </div>

  <div v-else>
    <FighterFilters v-model:search="search" v-model:race="race" :races="races" />

    <p v-if="filtered.length === 0">No fighters found</p>

    <template v-else>
      <p>{{ filtered.length }} fighters</p>
      <div class="grid">
        <FighterCard v-for="fighter in filtered" :key="fighter.id" :fighter="fighter" />
      </div>
    </template>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 12px;
}
</style>
