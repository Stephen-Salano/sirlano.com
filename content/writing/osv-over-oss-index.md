---
title: Why I moved DepSight from OSS Index to OSV.dev
date: '2026-12-05'
description: OSS Index started requiring auth and capped the free tier. OSV.dev didn't, but its batch API returns only IDs. Here's the trade and how I made it cheap.
draft: true
project: depsight4j
tags:
  - DepSight4J+
  - Java
  - Security
---

DepSight4J+ takes a `pom.xml`, resolves every transitive dependency, and tells you which ones have known vulnerabilities. The plan said the CVE data would come from Sonatype's OSS Index. By the time I got to that milestone, it came from OSV.dev instead.

## What changed

While I was planning the JAR size milestone, I looked at OSS Index again. It now required authentication, and the free tier was 500 credits a month. For a tool where one analysis can touch hundreds of dependencies, a few analyses would use it up.

|                | OSS Index                  | OSV.dev                |
| -------------- | -------------------------- | ---------------------- |
| Auth           | Required                   | None                   |
| Free tier      | 500 credits a month        | No credit limit        |
| Batch size     | 128                        | 1,000                  |
| Batch response | Full vulnerability details | Vulnerability IDs only |

OSV.dev wins on cost and batch size. The catch is the last row.

## The catch: IDs only

OSV's batch endpoint (`POST /v1/querybatch`) tells you *which* vulnerabilities affect each package, but only as IDs. Severity and summary need a second call, `GET /v1/vulns/{id}`.

The naive version makes that second call once per vulnerable dependency. That's wasteful, because the same vulnerability often shows up against several artifacts in one tree. So the second pass collects the **distinct** IDs across the whole response and fetches each one once.

```mermaid
sequenceDiagram
  participant E as Enricher
  participant O as OSV.dev
  E->>O: POST /v1/querybatch (up to 1,000 coordinates)
  O-->>E: vuln IDs per coordinate, in request order
  E->>E: collect distinct IDs
  loop each distinct ID
    E->>O: GET /v1/vulns/{id}
    O-->>E: severity, summary, aliases
  end
  E->>E: attach to every dependency that had the ID
```

In practice the number of distinct CVEs in a tree is much smaller than the number of dependencies, so the extra round trip is cheap.

## Details worth knowing

- **Results come back by position, not by name.** The batch response is a list matched to the order of the request. Keep the request list and zip them together.
- **The CVE number isn't a top-level field.** OSV's own ID is often a GHSA ID; the CVE lives in `aliases`.
- **OSV gives a CVSS score, not a label.** I map scores to LOW, MEDIUM, HIGH and CRITICAL with the standard NVD thresholds, and anything missing or unparseable goes to UNKNOWN instead of throwing.
- **One bad lookup must not sink the analysis.** Each batch and detail call has its own `onErrorResume`: a failed or rate-limited lookup is logged and treated as "no data" for that item.

## What I gave up

Two network round trips instead of one, and severity buckets that are my mapping rather than OSV's. There's no caching yet either, so every analysis queries OSV from zero. That's next.

If you're picking a vulnerability source for a side project today, start with OSV.dev. No key, generous batches, and the second round trip is a small price.
