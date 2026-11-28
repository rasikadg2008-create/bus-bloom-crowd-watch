# Project memory

## Product intent & audience

- Imported cloud project; functionality and audience not yet identified.

## Brand personality & voice

- Not yet inferred.

## Visual design & UX direction

- Not yet inferred.

## Decisions, constraints & rationale

- App type: **TanStack Start** (not plain Vite React).
- Package manager: **bun**. The bundled npm crashes during dependency resolution, likely triggered by a pinned `rolldown` override; the project ships a bun lockfile, so bun is the correct installer.
- Build outcome: succeeds end-to-end; server bundle produced with no warnings or failures after bun install.
- No code changes were needed to start the project; only environment dependency installation.
- Dev server runs automatically in this environment.
- User workflow preference: identify exact error first, explain fix before making any changes; do not redesign, modify, or add features without explicit approval.

## Open questions & assumptions

- No `.bolt/prompt` has been provided yet; global authoritative instructions may come later.
- Preview pane runtime behavior (blank screen, runtime errors) is unverified — only build/compile success confirmed.
- Project's actual features, routes, and content have not yet been inspected.