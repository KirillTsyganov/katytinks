<script setup>
import SiteHeader from './components/SiteHeader.vue'
</script>

<template>
  <SiteHeader />
  <main>
    <RouterView />
  </main>
</template>

<style scoped>
main {
  max-width: var(--measure);
  margin-inline: auto;
}
</style>
