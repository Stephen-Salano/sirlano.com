# sirlano.com v2: Milestones

Each milestone passes or fails as a whole. Don't start the next one until the "Done when" line is true.
The 20% rule applies here too: finishing the last 20% *is* the milestone.

## M0: Foundations (no code)
- [x] Create `~/Salano/{Me,portfolio}` (2026-12-05)
- [x] Plan + tokens (`docs/redesign-plan.md`, `docs/design/tokens.css`)
- [x] Answer `~/Salano/Me/profile/open-questions.md`, then write `Me/profile/profile.md` (2026-12-05)
- [x] Logo SVG (mark + wordmark) in `Me/Assets/Logo/`: `s_` mark + Geist SemiBold wordmark, outlined (2026-12-05)
- [x] Blush illustrations of me → `Me/Assets/Illustrations/` (2026-12-05)
- [x] Company logos (TIZI, AfyaRekod, Paystack) + devicon SVGs → `Me/Assets/` (2026-12-05)
- [x] Tmuxinator config `~/.config/tmuxinator/portfolio.yml` (2026-12-05)
- [x] Final photo cropped square → `Me/Assets/Photos/profile-square.jpg` (2026-12-05)
- [x] Verify `--color-accent`: not in the Paper frames, so no colour accent; accent = ink (2026-12-05)
- [x] Cal.com event slug: `cal.com/stephen-salano/30min` (2026-12-05). Free plan, so no brand colours in Cal.com; try embed theming in M4

**Done when:** all assets are in `Me/Assets/` and every open question has an answer.

## M1: Scaffold + deploy pipeline
- [x] `pnpm create nuxt@latest` (Nuxt 4.7.x) in `~/Salano/portfolio`, Node 26, pnpm
- [x] Modules: @nuxt/ui, @nuxt/content, nuxt-studio, @nuxt/image, @nuxt/fonts, @nuxt/icon, @nuxtjs/seo, nuxt-security, nuxt-llms (check each on its official docs first)
- [x] AGENTS.md + CLAUDE.md symlink, ESLint (Tizi style), `.editorconfig`, `.env.example`
- [x] Dockerfile (`node:26-slim`, multi-stage, healthcheck); GitHub repo; Actions: lint → typecheck → build (PR #1, 2026-12-05)
- [ ] Coolify app on staging.sirlano.com, auto-deploy from the `staging` branch

**Done when:** merging into `staging` deploys a "hello" page over HTTPS on staging, and CI is green.

## M2: Clean UI
- [x] Tokens in `main.css` `@theme`, fonts self-hosted (PR, 2026-12-05)
- [x] Rail, header + mode-toggle placeholder, hero, About, Selected work, Experience (the "Proper" look), Education, Certifications, Skills (grouped + icons), Languages, Latest writing, Let's connect. Hybrid V1/V2 look; Languages is a line in About; Latest writing waits for the first post (M3); How I work added
- [x] Mobile layout, dark variant

**Done when:** desktop and mobile match the Paper frames, there are no axe errors, and Lighthouse shows 100s on staging.

## M3: Content + Studio
Decided 2026-12-05: build the plan's v1 set only (/about, /now, /uses, tag pages and the /work index wait); Studio commits to
`staging` until M7, then `main`; I draft case studies and posts as `draft: true`, Stephen rewrites them before they go live;
Mermaid renders to SVG at build (no diagram JavaScript in the browser).
- [ ] Collections + Zod schemas; `/work/[slug]`, `/writing` (blog layout), `/writing/[slug]`, `/resume` (HTML), `/rss.xml`
- [ ] MDC components: callout, figure, mermaid (SVG drawn on the server and prerendered; markdown keeps the plain fence so Studio round-trips it), decision, tech-stack
- [ ] Studio: Google OAuth (my email only), fine-grained GitHub token, media uploads, commits to `staging`
- [ ] Content: DepSight4J+ and TIZI case studies, 2 posts (drafted, then rewritten by me)

**Done when:** I publish a post with an image from `/_studio` and it's live after the auto-deploy.

## M4: Contact + booking
- [ ] `/api/contact`: Zod, escaped HTML, honeypot, Turnstile, rate limit, Resend SMTP
- [ ] Cal.com facade on `/contact` + the "Book a call" card

**Done when:** a real message reaches my inbox, the spam paths are rejected, and a test booking works.

## M5: SEO + AI + analytics
Note from M3: @nuxt/content's raw markdown route (`/raw/<path>.md`) returned 404 in 3.17, so `llms.contentRawMarkdown` is off. Recheck on upgrade, or serve `/writing/<slug>.md` ourselves.
- [ ] OG images, JSON-LD, sitemap, robots policy, RSS, llms.txt / llms-full.txt, markdown per post
- [ ] Umami on Coolify (`stats.sirlano.com`), proxied script

**Done when:** WhatsApp, X and LinkedIn show the logo card, Rich Results passes, and Umami records visits.

## M6: Neovim mode
- [ ] Toggle + cookie + wave transition
- [ ] Dashboard (ASCII SALANO), buffer view, Explorer, statusline, bufferline, which-key, terminal
- [ ] Unit tests: terminal command parser, keymap dispatcher

**Done when:** every keymap in `redesign-plan.md` §10 works, reduced motion is respected, and clean-mode Lighthouse is unchanged.

## M7: Launch
Note from M3: Studio adds about 260 KB (45 KB compressed) to every visitor's main JavaScript. Decide here whether production is built without Studio, with editing on staging only and content reaching `main` through the staging to main PR.
- [ ] DNS → Coolify behind Cloudflare; `www` → apex 301; old paths 301
- [ ] Retire `api.sirlano.com` + the old React build
- [ ] Search Console + Bing (sitemaps), IndexNow; update the GitHub/LinkedIn links

**Done when:** sirlano.com is live, every URL returns 200, and Search Console is verified.

## M8: Ongoing
- One post every 2 weeks
- Psyllabus + Courigistics case studies
- Keep `/now` current
- Certification badges as they're earned
- Optional: a newsletter (Resend audiences)
