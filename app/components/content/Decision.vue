<script setup lang="ts">
// ::decision{chose="OSV.dev" over="OSS Index"} … the reason … ::
// A key decision, written the way the plan asks: "chose X over Y because".
defineProps<{ chose: string, over?: string }>()
</script>

<template>
  <aside class="my-8 border-s-2 border-(--splash) bg-elevated px-5 py-4">
    <p class="font-mono text-label uppercase text-dimmed">
      Decision
    </p>
    <p class="mt-1 font-display text-h3 text-highlighted">
      Chose {{ chose }}<template v-if="over">
        <span class="text-muted"> over </span>{{ over }}
      </template>
    </p>
    <div class="mt-2 text-toned [&>p]:m-0">
      <slot />
    </div>
  </aside>
</template>
