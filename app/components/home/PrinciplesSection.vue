<script setup lang="ts">
import type { PrinciplesCollectionItem } from '@nuxt/content'

defineProps<{ principles: PrinciplesCollectionItem }>()
</script>

<template>
  <!-- The approach from the old site, kept as the code comment it was. -->
  <pre class="mb-8 overflow-x-auto border-s-2 border-(--splash) bg-elevated px-5 py-4 font-mono text-small leading-6 text-toned"><span class="text-dimmed">// approach</span>
<span class="text-dimmed">/**</span>
<template v-for="line in principles.approach" :key="line"><span class="text-dimmed"> * </span><span class="text-highlighted">{{ line }}</span>
</template><span class="text-dimmed"> */</span></pre>

  <ol class="grid gap-px border border-default bg-(--ui-border) sm:grid-cols-2">
    <li v-for="(item, index) in principles.items" :key="item.title" class="principle flex flex-col gap-2 bg-default p-6 transition-colors duration-300 hover:bg-elevated">
      <span class="font-mono text-label text-dimmed transition-colors duration-300">{{ String(index + 1).padStart(2, '0') }}</span>
      <h3 class="font-display text-h3 text-highlighted">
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

<style scoped>
.principle:hover span {
  color: var(--splash);
}
</style>
