<script setup lang="ts">
import type { EducationCollectionItem } from '@nuxt/content'

// The Paper "Education" look: title, school and a line about it; no cards. Certifications appear once there are any.
defineProps<{ education: EducationCollectionItem }>()

const statusText = { 'planned': 'Planned', 'in-progress': 'In progress', 'earned': 'Earned' } as const
</script>

<template>
  <div class="flex flex-col gap-10">
    <div v-for="degree in education.degrees" :key="degree.title">
      <h3 class="font-display text-h3 text-highlighted">
        {{ degree.title }}
      </h3>
      <p class="text-small text-muted">
        {{ degree.school }}
      </p>
      <p v-if="degree.note" class="mt-4 max-w-md text-small text-toned">
        {{ degree.note }}
      </p>
    </div>

    <div v-if="education.certifications.length">
      <h3 class="mb-4 font-display text-h3 text-highlighted">
        Certifications
      </h3>
      <ul class="flex flex-col gap-4">
        <li v-for="cert in education.certifications" :key="cert.title" class="flex items-baseline justify-between gap-4">
          <div>
            <p class="text-small font-medium text-highlighted">
              {{ cert.title }}
            </p>
            <p class="text-small text-muted">
              {{ cert.issuer }}
            </p>
          </div>
          <span class="font-mono text-label uppercase text-dimmed">{{ statusText[cert.status] }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>
