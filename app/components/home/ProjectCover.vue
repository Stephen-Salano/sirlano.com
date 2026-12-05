<script setup lang="ts">
// Cover art drawn from each project itself (its logo, a dependency tree, its service map, a tracking map), never
// stock mockups. Real screenshots and diagrams replace these when the case studies land (M3).
defineProps<{ slug: string, title: string }>()
</script>

<template>
  <div class="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-elevated" aria-hidden="true">
    <AppImg
      v-if="slug === 'tizi'"
      src="/images/logos/tizi.png"
      alt=""
      :width="480"
      :height="300"
      class="size-full object-cover"
    />

    <pre
      v-else-if="slug === 'depsight4j'"
      class="font-mono text-[10.5px] leading-5 text-toned sm:text-[11px]"
    ><span class="text-highlighted">pom.xml</span>
├─ spring-boot-starter-web
│  ├─ spring-webmvc
│  └─ transitive-dep-a  <span class="cve text-highlighted">● CVE</span>
├─ spring-boot-starter-data-jpa
│  └─ hibernate-core
└─ transitive-dep-b     <span class="text-highlighted">▲ conflict</span></pre>

    <pre
      v-else-if="slug === 'psyllabus'"
      class="font-mono text-[10.5px] leading-5 text-toned sm:text-[11px]"
    ><span class="text-highlighted">school-a</span>.&lt;host&gt;  <span class="text-dimmed">→ tenant</span>
├─ auth ─ tenant filter ─ RBAC
├─ grading      CBC  EE1 … BE2
├─ onboarding   CSV → <span class="text-highlighted">RabbitMQ</span>
├─ fees         invoices, payments
└─ metrics      → Prometheus → <span class="text-highlighted">Grafana</span></pre>

    <svg
      v-else-if="slug === 'courigistics'"
      viewBox="0 0 320 200"
      class="size-full text-(--ui-border-accented)"
      fill="none"
    >
      <!-- Streets -->
      <g stroke="currentColor" stroke-width="1">
        <path d="M0 50H320M0 110H320M0 165H320M60 0V200M150 0V200M240 0V200" />
      </g>
      <!-- Depot coverage (ST_DWithin) -->
      <circle
cx="150"
cy="110"
r="70"
stroke="var(--ui-text-dimmed)"
stroke-dasharray="3 4" />
      <rect
x="144"
y="104"
width="12"
height="12"
fill="var(--ui-text-highlighted)" />
      <!-- Route: pickup → drop-off -->
      <path
d="M60 50H150V110H240V165"
stroke="var(--ui-text-highlighted)"
stroke-width="2"
stroke-dasharray="6 5" />
      <circle
cx="60"
cy="50"
r="5"
fill="var(--ui-bg)"
stroke="var(--ui-text-highlighted)"
stroke-width="2" />
      <circle
cx="240"
cy="165"
r="5"
fill="var(--ui-text-highlighted)" />
      <!-- Idle couriers -->
      <circle
cx="240"
cy="50"
r="3.5"
fill="var(--ui-text-dimmed)" />
      <circle
cx="60"
cy="165"
r="3.5"
fill="var(--ui-text-dimmed)" />
      <!-- The courier on the job: moves along the route (static under reduced motion) -->
      <g class="courier-moving">
        <circle r="6" fill="var(--splash)">
          <animateMotion dur="7s" repeatCount="indefinite" path="M60 50H150V110H240V165" />
        </circle>
      </g>
      <circle
class="courier-static"
cx="150"
cy="80"
r="6"
fill="var(--splash)" />
    </svg>

    <span v-else class="font-display text-display text-dimmed">{{ title }}</span>
  </div>
</template>

<style scoped>
.courier-static {
  display: none;
}

.cve {
  animation: blink 2.4s steps(1) infinite;
}

@keyframes blink {
  50% {
    opacity: 0.35;
  }
}

@media (prefers-reduced-motion: reduce) {
  .courier-moving {
    display: none;
  }

  .courier-static {
    display: inline;
  }

  .cve {
    animation: none;
  }
}
</style>
