# AGENTS.md

## Project Context

Nilaiku-KKNI is a single-page academic grade calculator.

- `FRS.md` is the source of truth for functional requirements.
- `DESIGN.md` is the source of truth for visual and interaction design.

Read both before implementing relevant changes. Do not duplicate their contents here.

## Foundation Rules

- Use Vue 3 Composition API with `<script setup>` and strict TypeScript.
- Use Tailwind CSS and shadcn-vue for UI; customize components to follow `DESIGN.md`.
- Use Lucide for icons and Anime.js only where motion is needed.
- Keep implementation simple. Avoid unnecessary dependencies, abstractions, and premature generalization.
- Apply **Single Responsibility Principle (SRP)** when separating components, composables, and utilities. Extract code when it has a distinct responsibility; do not split solely to increase file count.
- Preserve functional behavior defined in `FRS.md`. Do not invent or silently change business rules.

## Code Quality

- Keep code readable, maintainable, type-safe, and consistent with existing conventions.
- Use clear naming and avoid duplicated logic, dead code, unsafe types, and unnecessary complexity.
- Use Oxlint and Oxfmt for linting and formatting.
- Use Vitest for unit tests covering grade calculation and grade conversion logic only.
- Add or update relevant tests when changing calculation or conversion behavior.

## Verification

Before completing a task (`pnpm lint`, `pnpm format`, `pnpm type-check`, and `pnpm test:unit -- --run` are the commands; `pnpm lint` runs both Oxlint and ESLint):

- Run the relevant lint and formatting checks.
- Run TypeScript type-checking.
- Run relevant Vitest tests.
- Resolve issues introduced by your changes. Do not claim checks passed unless they were actually run.

## Git Commits

- You may create commits independently when a coherent change is complete and verified.
- Follow Conventional Commits (`type(scope): description`).
- Write concise, meaningful commit messages describing the actual change.
- Do not amend, rewrite, or force-push existing commits unless explicitly requested.
- Do not commit unrelated changes or generated artifacts.
