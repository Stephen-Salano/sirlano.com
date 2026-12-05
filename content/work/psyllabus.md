---
title: Psyllabus
caseStudy: false
draft: false
featured: true
highlights:
  - I built the entire backend, about 20 domain modules from tenancy and auth to grading, payments and messaging.
  - Schools onboard staff, students and guardians in bulk from CSV, processed in the background over RabbitMQ with retries.
  - Subscription plans unlock features per school, and an audit log records every change for the Kenya Data Protection Act.
  - I set up the monitoring too, with Prometheus, Grafana and Loki dashboards and Sentry for errors.
order: 4
period: Jan to May 2026
role: CTO & lead engineer, built the backend
stack:
  - Java 21
  - Spring Boot 3.5
  - PostgreSQL
  - Redis
  - RabbitMQ
  - Flyway
  - Prometheus
  - Grafana
  - Sentry
status: shipped
summary: A multi-tenant school management SaaS for Kenyan schools. Each school is its own tenant, with academics, CBC grading, attendance, fees and parent messaging.
visibility: private
---
