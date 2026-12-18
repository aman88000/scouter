<!-- The frame around every page. -->
<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { MAX_SIZE, useSquad } from './composables/useSquad'

const { members } = useSquad()
</script>

<template>
  <main>
    <h1><RouterLink to="/" class="home">Dragon Ball Scouter</RouterLink></h1>

    <nav>
      <RouterLink to="/">Fighters</RouterLink>
      <RouterLink to="/squad">My squad ({{ members.length }}/{{ MAX_SIZE }})</RouterLink>
    </nav>

    <!-- KeepAlive remembers the list, so your search and race stay when you come back. -->
    <RouterView v-slot="{ Component }">
      <KeepAlive include="FighterListPage">
        <component :is="Component" />
      </KeepAlive>
    </RouterView>
  </main>
</template>

<style scoped>
main {
  max-width: 1000px;
  margin: 0 auto;
  padding: 16px;
}
h1 {
  color: var(--accent);
}
.home {
  color: inherit;
  text-decoration: none;
}
nav {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}
nav a {
  color: inherit;
}
nav a.router-link-exact-active {
  color: var(--accent);
}
</style>
