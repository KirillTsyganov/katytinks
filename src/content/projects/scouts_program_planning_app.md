---
title: "Scouts Program Planning App"
tagline: "I built a mobile-friendly web app that helps Scout leaders plan weekly programs and export them as PDFs."
stack: ["Vue 3", "Vue Router", "jsPDF", "PWA"]
infra: "GitHub Pages (static hosting, deployed via gh-pages)"
repo: "https://github.com/KirillTsyganov/scouts_program_planning_app"
---

## Overview
I built this side project to replace clunky paper and spreadsheet planning with a modern, mobile-friendly tool for creating weekly Scout programs. Leaders create programs, add and reorder activities, and export a printable PDF. Everything runs client-side as an installable PWA, with no backend.

## Architecture
- **Frontend:** Vue 3 single-page app using Vue Router with hash-based routing. It has a programs list, a program editor and an activity editor. Activities are reordered by drag and drop (`vuedraggable`), and a reusable modal and delete button are shared across the UI.
- **Backend & Data:** No server. Programs and their nested activities are serialized as JSON into browser `localStorage` under a single key. Parent components own the data, and child components emit events to update it.
- **Infrastructure:** Built with Vite (the Rolldown-based fork) and `vite-plugin-pwa` (auto-updating service worker and web manifest). It is deployed to GitHub Pages with `npm run deploy` (`gh-pages -d dist`), using a repo-name base path. ESLint and Prettier handle linting and formatting.

## Engineering Highlights
- Implemented PDF export of a program in the browser. `jsPDF` generates an A4 portrait document and `jspdf-autotable` renders the activity schedule as a table, so no server is needed.
- Built a drag-and-drop activity ordering flow. A computed getter/setter wraps `vuedraggable`'s `v-model` and emits the new order to the parent, which keeps a one-way data flow.
- Configured the app as an installable, offline-capable PWA, with a manifest, icons and an auto-updating service worker.
- Used hash-based routing with props-enabled dynamic routes (`/program/:id/activity/:activityId`). This lets the app work on GitHub Pages without server-side rewrites.