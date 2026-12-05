<script setup lang="ts">
import type { ExperienceCollectionItem } from '@nuxt/content'

defineProps<{ items: ExperienceCollectionItem[] }>()
</script>

<template>
  <ol class="divide-y divide-default overflow-hidden rounded-lg bg-elevated">
    <li v-for="job in items" :key="job.company" class="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 p-5">
      <div class="size-10 overflow-hidden rounded-lg bg-default">
        <AppImg
          v-if="job.logo && !job.logo.endsWith('.svg')"
          :src="job.logo"
          :alt="`${job.company} logo`"
          :width="40"
          :height="40"
          class="size-10 object-contain"
        />
        <img
          v-else-if="job.logo"
          :src="job.logo"
          :alt="`${job.company} logo`"
          width="40"
          height="40"
          loading="lazy"
          class="size-10 object-contain"
        >
        <span v-else class="flex size-10 items-center justify-center bg-inverted font-display text-h3 text-inverted" aria-hidden="true">{{ job.monogram }}</span>
      </div>
      <div class="min-w-0">
        <div class="flex flex-col gap-x-4 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 class="font-display text-h3 text-highlighted">
            {{ job.role }}
          </h3>
          <p class="shrink-0 font-mono text-label text-dimmed">
            {{ dateRange(job.start, job.end) }}
          </p>
        </div>
        <p class="text-small text-muted">
          {{ job.company }} · {{ job.location }}
        </p>
        <p class="mt-3 text-small text-toned">
          {{ job.summary }}
        </p>
        <ul v-if="job.highlights.length" class="mt-2 list-disc space-y-1 ps-5 text-small text-toned marker:text-dimmed">
          <li v-for="line in job.highlights" :key="line">
            {{ line }}
          </li>
        </ul>
        <ul class="mt-3 flex flex-wrap gap-1.5" aria-label="Stack">
          <li v-for="item in job.stack" :key="item" class="rounded-sm bg-default px-2 py-0.5 text-label text-toned">
            {{ item }}
          </li>
        </ul>
      </div>
    </li>
  </ol>
</template>
