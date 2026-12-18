<!-- Shows one fighter. Clicking it opens that fighter's page. -->
<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useSquad } from '../composables/useSquad'
import { effectFor } from '../effects'
import type { Fighter } from '../types'

const props = defineProps<{ fighter: Fighter }>()
const effect = computed(() => effectFor(props.fighter.race))

const { members } = useSquad()
const inSquad = computed(() => members.value.some((m) => m.id === props.fighter.id))
</script>

<template>
  <RouterLink
    class="card"
    :class="effect.move"
    :style="{ '--aura': effect.color }"
    :to="`/fighters/${fighter.id}`"
  >
    <!-- role and aria-label let screen readers say what the star means. -->
    <span v-if="inSquad" class="star" role="img" aria-label="In your squad" title="In your squad">
      ★
    </span>
    <img :src="fighter.image" :alt="fighter.name" loading="lazy" />
    <h2>{{ fighter.name }}</h2>
    <p>{{ fighter.race }}</p>
  </RouterLink>
</template>

<style scoped>
.star {
  position: absolute;
  top: 6px;
  right: 10px;
  z-index: 1;
  font-size: 1.5rem;
  color: #ffd93d;
}
.card {
  position: relative; /* so the star is placed inside this card */
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 12px;
  text-align: center;
  background: var(--panel);
  color: inherit;
  text-decoration: none;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
}
/* --aura is the race colour, set in the template. */
.card:hover,
.card:focus-visible {
  border-color: var(--aura);
  box-shadow: 0 0 18px var(--aura);
}
.card:hover img,
.card:focus-visible img {
  filter: drop-shadow(0 0 10px var(--aura));
}
img {
  width: 100%;
  height: 220px;
  object-fit: contain;
}
h2 {
  margin: 8px 0 0;
  font-size: 1rem;
}
p {
  margin: 4px 0 0;
  color: var(--accent);
}

/* Movement only for people who have not asked their device to reduce motion. */
@media (prefers-reduced-motion: no-preference) {
  .power-up:hover img,
  .power-up:focus-visible img {
    animation: power-up 0.25s linear infinite;
  }
  .float:hover img,
  .float:focus-visible img {
    animation: float 1.6s ease-in-out infinite;
  }
  .jump:hover img,
  .jump:focus-visible img {
    animation: jump 0.7s ease-out infinite;
  }
  .wobble:hover img,
  .wobble:focus-visible img {
    animation: wobble 0.8s ease-in-out infinite;
  }
  .glitch:hover img,
  .glitch:focus-visible img {
    animation: glitch 0.9s steps(2) infinite;
  }
  .pulse:hover img,
  .pulse:focus-visible img {
    animation: pulse 1s ease-in-out infinite;
  }

  @keyframes power-up {
    0%,
    100% {
      transform: translateX(0) scale(1.06);
    }
    25% {
      transform: translateX(-2px) scale(1.06);
    }
    75% {
      transform: translateX(2px) scale(1.06);
    }
  }
  @keyframes float {
    50% {
      transform: translateY(-10px);
    }
  }
  @keyframes jump {
    40% {
      transform: translateY(-14px);
    }
  }
  @keyframes wobble {
    25% {
      transform: rotate(-6deg);
    }
    75% {
      transform: rotate(6deg);
    }
  }
  @keyframes glitch {
    70% {
      transform: translateX(-5px) skewX(8deg);
    }
    80% {
      transform: translateX(5px) skewX(-8deg);
    }
  }
  @keyframes pulse {
    50% {
      transform: scale(1.1);
    }
  }
}
</style>
