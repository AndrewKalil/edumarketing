# Kickoff prompt

Paste this into a fresh agent session in the new repository.

---

You are building the Sunland Baptist Academy website and the reusable school website platform behind it.

All context is in `docs/handoff/` (or wherever this folder was placed). Start with its `README.md` and read the documents in the order it lists.

Rules:
1. My coding standards, `CLAUDE.md` and component system in this repository override anything in the handoff folder about code structure, naming, tooling or patterns. If they conflict with the handoff documents, list each conflict for me. Do not resolve conflicts silently.
2. The handoff folder's design is approved: `03_DESIGN_SPEC.md` (public layouts), `07_DESIGN_SYSTEM.md` (states, edge cases, admin, roles) and `design-reference/`. Match it. Every data-driven region must handle every state in 07 §4. The app must never look broken when content is missing. This is a multi-tenant platform: every colour comes from the school's theme (07 §16). Never hard-code a brand colour.
3. Never invent facts about the school, its staff or its students. Use the content in `content/sunland-seed.json`, and keep placeholders in [square brackets] exactly as they are.
4. Out of scope: Payload, Next.js, WhatsApp, payments, FACTS/RenWeb, automatic Facebook posting, parent or student logins.

Your first task: follow "Getting started" in `docs/05_USER_STORIES.md`. Propose the Phase 1 ticket breakdown and repository setup in my ticket format, list any conflicts with my standards and any questions, and then wait for my approval before writing code.
