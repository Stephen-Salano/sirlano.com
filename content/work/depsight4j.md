---
title: DepSight4J+
summary: Paste a pom.xml and see what you really ship, the full dependency graph with JAR sizes, known CVEs and version conflicts.
highlights:
  - Resolves transitive dependencies breadth-first, including parent BOM imports, with a depth cap and cycle detection.
  - Checks every dependency against OSV.dev in batches and maps findings from LOW to CRITICAL.
  - Estimates JAR sizes from Maven Central and flags version conflicts with nearest-wins rules.
status: in-progress
visibility: public
role: Solo, open source
period: 2026
stack: [Java 21, Spring Boot 4, PostgreSQL, Flyway, WebClient, MapStruct]
repo: https://github.com/Stephen-Salano/depsight-api
featured: true
caseStudy: true
draft: true
order: 2
---

<!-- DRAFT by Claude from the vault notes (M6, M7, PRD) and the repo README. Rewrite in your own words before setting draft: false. -->

## The problem

A Spring Boot `pom.xml` lists maybe twenty dependencies. What ships is hundreds: every library those twenty pull in, and every library those pull in. You can't see how big that tree is, which parts of it have known vulnerabilities, or where two branches ask for different versions of the same thing.

DepSight4J+ answers that. Paste a `pom.xml` and get the whole resolved tree back, with JAR sizes, CVEs and version conflicts on every node.

## My role

Solo and open source. I wrote the PRD, split it into milestones with pass/fail exit criteria, and built the API: parsing, resolution, enrichment, persistence and the error handling around three external services.

## Architecture

Resolution builds the tree. Enrichment decorates it. They're separate passes on purpose (see the decisions below).

```mermaid
graph LR
  P[pom.xml] --> X[Parse + parent BOM imports]
  X --> B[BFS resolution, depth cap 6]
  B --> F[Flatten + dedupe g:a:v]
  F --> J[JAR sizes, Maven Central HEAD]
  F --> O[CVEs, OSV.dev batch]
  J --> R[Result tree + conflicts]
  O --> R
```

Each level of the tree fetches POMs from Maven Central with WebClient, in parallel. A shared visited set stops the same `groupId:artifactId` being fetched twice, and a 15-second timeout bounds the whole analysis.

## Key decisions

::decision{chose="breadth-first resolution with a depth cap" over="unbounded recursion"}
<!-- TODO(Stephen): this reason is my inference from the code, not from your notes. Replace with your actual reason. -->
Maven's own rule for picking a version is "nearest wins", which is a breadth-first idea, and a cap of 6 levels keeps a pathological tree from running forever. Cycles are cut by the visited set.
::

::decision{chose="a separate enrichment pass" over="fetching sizes inside BFS"}
Adding a JAR size request to every node while resolving would double the fan-out at every level, against a timeout that a depth-6 tree already comes close to (about 6 seconds). Enrichment runs once on the flattened, deduplicated coordinates instead, and CVE lookups reuse the same seam.
::

::decision{chose="Maven Central HEAD requests" over="deps.dev"}
The size comes from `Content-Length` on the JAR URL: the same repository I already fetch POMs from, byte-accurate, and no new service with its own limits.
::

::decision{chose="OSV.dev" over="OSS Index"}
OSS Index started requiring auth, with a 500-credit monthly free tier and batches of 128. OSV.dev needs no key, has no credit limit and takes batches of 1,000. I wrote about the switch separately.
::

## Trade-offs

- **Two round trips for CVEs.** OSV's batch endpoint returns only vulnerability IDs, so details are a second call, made once per distinct ID rather than once per dependency.
- **No caching yet.** Every analysis starts from zero against Maven Central and OSV. Caching is Phase 2.
- **Conflicts use nearest-wins**, and same-depth ties fall back to a stable order. That's a Phase 1 simplification, and Maven's real tie-breaking is more involved.
- **Severity uses NVD's CVSS thresholds**, because OSV gives a score, not a label.

## Outcome

Phase 1 is complete: `pom.xml` parsing with parent BOM imports, transitive resolution, JAR sizes, batched CVE scanning with LOW to CRITICAL severity, and conflict detection, with request-level timeouts and errors that say which external source failed.

## Lessons

- **Missing JARs are normal, not errors.** BOMs and parent POMs have `packaging=pom` and no JAR at all. A 404 on a size lookup means "no size", not a 502.
- **Decide the response shape early.** I kept the resolver's tree type topology-only and built the API response in a separate type, so each milestone could add fields without touching resolution.

## What's next

<!-- TODO(Stephen): confirm order and timing. -->

- Caching, so repeated analyses of the same coordinates skip the network.
- Single-dependency search and an analytics dashboard.
- A TypeScript MCP server, so an AI assistant can ask DepSight about a project's dependencies.
