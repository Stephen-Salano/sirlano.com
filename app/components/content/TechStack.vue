<script setup lang="ts">
// ::tech-stack{:items='["Java 21", "Spring Boot 4"]'}
defineProps<{ items: string[] }>()
</script>

<template>
  <ul class="my-6 flex flex-wrap gap-1.5" aria-label="Stack">
    <li v-for="item in items" :key="item" class="border border-default px-2 py-0.5 font-mono text-label text-toned">
      {{ item }}
    </li>
  </ul>
</template>
