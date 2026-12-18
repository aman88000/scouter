<!-- One fighter: stats, description and transformations. -->
<script setup lang="ts">
import { useRouter } from 'vue-router'
import AddToSquadForm from '../components/AddToSquadForm.vue'
import { useFighter } from '../composables/useFighter'

const props = defineProps<{ id: string }>()
const { fighter, isLoading, hasError, load } = useFighter(() => props.id)

const router = useRouter()

// If we came from the list, go "back" so the scroll position is restored.
function goToList() {
  if (window.history.state?.back === '/') router.back()
  else router.push('/')
}
</script>

<template>
  <button type="button" @click="goToList">← All fighters</button>

  <p v-if="isLoading">Scanning...</p>

  <div v-else-if="hasError">
    <p>Could not load this fighter.</p>
    <button type="button" @click="load">Retry</button>
  </div>

  <p v-else-if="!fighter">Fighter not found</p>

  <article v-else>
    <div class="top">
      <img class="portrait" :src="fighter.image" :alt="fighter.name" />
      <div>
        <h2>{{ fighter.name }}</h2>
        <dl>
          <dt>Race</dt>
          <dd>{{ fighter.race }}</dd>
          <dt>Gender</dt>
          <dd>{{ fighter.gender }}</dd>
          <dt>Affiliation</dt>
          <dd>{{ fighter.affiliation }}</dd>
          <dt>Ki</dt>
          <dd>{{ fighter.ki }}</dd>
          <dt>Max ki</dt>
          <dd>{{ fighter.maxKi }}</dd>
          <template v-if="fighter.originPlanet">
            <dt>Planet</dt>
            <dd>{{ fighter.originPlanet.name }}</dd>
          </template>
        </dl>
      </div>
    </div>

    <AddToSquadForm :fighter="fighter" />

    <!-- The API writes descriptions in Spanish. -->
    <p lang="es">{{ fighter.description }}</p>

    <h3>Transformations</h3>
    <p v-if="fighter.transformations.length === 0">No transformations</p>
    <ul v-else>
      <li v-for="form in fighter.transformations" :key="form.id">
        <img :src="form.image" :alt="form.name" loading="lazy" />
        <strong>{{ form.name }}</strong>
        <span>Ki: {{ form.ki }}</span>
      </li>
    </ul>
  </article>
</template>

<style scoped>
.top {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  margin-top: 16px;
}
.portrait {
  width: 240px;
  max-width: 100%;
  height: 360px;
  object-fit: contain;
}
h2,
h3 {
  color: var(--accent);
}
dl {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 4px 16px;
}
dt {
  color: var(--accent);
}
dd {
  margin: 0;
}
ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 12px;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px;
  text-align: center;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 8px;
}
li img {
  width: 100%;
  height: 200px;
  object-fit: contain;
}
</style>
