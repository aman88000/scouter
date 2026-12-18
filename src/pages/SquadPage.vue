<!-- Your squad, with a remove button for each member. -->
<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { MAX_SIZE, useSquad } from '../composables/useSquad'

const { members, remove } = useSquad()

const totalPower = computed(() => members.value.reduce((sum, m) => sum + m.power, 0))
</script>

<template>
  <h2>My squad ({{ members.length }}/{{ MAX_SIZE }})</h2>

  <p v-if="members.length === 0">
    Your squad is empty. <RouterLink to="/">Pick a fighter</RouterLink>.
  </p>

  <template v-else>
    <p>Total power: {{ totalPower.toLocaleString('en-US') }}</p>
    <ul>
      <li v-for="member in members" :key="member.id">
        <RouterLink :to="`/fighters/${member.id}`">
          <img :src="member.image" :alt="member.name" />
          <strong>{{ member.nickname }}</strong>
        </RouterLink>
        <span>{{ member.name }}</span>
        <span>Power: {{ member.power.toLocaleString('en-US') }}</span>
        <button type="button" :aria-label="`Remove ${member.nickname}`" @click="remove(member.id)">
          Remove
        </button>
      </li>
    </ul>
  </template>
</template>

<style scoped>
h2,
a {
  color: var(--accent);
}
ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 12px;
  padding: 0;
  list-style: none;
}
li,
li a {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  text-align: center;
}
li {
  padding: 12px;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 8px;
}
li a {
  width: 100%;
}
img {
  width: 100%;
  height: 180px;
  object-fit: contain;
}
</style>
