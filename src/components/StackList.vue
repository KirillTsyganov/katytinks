<script setup>
defineProps({ items: { type: Array, required: true } })
</script>

<template>
  <ul class="stack" aria-label="Tech stack">
    <li v-for="item in items" :key="item">{{ item }}</li>
  </ul>
</template>

<style scoped>
.stack {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-2);
  margin: 0;
  padding: 0;
  list-style: none;
}

li {
  padding: var(--space-1) var(--space-2);
  border: 1px solid var(--color-muted);
  border-radius: 999px;
  font-size: 0.85em;
}
</style>
