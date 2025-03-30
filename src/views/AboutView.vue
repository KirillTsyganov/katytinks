<template>
  <div class="about">
    <h1>Kirill Tsyganov</h1>
    <article v-html="markdownHtml"></article>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue'
import { marked } from 'marked'

export default defineComponent({
  name: 'AboutView',
  setup() {
    const markdownHtml = ref('')

    async function renderMarkdown(filePath: string) {
      const response = await fetch(filePath)
      const text = await response.text()
      return marked(text)
    }

    onMounted(async () => {
      markdownHtml.value = await renderMarkdown('pages/about.md')
    })

    return { markdownHtml }
  },
})
</script>
