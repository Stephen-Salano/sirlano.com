<script setup lang="ts">
// The V2 mono tag: "× ABOUT".
defineProps<{ text: string }>()
</script>

<template>
  <span class="inline-flex items-center gap-1.5 rounded-sm border border-default bg-default px-2 py-1 font-mono text-label uppercase text-toned">
    <span aria-hidden="true" class="text-dimmed">×</span>{{ text }}
  </span>
</template>
