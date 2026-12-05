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
order: 2
---
