<script setup lang="ts">
// ::figure{src="/media/writing/x/diagram.png" alt="…" caption="…" width="1200" height="750"}
// Images uploaded from Studio land in public/, and AppImg serves them as AVIF/WebP.
withDefaults(defineProps<{ src: string, alt: string, caption?: string, width?: number | string, height?: number | string }>(), {
  caption: undefined,
  width: 1200,
  height: 750
})
</script>

<template>
  <figure class="my-8">
    <AppImg
:src="src"
:alt="alt"
:width="Number(width)"
:height="Number(height)"
class="h-auto w-full border border-default" />
    <figcaption v-if="caption" class="mt-2 text-small text-muted">
      {{ caption }}
    </figcaption>
  </figure>
</template>
