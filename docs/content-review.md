# Drafts to review before publishing

Claude drafted these in M3 from the vault notes and the repos. Rewrite each in your own words, then set `draft: false`.
Notes live here, not in the markdown: Studio drops HTML comments, and a comment in a content file makes Studio report a
conflict with GitHub.

## content/work/depsight4j.md
Source: vault notes (M6 JAR size enrichment, M7 OSV.dev, PRD) and the repo README.
- [ ] Key decisions, "breadth-first resolution with a depth cap": the reason given is inferred from the code, not from
      your notes. Replace it with your actual reason.
- [ ] What's next: confirm the order and timing.

## content/work/tizi.md
Source: TIZI repo docs (PRODUCT, architecture, payments, background jobs). The codebase is confidential: keep it at the
level of architecture and decisions, with no table names, schema or code.
- [ ] Key decisions, "one Nuxt application": confirm the reason in your words.
- [ ] Lessons: write them. Candidates from the docs: confirming with Paystack before writing; moving off Supabase to
      self-hosted auth on plain Postgres.
- [ ] What's next: what you're happy to say publicly, from the roadmap.

## content/writing/osv-over-oss-index.md
Source: your M7 note, "CVE Enrichment via OSV.dev".
- [ ] Rewrite in your own words.

## content/writing/reactive-spring-for-mvc-people.md
Source: your "Reactive Spring Basics" note, plus DepSight's BfsResolver and AnalysisOrchestrator.
- [ ] "Things that tripped me up": add your own. The current points are suggestions from the code.
