---
title: "Scouts Program Planning App"
tagline: "A mobile-friendly web app that helps Scout leaders plan weekly programs and export them as PDFs."
stack: ["Vue 3", "Vue Router", "jsPDF", "PWA"]
infra: "GitHub Pages (static hosting via gh-pages)"
repo: "https://github.com/KirillTsyganov/scouts_program_planning_app"
site: https://kirilltsyganov.github.io/scouts_program_planning_app/#/programs
---

## Overview
Scout leaders need a quick way to build weekly programs out of individual activities. This client-only single-page app lets them create programs, add and reorder activities, and export a printable PDF. All data stays in the browser.

## Architecture
- **Frontend:** Vue 3 single-page app with hash-based routing (`/programs`, `/program/:id`, `/program/:id/activity/:activityId`). It has list, editor and card components, a reusable modal, and drag-and-drop activity ordering with `vuedraggable`.
- **Backend & Data:** There is no backend. Programs and their activities are serialised as JSON under a single `scout-programs` key in `localStorage`. PDF export runs client-side with `jsPDF` and `jspdf-autotable` (A4 portrait).
- **Infrastructure:** Vite is built on `rolldown-vite` and uses `vite-plugin-pwa` with auto-updating service worker registration and an installable manifest. The `npm run deploy` script builds and publishes `dist` to GitHub Pages with `gh-pages`, using a repo-name base path. No CI/CD pipeline or containers are configured.

## Engineering Highlights
- Child components such as `ActivitiesList` emit change events instead of touching storage. The parent editors own persistence, which keeps `localStorage` access in one place.
- A computed getter/setter on the `vuedraggable` model passes the new activity order up to the parent, so drag reordering updates the program through one-way data flow.
- The activity editor deep-clones the incoming activity (`JSON.parse(JSON.stringify(...))`) into a local working copy, so edits don't mutate the saved program until the user saves.
- Hash-mode routing with `props: true` route params works on static hosting (GitHub Pages) without server rewrites, and the PWA setup supports installing and offline use.