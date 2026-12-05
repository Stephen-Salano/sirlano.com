<script setup lang="ts">
// The diagram from a ```mermaid block (see ProsePre.vue). If it can't be drawn, the source shows instead.
defineProps<{ svg?: string, source: string }>()
</script>

<template>
  <!-- eslint-disable vue/no-v-html -->
  <figure class="my-8">
    <!-- v-html is safe here: the SVG comes from our own renderer (beautiful-mermaid) and our own markdown, never from visitors. -->
    <div
      v-if="svg"
      class="mermaid-diagram overflow-x-auto border border-default bg-elevated p-4"
      role="img"
      :aria-label="`Diagram: ${source.split('\n')[0]}`"
      v-html="svg"
    />
    <details :open="!svg" class="mt-2 text-small text-muted">
      <summary class="cursor-pointer font-mono text-label uppercase">
        Diagram source
      </summary>
      <pre class="mt-2 overflow-x-auto font-mono text-small"><code>{{ source }}</code></pre>
    </details>
  </figure>
</template>

<style scoped>
.mermaid-diagram :deep(svg) {
  max-width: 100%;
  height: auto;
  margin-inline: auto;
}
</style>
