<script setup lang="ts">
// An article body with its "On this page": beside it from xl (1280px), where there's room next to the profile rail,
// and as a collapsible block above it on smaller screens.
type TocLink = { id: string, text: string, depth: number, children?: TocLink[] }
defineProps<{ links: TocLink[] }>()
</script>

<template>
  <div class="xl:grid xl:grid-cols-[minmax(0,1fr)_13rem] xl:gap-12">
    <div class="min-w-0">
      <ArticleToc :links="links" class="xl:hidden" />
      <slot />
    </div>
    <aside class="hidden xl:block">
      <ArticleTocSide :links="links" class="mt-8" />
    </aside>
  </div>
</template>
