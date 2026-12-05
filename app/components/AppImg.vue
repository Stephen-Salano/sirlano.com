<script setup lang="ts">
// A responsive image through @nuxt/image (AVIF, WebP, 1x/2x) rendered as plain <picture>. <NuxtImg> adds an inline
// onerror handler on the server, which the CSP (script-src-attr 'none') blocks, so it isn't used.
defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  src: string
  alt: string
  width: number
  height: number
  priority?: boolean
}>(), { priority: false })

const img = useImage()
const srcset = (format: 'avif' | 'webp') => [1, 2]
  .map(density => `${img(props.src, { width: props.width * density, height: props.height * density, format, fit: 'cover' })} ${density}x`)
  .join(', ')

if (props.priority) {
  useHead({
    link: [{ rel: 'preload', as: 'image', type: 'image/avif', imagesrcset: srcset('avif'), fetchpriority: 'high' }]
  })
}
</script>

<template>
  <picture>
    <source type="image/avif" :srcset="srcset('avif')">
    <source type="image/webp" :srcset="srcset('webp')">
    <img
      :src="img(src, { width, height, format: 'webp', fit: 'cover' })"
      :alt="alt"
      :width="width"
      :height="height"
      :loading="priority ? 'eager' : 'lazy'"
      :fetchpriority="priority ? 'high' : 'auto'"
      decoding="async"
      v-bind="$attrs"
    >
  </picture>
</template>
