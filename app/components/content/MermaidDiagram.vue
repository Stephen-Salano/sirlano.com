<script setup lang="ts">
// Rendered by the content:file:afterParse hook from a ```mermaid block: the SVG is built at build time (our own
// renderer output, not user input), so no diagram library reaches the browser. The source stays readable below it.
defineProps<{ svg: string, source: string }>()
</script>

<template>
  <!-- eslint-disable vue/no-v-html -->
  <figure class="my-8">
    <!-- v-html is safe here: the SVG is our own build-time output (build/content-transform.ts), never user input. -->
    <div
class="mermaid-diagram overflow-x-auto border border-default bg-elevated p-4"
role="img"
:aria-label="`Diagram: ${source.split('\n')[0]}`"
v-html="svg" />
    <details class="mt-2 text-small text-muted">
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
