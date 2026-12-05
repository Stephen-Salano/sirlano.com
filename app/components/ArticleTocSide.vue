<script setup lang="ts">
// "On this page" beside the article from xl: Nuxt UI's ContentToc with the circuit highlight, which follows the section
// being read. Only rendered inside ArticleBody's xl aside, where it's always in its sidebar (lg+) mode.
type TocLink = { id: string, text: string, depth: number, children?: TocLink[] }
defineProps<{ links: TocLink[] }>()
</script>

<template>
  <UContentToc
    v-if="links.length > 1"
    :links="links"
    title="On this page"
    highlight
    highlight-variant="circuit"
    :ui="{
      root: 'mx-0 px-0 sm:mx-0 sm:px-0 bg-transparent backdrop-blur-none',
      container: 'lg:pt-6',
      trigger: 'font-mono text-label uppercase font-normal text-dimmed',
      link: 'text-small',
      indicatorActive: 'bg-(--splash)'
    }"
  />
</template>
