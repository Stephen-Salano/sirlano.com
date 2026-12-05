<script setup lang="ts">
import UProsePre from '@nuxt/ui/components/prose/Pre.vue'

// Every code block passes through here. ```mermaid blocks become diagrams; the rest go to Nuxt UI's code block.
// The markdown keeps the plain ```mermaid fence, so Studio edits and saves the readable source.
defineOptions({ inheritAttrs: false })
const props = defineProps<{ code?: string, language?: string }>()

const isDiagram = props.language === 'mermaid' && Boolean(props.code)
const source = (props.code ?? '').trim()

// Drawn on the server only, so the 1.5 MB renderer never reaches the browser. Prerendered pages ship the SVG in their
// HTML and payload. A page the browser renders itself (clicking through to a draft, any page in `pnpm dev`) asks
// /api/diagram for it. A diagram the server doesn't know (one you're changing in Studio) shows its source until published.
const { data: svg } = isDiagram
  ? await useAsyncData(diagramKey(source), async () => {
      if (import.meta.server) {
        const { renderMermaidSVG } = await import('beautiful-mermaid')
        return renderMermaidSVG(source, mermaidTheme)
      }
      return await $fetch<string>(`/api/diagram/${diagramKey(source)}`, { responseType: 'text' }).catch(() => null)
    }, {
      // Reuse the server's SVG whenever it's in the payload, not only while hydrating: Studio re-renders the page in
      // the browser, and an unchanged diagram (same source, same key) should keep its drawing there.
      getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key] ?? nuxtApp.static.data[key]
    })
  : { data: ref<string | null>(null) }
</script>

<template>
  <MermaidDiagram v-if="isDiagram" :svg="svg ?? undefined" :source="source" />
  <UProsePre
v-else
v-bind="$attrs"
:code="code"
:language="language">
    <slot />
  </UProsePre>
</template>
