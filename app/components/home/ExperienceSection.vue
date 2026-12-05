<script setup lang="ts">
import type { ExperienceCollectionItem } from '@nuxt/content'

// The Paper "Proper Experience" look: a square logo, and under it a thin line that runs down beside the details.
defineProps<{ items: ExperienceCollectionItem[] }>()
</script>

<template>
  <ol class="flex flex-col">
    <li v-for="(job, index) in items" :key="job.company" class="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4">
      <div class="size-10 overflow-hidden" :class="{ 'bg-cream p-1': job.logoOnLight }">
        <AppImg
          v-if="job.logo && !job.logo.endsWith('.svg')"
          :src="job.logo"
          :alt="`${job.company} logo`"
          :width="40"
          :height="40"
          class="size-10 object-cover"
        />
        <img
          v-else-if="job.logo"
          :src="job.logo"
          :alt="`${job.company} logo`"
          width="40"
          height="40"
          loading="lazy"
          class="size-full object-contain"
        >
        <span v-else class="flex size-10 items-center justify-center bg-inverted font-display text-h3 text-inverted" aria-hidden="true">{{ job.monogram }}</span>
      </div>

      <div class="min-w-0">
        <div class="flex flex-col gap-x-4 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 class="font-display text-h3 text-highlighted">
            {{ job.role }}
          </h3>
          <p class="shrink-0 text-small text-muted tabular-nums">
            {{ dateRange(job.start, job.end) }}
          </p>
        </div>
        <p class="text-small text-muted">
          {{ job.company }} <span aria-hidden="true">·</span> {{ job.location }}
        </p>
      </div>

      <!-- The line joins one job to the next, so the last one has none. -->
      <div class="flex justify-center pt-4 pb-2" aria-hidden="true">
        <span v-if="index < items.length - 1" class="w-px bg-(--ui-border-accented)" />
      </div>
      <div class="min-w-0 pt-4" :class="index < items.length - 1 ? 'pb-12' : ''">
        <p class="max-w-prose text-small text-toned">
          {{ job.summary }}
        </p>
        <ul v-if="job.highlights.length" class="mt-3 flex flex-col gap-1.5 text-small text-toned">
          <li v-for="line in job.highlights" :key="line" class="relative ps-4 before:absolute before:top-[0.6em] before:left-0 before:size-1 before:bg-(--ui-text-dimmed) before:content-['']">
            {{ line }}
          </li>
        </ul>
        <ul v-if="job.stack.length" class="mt-4 flex flex-wrap gap-1.5" aria-label="Stack">
          <li v-for="item in job.stack" :key="item" class="border border-default px-2 py-0.5 font-mono text-label text-toned">
            {{ item }}
          </li>
        </ul>
      </div>
    </li>
  </ol>
</template>
