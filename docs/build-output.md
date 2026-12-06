# What `pnpm build` prints, and what to do about it

A clean build still prints a few warnings. They're listed here so a new one stands out. If a warning isn't on this
list, it's new: look at it before merging.

| Warning | Cause | Action |
|---|---|---|
| `[Nuxt Studio] In order to use Studio in production mode, you need to setup authentication` | Studio checks `nuxt.config.ts` at build time. The Google credentials arrive at runtime (`NUXT_STUDIO_*` env vars), which the message itself allows. | None. Putting the secret in the config would bake it into the build. |
| `[nuxt-ai-ready] Set site.url to the public production URL` | `NUXT_SITE_URL` is `localhost` (it warns on any localhost URL). | Leave `NUXT_SITE_URL` empty in your local `.env`: the config default is `https://sirlano.com`. Coolify sets the real URL per environment. |
| `css.devSourcemap option is deprecated` | Comes from Nuxt's own Vite builder, not our config. | None until Nuxt fixes it upstream. |
| `Some chunks are larger than 500 kB` | Studio bundles its sign-in and markdown code into the main JavaScript chunk (604 KB, 148 KB compressed). Without Studio it's 340 KB and the warning goes away. | Decision for M7: build production without Studio (see the M7 note in `docs/milestones.md`). |
| `[PLUGIN_TIMINGS] JavaScript callbacks ran for ...` | Rolldown's timing report. Most of it is `nuxt-component-meta` (used by Studio to know our content components' props). | None. Informational. |
| `@nuxtjs/og-image: The module is disabled` | OG images are off until M5. | None until M5. |
| `[@nuxtjs/sitemap] zeroRuntime enabled` | Info: the sitemap is generated at build. | None. |

## Smoke test
`pnpm smoke` (after a build, also in CI) starts the built server and checks what visitors get against the content
database: main routes load, published posts are listed and reachable, drafts are 404, the header's Writing link shows
exactly when a post is published, case studies match their draft flag, and every `/_nuxt` asset the home page uses loads.
Before changing how drafts, nav or content queries work, build with a post or case study flipped to `draft: false` and
run it once more.

CI also builds the Docker image with the staging site settings, runs it as Coolify does, and runs the same smoke
test against it with `SMOKE_URL`, plus robots and canonical checks (`SMOKE_SITE_URL`, `SMOKE_SITE_ENV`).

## Content checks
- `pnpm content:check` fails when a file in `content/` isn't in Studio's format (CI runs it after the build). Fix with
  `pnpm content:format`. Studio otherwise shows "This file doesn't match standard Comark syntax" for that file.
- Both read `.data/content/contents.sqlite`, which a build (or `pnpm dev`) fills, so run a build first.
- The script imports Studio's serializer by path. A Studio upgrade that moves it makes the check fail loudly.

## Studio preview limits (editors only, visitors unaffected)
- Code blocks show without syntax highlighting or copy buttons in the preview. Studio renders from its own copy of the
  content, which keeps code as plain text.
- A Mermaid diagram you've edited shows its source until you publish and the site rebuilds. Unchanged diagrams draw.

## Asset folder per build
Built JavaScript and CSS live under `/_nuxt/<build id>/` (Coolify's `SOURCE_COMMIT`, else the build time), cached for a
year. Rolldown can change a chunk's contents without renaming it, so one shared `/_nuxt/` folder let returning visitors
load a stale chunk after a deploy ("Failed to fetch dynamically imported module", a 500 page). Don't remove the build
id from `app.buildAssetsDir` in `nuxt.config.ts`.
