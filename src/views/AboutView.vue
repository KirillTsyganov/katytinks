<script setup>
import { marked } from 'marked'
import aboutMarkdown from '../content/pages/about.md?raw'

// `?raw` makes Vite inline the file as a string at build time, so no fetch is needed.
const html = marked.parse(aboutMarkdown)
</script>

<template>
  <article>
    <h1>Kirill Tsyganov</h1>
    <div class="prose" v-html="html"></div>
  </article>
</template>

<style scoped>
.prose {
  font-family: var(--font-prose);
  text-align: left;
}
</style>
