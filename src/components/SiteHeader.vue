<template>
  <header class="site-header">
    <nav aria-label="Main">
      <RouterLink to="/">Home</RouterLink>
      <span aria-hidden="true">|</span>
      <RouterLink to="/about">About</RouterLink>
      <span aria-hidden="true">|</span>
      <RouterLink to="/projects">Side projects</RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.site-header {
  padding: 30px;
}

a {
  font-weight: bold;
  color: var(--color-text);
  margin-inline: var(--space-2);
  text-decoration: none;
}

a.router-link-exact-active {
  color: #42b983;
}
</style>
