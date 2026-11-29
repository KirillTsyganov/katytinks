---
title: "Quokka"
tagline: "I built an AI coach that generates time-boxed workout and mobility flows and guides me through them hands-free with animated stickman demos."
stack: ["Vue 3", "Vite", "Flask", "SQLAlchemy", "OpenAI Structured Outputs", "Pydantic", "PostgreSQL / SQLite"]
infra: "Vercel (serverless Flask API and static PWA frontend)"
repo: "https://github.com/KirillTsyganov/fitapp"
---

## Overview
I started Quokka as a push-up and lunge circuit tracker for a push-up challenge. I then expanded it into an AI coaching app. I describe a goal such as "tight hamstrings, 20 minutes". The backend combines that request with my recent training history and asks an OpenAI model for a structured, time-capped flow. The flow is validated against deterministic rules, saved, and played back in the browser as a timed runner.

## Architecture
- **Frontend:** Vue 3 SPA built with Vite and Vue Router, shipped as an installable PWA (`vite-plugin-pwa`). I built a chat-style coach view, a flow library and detail view, and a hands-free flow runner with a timer ring and audio cues. I also built a circuit tracker, progress and settings views, and an SVG stickman pose player driven by a pose library.
- **Backend & Data:** Flask REST API with Flask-SQLAlchemy, using SQLite locally and Postgres in production. Pydantic schemas validate requests and responses. Auth is Google OAuth (Authlib) that issues JWTs. Data models cover users, workout sessions, per-exercise sets, per-user round settings, and persisted AI-generated flows stored as JSON.
- **Infrastructure:** Backend and frontend are deployed to Vercel as separate projects. The Flask app runs as a single serverless function (`maxDuration: 60`) behind a catch-all rewrite. Local development uses the Vite dev server and `python api/index.py`. There is no CI/CD config in the repo.

## Engineering Highlights
- Implemented schema-constrained LLM output. The coach calls `client.beta.chat.completions.parse` with a Pydantic `CoachWorkoutResponse` as `response_format`, so the model returns typed blocks and exercises (modality, sets, allocated seconds, rest) instead of free text.
- Added deterministic guardrails around the model. `coach/rules.py` validates generated flows, for example against the target duration. It recomputes `total_seconds` with a fixed transition buffer, and the engine overwrites the model's own duration estimate with that value.
- Kept the timeline math identical across the stack. The frontend `buildTimeline` in `flowSteps.js` mirrors the backend duration calculation. The runner derives the current step from elapsed wall-clock time rather than chained timers, so the displayed duration matches the stored duration.
- Built personalised context injection. `coach/memory.py` aggregates recent sessions into a fatigue level (for example, a rep-count threshold for "moderate") and lists recently generated flows. The prompt tells the model to vary its exercise selection.
- Designed adaptive circuit targets. Daily round targets scale with energy level (low, standard or high) using per-user min/max round bounds. Movement Points are computed per exercise and capped at 100.
- Made pose resolution resilient. `poseResolver.js` maps the model's `animation_slug`, `target_pattern` and exercise name through layered lookups and rules. It falls back to a neutral standing pose, so unknown exercises still render. It is covered by Node's built-in test runner.
- Made the backend serverless-friendly. The Flask entrypoint is `api/index.py`. A `vercel_path` helper restores the original request path after the catch-all rewrite, and unit tests cover it.