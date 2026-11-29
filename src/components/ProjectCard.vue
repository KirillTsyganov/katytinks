<script setup>
import StackList from './StackList.vue'

defineProps({ project: { type: Object, required: true } })
</script>

<template>
  <article class="card">
    <h2>
      <RouterLink :to="{ name: 'project', params: { slug: project.slug } }">
        {{ project.title }}
      </RouterLink>
    </h2>
    <p class="tagline">{{ project.tagline }}</p>
    <StackList :items="project.stack" />
    <a
      v-if="project.site"
      class="site"
      :href="project.site"
      target="_blank"
      rel="noopener noreferrer"
    >
      Live site &nearr;
    </a>
  </article>
</template>

<style scoped>
.card {
  position: relative; /* anchors the stretched link below */
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-3);
  border: 1px solid var(--color-muted);
  border-radius: 12px;
}

.card:hover {
  border-color: var(--color-link);
}

h2 {
  margin: 0;
  font-size: 1.2rem;
}

h2 a {
  text-decoration: none;
}

/* Stretches the title link over the whole card so the entire tile is clickable. */
h2 a::after {
  content: '';
  position: absolute;
  inset: 0;
}

.tagline {
  margin: 0;
  color: var(--color-muted);
  font-size: 0.9em;
}

/* Sits above the stretched title link's overlay so it stays clickable. */
.site {
  position: relative;
  z-index: 1;
  align-self: flex-start;
  font-size: 0.9em;
}

/* StackList centers its tags by default; rows read better left-aligned. */
.card :deep(.stack) {
  justify-content: flex-start;
}
</style>
