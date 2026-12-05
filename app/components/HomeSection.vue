<script setup lang="ts">
// One home section: a mono tag, the heading and the content, separated from the one above by a rule.
defineProps<{ id: string, label: string, title: string }>()
</script>

<template>
  <section :id="id" :aria-labelledby="`${id}-title`" class="border-t border-default py-14 md:py-20">
    <div class="reveal">
      <SectionLabel :text="label" />
      <h2 :id="`${id}-title`" class="mt-4 mb-8 font-display text-h2 text-highlighted">
        {{ title }}
      </h2>
      <slot />
    </div>
  </section>
</template>
