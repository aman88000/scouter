<!-- The form on a fighter's page. The rules themselves are in useSquad.ts. -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { MAX_NICKNAME, MAX_SIZE, useSquad, type FormErrors } from '../composables/useSquad'
import type { Fighter } from '../types'

const props = defineProps<{ fighter: Fighter }>()
const { members, validate, add } = useSquad()

const nickname = ref('')
const power = ref('')
// A field is "touched" once you type in it.
const touched = ref({ nickname: false, power: false })

// Re-checked on every keystroke. Only touched fields show their message.
const errors = computed<FormErrors>(() => {
  const all = validate(nickname.value, power.value)
  return {
    nickname: touched.value.nickname ? all.nickname : undefined,
    power: touched.value.power ? all.power : undefined,
  }
})

const member = computed(() => members.value.find((m) => m.id === props.fighter.id))

function submit() {
  touched.value = { nickname: true, power: true }
  add(props.fighter, nickname.value, power.value)
}
</script>

<template>
  <p v-if="member" role="status">
    In your squad as <strong>{{ member.nickname }}</strong>.
    <RouterLink to="/squad">View squad</RouterLink>
  </p>

  <p v-else-if="members.length >= MAX_SIZE">
    Your squad is full. <RouterLink to="/squad">Remove fighter</RouterLink> first. To add this fighter in your squad.
  </p>

  <!-- .prevent stops the page from reloading on submit. -->
  <form v-else novalidate @submit.prevent="submit">
    <h3>Add to my squad</h3>

    <label for="nickname">Nickname</label>
    <input
      id="nickname"
      v-model="nickname"
      :maxlength="MAX_NICKNAME"
      @input="touched.nickname = true"
      autocomplete="off"
      :aria-invalid="!!errors.nickname"
      aria-describedby="nickname-error"
    />
    <p id="nickname-error" class="error" role="alert">{{ errors.nickname }}</p>

    <label for="power">Power level</label>
    <input
      id="power"
      v-model="power"
      @input="touched.power = true"
      inputmode="numeric"
      autocomplete="off"
      :aria-invalid="!!errors.power"
      aria-describedby="power-error"
    />
    <p id="power-error" class="error" role="alert">{{ errors.power }}</p>

    <button type="submit">Add to squad</button>
  </form>
</template>

<style scoped>
form {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  max-width: 320px;
}
h3 {
  color: var(--accent);
}
input {
  width: 100%;
  padding: 10px;
  font: inherit;
  color: inherit;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 6px;
}
input[aria-invalid='true'] {
  border-color: #ff7a7a;
}
.error {
  min-height: 1.2em;
  margin: 4px 0 8px;
  font-size: 0.875rem;
  color: #ff7a7a;
}
a {
  color: var(--accent);
}
</style>
