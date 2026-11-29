<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import StackList from '../components/StackList.vue'
import { getProject } from '../content/loader.js'

// computed re-runs when the :slug param changes, so the same component handles every project.
const route = useRoute()
const project = computed(() => getProject(route.params.slug))
</script>

<template>
  <article v-if="project">
    <p class="back">
      <RouterLink :to="{ name: 'projects' }" aria-label="All side projects">
        <span aria-hidden="true">&larr;</span>
      </RouterLink>
    </p>
    <header>
      <h1>{{ project.title }}</h1>
      <p class="tagline">{{ project.tagline }}</p>
      <StackList :items="project.stack" />
      <p class="links">
        <span v-if="project.infra">{{ project.infra }}</span>
        <a v-if="project.site" :href="project.site" target="_blank" rel="noopener noreferrer">
          Live site
        </a>
        <a v-if="project.repo" :href="project.repo" target="_blank" rel="noopener noreferrer">
          Source on GitHub
        </a>
      </p>
    </header>
    <div class="prose" v-html="project.html"></div>
    <p><RouterLink :to="{ name: 'projects' }">&larr; All side projects</RouterLink></p>
  </article>

  <section v-else>
    <h1>Project not found</h1>
    <p><RouterLink :to="{ name: 'projects' }">&larr; All side projects</RouterLink></p>
  </section>
</template>

<style scoped>
.back {
  margin: 0;
  text-align: left;
  font-size: 1.5rem;
  line-height: 1;
}

.tagline {
  color: var(--color-muted);
}

.links {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  font-size: 0.9em;
}

.prose {
  font-family: var(--font-prose);
  text-align: left;
}
</style>
