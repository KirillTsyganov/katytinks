import { createWebHashHistory, createRouter } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import ProjectsView from '../views/ProjectsView.vue'
import ProjectView from '../views/ProjectView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/about',
    name: 'about',
    component: AboutView,
  },
  {
    path: '/projects',
    name: 'projects',
    component: ProjectsView,
  },
  {
    // :slug is a dynamic segment; its value is exposed as route.params.slug.
    path: '/projects/:slug',
    name: 'project',
    component: ProjectView,
  },
]

const router = createRouter({
  // Hash URLs (/#/about) work on GitHub Pages without server rewrites.
  history: createWebHashHistory(),
  routes,
})

export default router
