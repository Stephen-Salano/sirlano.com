<script setup lang="ts">
import type { EducationCollectionItem } from '@nuxt/content'

defineProps<{ education: EducationCollectionItem }>()

const statusText = { 'planned': 'Planned', 'in-progress': 'In progress', 'earned': 'Earned' } as const
</script>

<template>
  <div class="flex flex-col gap-3">
    <div v-for="degree in education.degrees" :key="degree.title" class="rounded-lg bg-elevated p-5">
      <h3 class="font-display text-h3 text-highlighted">
        {{ degree.title }}
      </h3>
      <p class="text-small text-muted">
        {{ degree.school }}
      </p>
    </div>

    <h3 class="mt-6 font-mono text-label uppercase text-dimmed">
      Certifications, 2027
    </h3>
    <ul class="divide-y divide-default border-y border-default">
      <li v-for="cert in education.certifications" :key="cert.title" class="flex items-center justify-between gap-4 py-3">
        <div>
          <p class="text-small font-medium text-highlighted">
            {{ cert.title }}
          </p>
          <p class="text-small text-muted">
            {{ cert.issuer }}
          </p>
        </div>
        <UBadge :label="statusText[cert.status]" :color="cert.status === 'earned' ? 'success' : 'neutral'" variant="outline" />
      </li>
    </ul>
  </div>
</template>
