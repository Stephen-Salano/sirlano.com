<script setup lang="ts">
// "On this page", from the TOC @nuxt/content builds (h2 and h3). Native <details>: no JavaScript.
type TocLink = { id: string, text: string, depth: number, children?: TocLink[] }
defineProps<{ links: TocLink[] }>()
</script>

<template>
  <details v-if="links.length > 1" class="group my-8 border border-default" open>
    <summary class="flex cursor-pointer items-center justify-between px-4 py-3 font-mono text-label uppercase text-dimmed">
      On this page
      <UIcon name="i-lucide-chevron-down" class="size-4 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
    </summary>
    <ol class="flex flex-col gap-1.5 border-t border-default px-4 py-3 text-small">
      <li v-for="link in links" :key="link.id">
        <a :href="`#${link.id}`" class="text-toned hover:text-highlighted">{{ link.text }}</a>
        <ol v-if="link.children?.length" class="mt-1.5 flex flex-col gap-1.5 ps-4">
          <li v-for="child in link.children" :key="child.id">
            <a :href="`#${child.id}`" class="text-muted hover:text-highlighted">{{ child.text }}</a>
          </li>
        </ol>
      </li>
    </ol>
  </details>
</template>
