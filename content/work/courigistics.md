---
title: Courigistics
summary: A courier platform that offers deliveries to nearby couriers and shows them moving live on a map. My graduation project.
highlights:
  - PostGIS finds couriers in range of a pickup and checks which depot covers an address, with a haversine fallback.
  - Couriers stream their location over WebSockets (STOMP). A driver simulator moves them along routes, so a demo shows real tracking.
  - It covers the hard paths too, depot pickup, return to sender and scheduled re-delivery.
status: completed
visibility: private
role: Solo
stack: [Java 21, Spring Boot 3.5, PostgreSQL, PostGIS, WebSockets, JWT, React]
featured: true
order: 4
---
