<script setup lang="ts">
// Cover art for a featured project: drawn from the project itself (a dependency tree, a logo), never stock mockups.
// Real screenshots and diagrams replace these when the case studies land (M3).
defineProps<{ slug: string, title: string }>()
</script>

<template>
  <div class="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-lg bg-elevated" aria-hidden="true">
    <pre
      v-if="slug === 'depsight4j'"
      class="font-mono text-[11px] leading-5 text-toned sm:text-xs sm:leading-5"
    ><span class="text-highlighted">pom.xml</span>
├─ spring-boot-starter-web
│  ├─ spring-webmvc
│  └─ transitive-dep-a  <span class="text-highlighted">● CVE</span>
├─ spring-boot-starter-data-jpa
│  └─ hibernate-core
└─ transitive-dep-b     <span class="text-highlighted">▲ conflict</span></pre>
    <AppImg
      v-else-if="slug === 'tizi'"
      src="/images/logos/tizi.png"
      alt=""
      :width="96"
      :height="96"
      class="size-24 rounded-2xl"
    />
    <span v-else class="font-display text-display text-dimmed">{{ title }}</span>
  </div>
</template>
