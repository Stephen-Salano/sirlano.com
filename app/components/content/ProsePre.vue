<script setup lang="ts">
import UProsePre from '@nuxt/ui/components/prose/Pre.vue'

// Every code block passes through here. ```mermaid blocks become diagrams; the rest go to Nuxt UI's code block.
// The markdown keeps the plain ```mermaid fence, so Studio edits and saves the readable source.
defineOptions({ inheritAttrs: false })
const props = defineProps<{ code?: string, language?: string }>()

const isDiagram = props.language === 'mermaid' && Boolean(props.code)
const source = (props.code ?? '').trim()

// Drawn on the server only: prerendered pages ship the SVG in their HTML and payload, and the 1.5 MB renderer never
// reaches the browser. A diagram with no SVG in the payload (one you're editing in Studio) shows its source instead.
const { data: svg } = isDiagram
  ? await useAsyncData(diagramKey(source), async () => {
      if (!import.meta.server) return null
      const { renderMermaidSVG } = await import('beautiful-mermaid')
      return renderMermaidSVG(source, mermaidTheme)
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
