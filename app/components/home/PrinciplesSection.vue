<script setup lang="ts">
import type { PrinciplesCollectionItem } from '@nuxt/content'

defineProps<{ principles: PrinciplesCollectionItem }>()
</script>

<template>
  <p class="mb-6 text-toned">
    Everyone uses AI now. What matters is whether you can be trusted with it.
  </p>
  <ol class="grid gap-3 sm:grid-cols-2">
    <li v-for="(item, index) in principles.items" :key="item.title" class="flex flex-col gap-2 rounded-lg bg-elevated p-5">
      <span class="self-end font-mono text-label text-dimmed">{{ String(index + 1).padStart(2, '0') }}</span>
      <h3 class="text-h3 font-medium text-highlighted">
        {{ item.title }}
      </h3>
      <p class="text-small text-toned">
        {{ item.body }}
      </p>
      <p class="mt-auto pt-2 text-small text-muted">
        {{ item.evidence }}
      </p>
    </li>
  </ol>
</template>
