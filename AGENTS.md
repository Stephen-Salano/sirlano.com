# sirlano.com v2 (portfolio)

Personal portfolio for Stephen Salano, backend engineer (Java/Spring), Nairobi. Rebuild of the old React SPA (`~/IdeaProjects/salano-portfolio`) in Nuxt.

## Read first
- `docs/redesign-plan.md`: decisions, site map, home sections, content model, SEO/AI, security
- `docs/milestones.md`: M0–M8, pass/fail; work only on the current milestone
- `docs/design/tokens.css`: design tokens (clean + Tokyo Night). No raw hex in components
- Facts about me: `~/Salano/Me/profile/` and `~/job-hunt/profile-bank.md`. Never invent claims
- Assets: `~/Salano/Me/Assets/` (illustrations, company logos, devicons, photos)

## Stack
Nuxt 4.7, Node 26, pnpm, @nuxt/ui v4, Tailwind 4, @nuxt/content v3 + nuxt-studio. Coolify deploy. No DB.
- TypeScript stays on 6.0.x until Volar and typescript-eslint support 7
- @nuxt/ui registers @nuxt/fonts, @nuxt/icon and color-mode: configure them, don't add them to `modules`
- `/llms.txt` belongs to nuxt-llms; nuxt-ai-ready's llms output (bundled in @nuxtjs/seo) is off
- Staging sets `NUXT_SITE_ENV=staging`, which makes every page noindex. `NUXT_SITE_URL` and `NUXT_SITE_ENV` must reach the build too (Dockerfile ARGs): prerendered pages keep build-time values

## Commands
`pnpm dev` · `pnpm lint` · `pnpm typecheck` · `pnpm test` · `pnpm build` · `pnpm content:check` and `pnpm smoke` (both after a build). CI (`.github/workflows/ci.yml`) runs all six. Expected build warnings: `docs/build-output.md`

## Rules
- TypeScript strict; Zod at boundaries; no `any`/`as`/`!` without a reason comment
- Check module APIs on official docs/GitHub (Context7 can be stale) before use
- Copy rules: first person, short, no em dashes, no "3+ years"/"extensive"/"passion", no user claims for TIZI/Psyllabus
- Never write `.env*` (the one exception: `.env.example`, names with blank values only), never commit secrets or `~/Salano/Me/documents/`
- Don't commit or push unless asked; never commit to `main` or `staging` directly
- Branches: `<type>/<topic>` from `staging` → PR into `staging` (deploys staging.sirlano.com) → PR `staging` → `main` (production, from M7)
- Paper (design tool) is on a free plan: minimise Paper MCP calls
- After editing `content/` by hand, run `pnpm build && pnpm content:format` (Studio's format: title first, keys A to Z, defaults written out)
- No HTML comments in `content/` (Studio drops them and reports a conflict); quote YAML values a schema reads as strings (`period: '2026'`). Draft notes go in `docs/content-review.md`
- Tests stay light: lint, typecheck, build, a few unit tests for pure logic
