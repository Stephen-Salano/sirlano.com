<script setup lang="ts">
import UProsePre from '@nuxt/ui/components/prose/Pre.vue'

// Every code block passes through here. ```mermaid blocks become diagrams; the rest go to Nuxt UI's code block.
// The markdown keeps the plain ```mermaid fence, so Studio edits and saves the readable source.
defineOptions({ inheritAttrs: false })
const props = defineProps<{ code?: string, language?: string }>()

const isDiagram = props.language === 'mermaid' && Boolean(props.code)
const source = (props.code ?? '').trim()

// Drawn on the server only: prerendered pages ship the SVG in their HTML and payload, and the 1.5 MB renderer never
// reaches the browser. Where there's no payload (Studio's live preview of an unpublished edit), the source shows instead.
const { data: svg } = isDiagram
  ? await useAsyncData(diagramKey(source), async () => {
      if (!import.meta.server) return null
      const { renderMermaidSVG } = await import('beautiful-mermaid')
      return renderMermaidSVG(source, mermaidTheme)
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
