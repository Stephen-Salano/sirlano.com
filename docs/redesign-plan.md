# sirlano.com v2: Redesign Plan

> Status: approved direction, pre-build. Last updated 2026-12-05.
> Milestones and checklists: [milestones.md](milestones.md). Tokens: [design/tokens.css](design/tokens.css) (preview: `design/tokens.html`).

## 1. Why

The current sirlano.com (`~/IdeaProjects/salano-portfolio`) is a client-only React SPA. Crawlers and link-preview bots receive an empty `<div id="root">`. Other problems:
- Sitemap URLs `/work`, `/about` and `/contact` return 404 (navigation is React state, not URLs).
- `og:image` is relative, so WhatsApp and X show no preview card.
- No Twitter card, canonical link or JSON-LD.
- `www.sirlano.com` has a broken TLS certificate.
- `maximum-scale=1` blocks zoom.
- Content is out of date: "CTO at Axiss / building Psyllabus", nothing on TIZI or DepSight4J+.

Remote backend applications start in 2027 (Java/Spring, EMEA, Kenya-eligible). The site has to:
1. show the work and the reasoning behind it (case studies plus writing, in the style of enochkambale.com)
2. rank for "Stephen Salano" and preview properly when the link is pasted anywhere
3. be easy for AI assistants to read and cite
4. score 100 on all four Lighthouse categories
5. be easy for me to write on (project docs, devlogs, images)

## 2. Decisions

| Topic | Decision |
|---|---|
| Framework | **Nuxt 4.7.1**, Vue 3.5, TypeScript strict, **Node 26.13.1** (local) / `node:26-slim` image, pnpm |
| UI | @nuxt/ui v4 (4.13.x) + Tailwind 4; tokens from `design/tokens.css` (no Paper tokens, to save MCP calls) |
| Writing console | **@nuxt/content v3 (3.17) + self-hosted nuxt-studio (1.8)**. Google OAuth limited to my email; edits and images are committed to GitHub. No BetterAuth or database in v1 |
| Hosting | **Coolify VPS** (existing Contabo box), Cloudflare proxy in front |
| Analytics | **Umami** as a Coolify one-click service (see §9) + Google Search Console + Bing Webmaster |
| Logo | Original mark + "salano" wordmark, drawn as hand-written SVG (not in Paper). The pasted SVG reads "Foresight", a stock kit logo, so it's not usable |
| Illustrations | **Blush "Wavy Buddies"**, customised to look like me (see §8) |
| Neovim mode | Built from the two reference screenshots (`design/nvim-*.png`, also the "Neovims" frame in Paper) |
| Blog layout | Adapted from Paper frame "Blogs Page UI inspo" (§5) |
| Tests | Minimal: lint, typecheck, build, plus a few unit tests for pure logic. No large Tizi-style test suite |
| CI/CD | GitHub Actions checks; Coolify auto-deploys `staging` to staging.sirlano.com and `main` to production |

Version facts were checked on 2026-12-05 with `npm view`: nuxt 4.7.1, @nuxt/content 3.17.0, nuxt-studio 1.8.2, @nuxt/ui 4.13.1. Context7 can be stale, so confirm module APIs on each module's official docs or GitHub before using them.

## 3. Where things live

```
~/Salano/                      # "everything me"
├── README.md                  # index of this folder
├── Me/                        # about me: never deployed
│   ├── profile/               # profile.md (facts + allowed claims), open-questions.md, certifications-2027.md
│   ├── career/resume/         # resume source + PDFs
│   ├── career/interview-prep/ # per-round prep: recruiter screen, technical, system design, behavioural/STAR, take-home
│   ├── documents/             # official documents: PRIVATE, never committed or uploaded
│   └── Assets/                # Photos/, Logo/, Illustrations/ (Blush), Company Logos/, Programming_Languages/ (devicon SVGs)
└── portfolio/                 # the sirlano.com repo (Nuxt app scaffolded here in M1)
    ├── docs/                  # this plan, milestones, conventions/, design/
    ├── AGENTS.md (+ CLAUDE.md symlink)   # added in M1
    └── app/ server/ shared/ content/ public/ ...
```

Portfolio milestones, stages and conventions live in `portfolio/docs/`, inside the repo, so agents and future me find them next to the code. Facts about me live in `Me/` and the site copies from there. `~/job-hunt/profile-bank.md` stays where the job-hunt skill expects it; `Me/profile/profile.md` is kept in sync with it.

## 4. Site map (v1 is deliberately small)

The career is early, so the **home page carries most of the site**. Separate pages exist only where depth earns it (case studies, articles) or where a direct link is useful (contact, résumé). Every route is a real URL, prerendered.

**Top nav:** Work · Writing · About (anchor to the home section) · Contact, then the clean/nvim toggle and a "Book a call" button.

| Route | v1? | Content |
|---|---|---|
| `/` | ✅ | Everything in §5. This is the portfolio |
| `/work/[slug]` | ✅ | Case studies: **DepSight4J+** and **TIZI** at launch |
| `/writing`, `/writing/[slug]` | ✅ | Blog list + articles (§5 blog layout). The nav item is hidden until the first post exists |
| `/contact` | ✅ | Form + full Cal.com embed + "open to" + timezone (EAT, GMT+3). Home has the short version |
| `/resume` | ✅ | HTML résumé (ATS- and LLM-readable) + PDF download |
| `/rss.xml` `/sitemap.xml` `/robots.txt` `/llms.txt` `/llms-full.txt` | ✅ | Generated |
| `/_studio` | ✅ | Nuxt Studio (auth-gated, noindex) |
| `/work` index | later | Once there are 4+ case studies. Until then, home "Selected work" is the index |
| `/writing/tags/[tag]` | later | Once there are about 8 posts |
| `/about` page | no | No standalone journey page; a short About section on home is enough. Revisit if there's a story worth telling |
| `/now`, `/uses` | maybe later | Nice to have, but they need upkeep. `/uses` (Neovim, tmux, ThinkPad, homelab) is the better of the two |

## 5. Clean mode UI

> **Direction (decided 2026-12-05): hybrid.** V1's structure ("Full Desktop/Mobile Layout": sticky rail + recruiter-question sections) dressed in V2's visual language ("Version 2 Full Desktop/Tablet/Mobile"): Geist Mono tag labels, a scroll-tracking timeline spine with section dots, soft raised cards, large project cards, numbered How I work cards, the V2 footer. V2's freelancer parts are out: logo wall, stats, services, pricing, testimonials, FAQ, budget fields.
> - **Rail:** sticky on desktop (only the main column scrolls); collapses to a top profile block below ~1024px. Photo, name, role, blurb (no signature), Nairobi + live local time (EAT), "Open to remote roles" with a pulsing availability dot, GitHub + LinkedIn, Download CV, email with copy button + toast.
> - **Motion:** staged hero fade-up on load; sections fade up once on entering view; the spine line fills with scroll (CSS scroll-driven animation, JS fallback); subtle hover lift/arrow nudge; the logo cursor blinks on hover. Transform/opacity only; reduced motion turns it all off.
> - **Colour:** ink + cream, plus `--color-splash` for the active spine dot, progress line and selection only.
> - **Email:** stephen@sirlano.com. **TIZI title:** Co-founder & CTO.

Based on Paper "Portfolio V2 design":
- **Values read from the file:** bg `#FBF5EF`, ink `#1A0A06`, muted text: `#1A0A06` at 60%. Habibi 40/48 for display, 18/23 for role titles; Geist 16/22.4 for body, 14/19.6 for small text. All at -0.02em.

**Home layout (Full Desktop + Full Mobile frames):**
- **Sticky left rail:**
  - photo, name, "Backend Engineer", a two-line blurb, signature SVG
  - Nairobi · EAT, "Open to remote (EMEA)", availability
  - socials
  - **Download CV** button + email button
- **Main column (640px), top to bottom.** Each section answers one question a recruiter or hiring manager has:

  | # | Section | Question it answers | Content |
  |---|---|---|---|
  | 1 | **Hero** | Who is this? | Blush illustration `Open Peeps - Bust_of_me.png` (arms crossed), "Backend Engineer", a one-line pitch, buttons [View work] [Book a call] |
  | 2 | **About** (`#about`) | What do they want? | 3–4 sentences: what I build (Java/Spring backends, now Nuxt/TS too), what I'm looking for (backend role on a product team, remote EMEA), where I am. No long journey story |
  | 3 | **Selected work** | Can they build? | 2 featured cards (DepSight4J+, TIZI) → case studies; 2 compact rows (Psyllabus, Courigistics) → GitHub or a short note. Status glyph + one-line outcome + stack |
  | 4 | **Experience** | Where have they worked? | "Proper Experience section look": logo tile, connector line, dates right-aligned. TIZI (`tizi-logo.png`), Axiss Innovators / Psyllabus, AfyaRekod (`mainlogo.svg`). **SportPesa not listed** |
  | 5 | **How I work** | How do they think, and how do they use AI? | See below. This is the differentiator section |
  | 6 | **Skills** | Do they fit our stack? | §7 |
  | 7 | **Education & certifications** | Credentials? | CUEA, BSc Computer Science (**no year**) + 2027 certification badges (Planned / In progress / Earned). One combined section to keep the page short |
  | 8 | **Writing** | Can they communicate? | Latest 3 posts. Hidden until the first post exists |
  | 9 | **Let's connect** | How do I reach them? | Email card + **Book a call** (Cal.com) card, socials, closing illustration |

  Dropped from the Paper frame for v1: **Languages** (one line in About is enough) and **Recommendations** (comes back only with real quotes).
- **Mobile:** the rail collapses into a top profile block.

**"How I work" section (the AI-era differentiator).** Every applicant uses AI now. What hiring managers can't tell is *whether you can be trusted with it*. Show judgment, not hype. Three or four short principles, each backed by something real and linkable:
1. **Design before code:** PRDs, milestones with pass/fail exit criteria, decision records ("chose X over Y because"). Evidence: the case studies.
2. **AI as a pair, not a pilot:** I plan and break down the work; agents implement inside guardrails I wrote (AGENTS.md, agent-guards: no secrets, no DB commands without approval, no commits to main). I review every diff and check library facts against current docs (Context7). Evidence: the TIZI case study + a post "How I work with coding agents without losing the plot".
3. **Verify, don't trust:** CI on every change (lint, typecheck, tests against a real Postgres), Sentry in production. Evidence: TIZI.
4. **Write it down:** docs live next to code, every project gets a write-up. Evidence: Writing.

Keep the tone of `profile-bank.md`'s AI rule: "AI guides and teaches. I plan, break down, and implement." Don't claim productivity numbers.

**What makes this portfolio stand out at an early-career level** (instead of matching Enoch 1:1):
- 2 deep, honest case studies beat 8 shallow cards; the reasoning *is* the signal
- a public, working Java project (DepSight4J+) with a strong README and a live demo
- a visible, responsible AI workflow (the section above)
- a steady writing cadence, even if the posts are short
- craft: Lighthouse 100s, Neovim mode, link previews that work. The site is itself a project

**Blog** (adapted from "Blogs Page UI inspo", restyled into our cream/Habibi system):
- **`/writing` header:** a small eyebrow ("Writing"), a Habibi title ("Notes from the build"), a one-line subtitle, and an optional email subscribe (Resend audience, later).
- **List:** single column, one row per post:
  - 16:10 cover on the left (illustration or diagram, not stock photos)
  - on the right: tag eyebrow, title, two-line excerpt, then date · reading time
  - a linked project shows as a small chip
- **Below the list:** pagination, then a "Latest posts" grid of 3 cards with tag chips.
- **No author avatar:** I'm the only author, so the space goes to the reading time and the project chip.
- **Article page:**
  - prose width 68ch, TOC, Shiki code blocks, Mermaid
  - prev/next, related project
  - ends with a "Book a call / say hi" CTA
- **Project pages** reuse the row pattern for their build log.

## 6. Content model (Nuxt Content collections, Zod schemas)

- **`projects`** (`content/work/*.md`):
  - frontmatter: `title, summary, status (shipped|in-progress|private), role, period, stack[], repo?, live?, cover, featured, order`
  - body template: Problem, My role, Architecture (Mermaid), Key decisions ("chose X over Y because"), Trade-offs, Outcome, Lessons, What's next
  - private work gets a confidentiality note
- **`posts`** (`content/writing/*.md`):
  - `title, description, date, updated?, tags[], project?, cover?, draft`
  - `project` links the post into that project's build log, which turns posts into project documentation
- **Data (YAML):** `experience`, `education`, `certifications`, `skills`, `profile`. One source feeds home, `/resume`, JSON-LD and Neovim mode.
- **MDC components:** `::callout`, `::figure`, `::mermaid`, `::decision`, `::tech-stack`.
- **Media:** Studio uploads to `public/media/<collection>/<slug>/`, optimised by @nuxt/image.

**Launch content:**
- **Case studies:** DepSight4J+ (flagship) and TIZI (private, no user claims).
- **First posts:**
  - "Why I moved DepSight from OSS Index to OSV.dev"
  - "Reactive Spring for people who think in MVC"
- **Later:** Psyllabus and Courigistics case studies, the Luhn admission numbers post, reviewing AI-written code, my Neovim + tmux setup, a homelab on Coolify.

Sources for all of these are in the Obsidian vault.

**Copy rules** (from `~/job-hunt/profile-bank.md`):
- first person, short, warm
- **no em dashes**
- no "3+ years", "extensive", "passion" or "proven"
- don't claim users for TIZI or Psyllabus
- "about a year of real product work across three products"

**Before publishing anything from Obsidian**, strip:
- `claude.ai/chat` links
- any secret

**Rotate the keys in `Tizi/EVS.md`.**

## 7. Skills section

Grouped the way the current site, the CV and Enoch's `stack.toml` do it: labelled rows of chips, not a cloud of logos.

| Group | Items |
|---|---|
| Languages | Java ⓘ, Kotlin ⓘ, TypeScript ⓘ, SQL ⓘ(postgresql) |
| Backend | Spring Boot ⓘ(spring), Spring Security, Hibernate/JPA ⓘ, REST, Node.js ⓘ |
| Data | PostgreSQL ⓘ, PostGIS, Neon, Redis ⓘ, Flyway ⓘ, Drizzle, Supabase ⓘ |
| Architecture & payments | Multi-tenancy, RBAC, transactional outbox, background jobs (pg-boss, RabbitMQ ⓘ), webhook idempotency, Paystack ⓘ(custom svg) |
| Frontend | Nuxt ⓘ, Vue ⓘ, Vite ⓘ, Tailwind CSS |
| Infrastructure & observability | Docker ⓘ, Linux ⓘ, Coolify, Cloudflare R2 ⓘ(cloudflare), GitHub Actions ⓘ, Git ⓘ, Sentry ⓘ, Grafana ⓘ, Prometheus ⓘ |
| Testing & tools | JUnit ⓘ, Mockito, Vitest ⓘ, Maven ⓘ, MapStruct, SpringDoc, Neovim ⓘ, IntelliJ |

ⓘ = chip gets a devicon (or custom) logo. Everything else is text-only.

**Display: grouped chips with an optional 16px logo.** This is the clean way to mix logos with logo-less skills:
- One labelled row per group (label on the left, chips wrapping on the right), in the Paper chip style.
- A chip whose item has a devicon gets a 16px icon before the text; a chip without one (REST, RBAC, outbox, Multi-tenancy, MapStruct, SpringDoc) is text only. Every chip has the same height and padding, so mixed rows still look uniform.
- Use the **small, non-wordmark** variants in chips (wordmarks are unreadable at 16px). Keep the wordmark variants for case-study stack headers.
- No separate logo wall, so nothing appears twice.
- Icons can be greyscale at rest and coloured on hover if the coloured chips feel busy; decide visually in M2.

**Icon source:** the artwork is devicon, available two ways:
- **In the app:** `@iconify-json/devicon` through @nuxt/icon (`i-devicon-spring`). Same artwork, inlined and bundled, so there are no CDN requests (better for CSP and Lighthouse than hot-linking jsdelivr `@latest`).
- **Reference copies + custom logos:** `~/Salano/Me/Assets/Programming_Languages/`. All 26 were downloaded 2026-12-05, plus `paystack.svg`, which has no devicon.
- **SQL:** shown with the PostgreSQL logo.
- **Supabase:** listed under Data as "Supabase (TIZI v1, migrated to Neon)".
- **Honesty:** a small "Strong / Working / Learning" legend matching profile-bank levels.
- **Corrections from the scans:**
  - Tizi uses no Supabase/RLS and no Playwright
  - DepSight CVE data comes from OSV.dev (update the résumé)

## 8. Brand assets

- **Logo (done 2026-12-05):** an ink tile with a monoline "s" and an underscore cursor (`s_`, a shell prompt), plus a "salano" wordmark in Geist SemiBold converted to outlines. Files and usage: `Me/Assets/Logo/README.md`.
  - One master SVG produces the favicon (SVG, ICO 32, apple-touch 180), the OG card and the nav mark.
  - In Neovim mode it becomes the ASCII "SALANO" header.
- **Illustrations: done (2026-12-05).** Blush avatars of me are in `~/Salano/Me/Assets/Illustrations/`:
  - `Open Peeps - Bust_of_me.png`: the most accurate likeness. **Home hero** (decided 2026-12-05); also the OG card and 404 page. It's the LCP image, so serve it as AVIF with a fixed width/height and preload it.
  - `Me_on_desk.png`: spare (e.g. empty "Writing" state).
  - `Me_Default.png` (standing with laptop): spare, but it's a different Blush collection, so don't show it next to the hero.
  - `Brazuca - Standing(me).png`: spare.

  They come from different Blush collections, so the styles differ. Pick **one** collection for anything shown side by side, or use only one illustration per page. The PNGs are served as AVIF through @nuxt/image.
- *(Superseded: original Wavy Buddies notes kept below for reference.)*
- **Illustration: Blush, Wavy Buddies collection.**
  - **Licence (blush.design/license):** the free plan allows commercial use and needs no attribution.
  - **Free plan limits:** PNG only, 5 saved designs. SVG export needs Pro.
  - **Plan:** in the Blush editor, customise a character to match my reference photos (`Me/brand/photos/`): dark skin, short dark curly hair, short beard, red plaid flannel over a white tee. Pose: sitting with a ThinkPad (black laptop). Export:
    1. a hero scene (me on the ThinkPad)
    2. a closing scene (waving / high-five)
    3. an empty-state "writing" scene
  - **Format:** if only PNG, export the largest size and serve it as AVIF through @nuxt/image. Or take one month of Pro, download all the SVGs, then cancel. SVG is lighter and can be recoloured to the `--color-accent` token.
- **Why not Recraft (free):** free-plan images are public, **owned by Recraft** and **not licensed for commercial use**, and upgrading later doesn't change earlier images. That isn't suitable for a professional site. Only use Recraft on a paid month.
- **Photo:** `Me/brand/photos/` (more to come). Square crop for the rail, AVIF, preloaded as the LCP image.

## 9. Analytics: Umami, not Coolify

Coolify has no web-analytics feature of its own. It offers Umami (and GoatCounter) as one-click services that run on the same box. Umami:
- is cookieless, so no consent banner
- has a script under 2 KB, loaded with `defer`, so Lighthouse isn't affected
- comes with its own Postgres, provisioned by Coolify

Set it up on `stats.sirlano.com` and proxy the script through our domain (`/stats/script.js`) so ad-blockers don't drop it. Change the default admin password straight away. Google Search Console and Bing Webmaster provide the search side.

## 10. Neovim mode (Tokyo Night)

Matches the reference screenshots (LazyVim dashboard, Explorer, terminal split).

- **Toggle:** in the top bar. The mode is stored in a cookie so the server renders it with no flash; `?mode=nvim` makes it shareable. Same content collections and real HTML (good for SEO); the code is lazy-loaded so clean-mode Lighthouse is unaffected.
- **Window chrome:** title "salano@sirlano: ~"; a bufferline at the bottom (`1 home  2 work  3 writing  4 terminal`) like the tmux bar; a lualine statusline (mode pill `NORMAL`/`TERMINAL` in teal, branch `main`, file path, `Top`/%, clock).
- **Dashboard:**
  - ASCII **SALANO** in the blocky LazyVim style (`--nv-blue`), with the "z z Z" sleep easter egg
  - menu rows with icon, label and an orange key: `f` Find (fuzzy palette), `w` Work, `p` Writing, `c` CV, `b` Book a call, `t` Terminal, `q` Quit to clean mode
  - footer "⚡ sirlano.com loaded 4/4 projects in 13.37ms" in magenta
- **Buffer:** the CV/home as scrollable rendered markdown, with line numbers and cursorline.
- **Explorer (`<leader>e`):** a bordered "Explorer" panel with a filter box and count (`29/29`), and a tree `salano/ about/ work/ writing/ contact.md resume.md AGENTS.md → README.md` with coloured file icons. Folders collapse; items link to routes and sections.
- **Terminal (`<leader>ft`):**
  - **Layout:** a bottom split as in screenshot 2. Prompt `salano@sirlano:~$` with the user in green and the path in blue/cyan.
  - **On open:** a fastfetch-style card plus the Spring Boot banner and boot logs from the current site ("Application started in 1.337s").
  - **Commands:** `help whoami ls cat open projects skills contact book theme sudo hire-me clear exit`. No xterm.js; a small custom component.
- **Keys** (leader = Space, VueUse `onKeyStroke`/`useMagicKeys`):
  - `<leader>e` explorer, `<leader>ft` terminal, `<leader>ff` find
  - pausing after leader opens a **which-key** popup
  - `j/k gg/G Ctrl-d/u`, `]]/[[` sections, `/` search
  - `:q` clean mode, `:e work`, `:help`, `Esc`
  - keys are ignored while typing in inputs; touch devices can tap everything; a "press space for keys" hint
- **Transition:** the View Transitions API with a left-to-right wave (`clip-path` from an SVG wave path, 700ms) revealing Tokyo Night, reversed on the way back. Reduced motion gets a 150ms crossfade; browsers without the API switch instantly.

## 11. SEO, link previews, AI

- **Link previews (Open Graph cards):**
  - per-page 1200×630 images with nuxt-og-image (logo, title, type label)
  - absolute `https://sirlano.com/...` URLs, `og:image:width/height/alt`, `twitter:card=summary_large_image`
  - images under ~300 KB for WhatsApp
  - test with LinkedIn Post Inspector, Facebook Sharing Debugger (refreshes WhatsApp too) and opengraph.xyz
- **Search basics:** prerendered HTML; canonical apex `sirlano.com` (fix `www` TLS + 301); remove `maximum-scale`; sitemap with `lastmod`; RSS with autodiscovery.
- **JSON-LD:** Person + ProfilePage (`sameAs` GitHub, LinkedIn, X), BlogPosting, CreativeWork for case studies, BreadcrumbList.
- **Search Console + Bing Webmaster + IndexNow.** Bing also powers ChatGPT search and DuckDuckGo.
- **Bots are four groups:**
  1. **Search crawlers** (Googlebot, Bingbot): allow.
  2. **AI search/answer agents** (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot/Claude-User): allow. They're how assistants find and cite me.
  3. **AI training crawlers** (GPTBot, ClaudeBot, CCBot, Google-Extended): allow, which helps models "know" me. Blocking them is one line in `robots.txt`.
  4. **Abusive bots** (spam, scrapers, credential stuffers): they ignore `robots.txt`, so stop them with Cloudflare WAF, Turnstile and rate limits.

  Keep Cloudflare's **"Block AI bots" off**.
- **AI files:** `llms.txt`, `llms-full.txt`, raw markdown per article (`/writing/x.md`), plain-HTML `/resume`.
- **Off-site:**
  - GitHub profile README → sirlano.com; pin DepSight4J+
  - LinkedIn Featured
  - cross-post to dev.to/Hashnode with `canonical_url`
  - use the same one-liner everywhere

## 12. Security

- **nuxt-security headers:**
  - CSP allows only: cal.com (frame/script), Turnstile, Umami via our proxy
  - HSTS; `referrer-policy: strict-origin-when-cross-origin`; tight `permissions-policy`
- **Contact form:**
  - shared Zod schema (`UForm` + `readValidatedBody`)
  - **HTML-escaped email** (the current one injects raw HTML)
  - honeypot + Turnstile + rate limit
  - same-origin
  - retires `api.sirlano.com` and its open CORS
- **Studio:** Google moderators allowlist (my email only), a fine-grained GitHub token for this repo only (contents read/write), `/_studio` noindex.
- **Secrets:** Tizi's `developmentSecret()` + runtime `NUXT_*` pattern; `.env.example` committed with blank values; Coolify variables set to runtime-only; no secrets in `NUXT_PUBLIC_*`.
- **Dependencies:** Renovate or Dependabot.
- **Cloudflare:** WAF managed rules, a rate rule on `/api/contact`, DNSSEC at Porkbun.

## 13. Performance budget

- Prerender content routes.
- Cal.com through a click/visibility facade.
- Umami loaded with `defer`.
- Self-hosted font subsets; preload Habibi + Geist 400 only.
- AVIF LCP image, preloaded.
- Immutable `/_nuxt` cache; Neovim mode code-split.
- **Targets:** LCP < 1.8s on 4G, CLS < 0.05, INP < 100ms, home JS < 90 KB gzip.

## 14. Conventions (adapted from Tizi; trimmed copies go in `docs/conventions/`)

- **TypeScript:** strict; `unknown` until Zod validates; no `any`/`as`/`!` without a reason comment; `import type`; unions instead of `enum`.
- **Vue:** `<script setup lang="ts">`, typed props, `useState` (not module refs), `useAsyncData` with keys, `useRuntimeConfig` only, `NuxtLink`, `createError` + `error.vue`.
- **CSS:** tokens only, mobile-first, `:focus-visible`, reduced motion, animate only transform/opacity, WCAG 2.2 AA.
- **Files reused from `~/Code/Work/Tizi_workspace/Tizi/`:** `nuxt.config.ts` patterns (`developmentSecret`, `security`, `fonts`, icon bundling), `eslint.config.mjs`, the `Dockerfile` (bumped to node 26) + healthcheck, `.editorconfig`, the `AGENTS.md` + `agent-guards.md` style, the email sender (`server/utils/email.ts`).
- **Not used:** Drizzle, BetterAuth, storage drivers, pg-boss, the big test suites.

## 15. CI/CD (light)

- **Branches:** feature branches → PR into `staging` → PR `staging` → `main`. Nothing is committed to `staging` or `main` directly.
- **GitHub Actions on PRs and on `staging`/`main`:** `pnpm install --frozen-lockfile`, then `lint`, `typecheck`, `test` (a few unit tests), `build`.
- **Deploy:** Coolify's GitHub App auto-deploys `staging` to staging.sirlano.com and (from M7) `main` to sirlano.com. Or, to deploy only after green checks, turn off auto-deploy and call Coolify's deploy webhook as the last Actions step.
- **Studio commits** to `main` trigger the same pipeline, so publishing a post means build + deploy in about 2 minutes. Content then goes straight to production and `staging` falls behind; decide in M3 whether to merge `main` back into `staging` after publishing or point Studio at `staging`.
- **Lighthouse:** run Lighthouse CI or PageSpeed Insights manually at milestone sign-off; no CI gate needed.

## 16. Certifications 2027 (pick 2–3; track in `~/Salano/Me/profile/certifications-2027.md`)

1. Oracle Java SE 21 Developer Professional (1Z0-830)
2. Spring Certified Professional (Broadcom)
3. AWS Certified Developer or Solutions Architect – Associate
4. (optional) CKAD

## 17. Open questions (in `~/Salano/Me/profile/open-questions.md`)

All answered 2026-12-05 (see `open-questions.md` and `profile.md`): Psyllabus is Axiss CTO experience (Jan to May 2026); SportPesa not listed; TIZI Sep 2026 to present; Courigistics Java 21 + Spring Boot 3.5.6; AfyaRekod Jul to Dec 2022; hello@sirlano.com; no diploma; English + Kiswahili; clean mode has no colour accent. Cal.com: `cal.com/stephen-salano/30min`. More photos to come.

## 18. Verification

- **Checks:** `pnpm lint && pnpm typecheck && pnpm test && pnpm build`.
- **Curl:**
  - every route returns 200 with title, canonical and absolute `og:image`
  - `curl -A Googlebot` and `curl -A OAI-SearchBot` return full HTML
  - `/llms.txt` resolves
- **Previews:** paste the URL into WhatsApp, X, LinkedIn and Slack.
- **Rich Results Test.**
- **Lighthouse (PageSpeed Insights):** `/`, a case study, a post, `/contact`, in both modes.
- **Manual:** keyboard-only pass in both modes; publish a test post with an image from `/_studio`.
