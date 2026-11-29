<script setup>
import ProjectCard from '../components/ProjectCard.vue'
import { projects } from '../content/loader.js'
</script>

<template>
  <section>
    <h1>Side projects</h1>
    <p class="intro">Things I build in my own time. My work projects aren't public, so they aren't listed here.</p>
    <ul class="list">
      <li v-for="project in projects" :key="project.slug">
        <ProjectCard :project="project" />
      </li>
    </ul>
  </section>
</template>

<style scoped>
.intro {
  color: var(--color-muted);
}

.list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin: 0;
  padding: 0;
  list-style: none;
  text-align: left;
}
</style>
