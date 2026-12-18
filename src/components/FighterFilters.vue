<!-- The search box and race dropdown. It does not filter anything itself. -->
<script setup lang="ts">
defineProps<{ races: string[] }>()

// defineModel = two-way binding with the parent (used with v-model).
const search = defineModel<string>('search', { required: true })
const race = defineModel<string>('race', { required: true })
</script>

<template>
  <div class="filters">
    <input v-model="search" type="search" placeholder="Search by name" aria-label="Search by name" />
    <select v-model="race" aria-label="Filter by race">
      <option value="">All races</option>
      <option v-for="name in races" :key="name" :value="name">{{ name }}</option>
    </select>
  </div>
</template>

<style scoped>
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}
input {
  flex: 1;
  min-width: 200px;
}
input,
select {
  padding: 10px;
  font: inherit;
  color: inherit;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 6px;
}

/* Open the list below the box. Browsers without support keep the native list. */
@supports (appearance: base-select) {
  select,
  select::picker(select) {
    appearance: base-select;
  }
  select {
    min-width: 180px;
  }
  select::picker(select) {
    max-height: 300px;
    overflow-y: auto;
    color: inherit;
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: 6px;
  }
}
</style>
