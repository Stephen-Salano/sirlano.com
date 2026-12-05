<script setup lang="ts">
// One row of the timeline: mono label | dot on the spine | content. Below md the label sits above the content.
defineProps<{ id: string, label: string, title: string, active?: boolean }>()
</script>

<template>
  <section :id="id" :aria-labelledby="`${id}-title`" class="home-section grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-4 py-12 md:grid-cols-[9rem_2rem_minmax(0,1fr)] md:gap-x-0 md:py-16">
    <div class="col-start-2 mb-4 md:col-start-1 md:row-start-1 md:mb-0">
      <SectionLabel :text="label" />
    </div>
    <div class="col-start-1 row-start-1 flex justify-center pt-1.5 md:col-start-2" aria-hidden="true">
      <span class="spine-dot" :class="{ 'is-active': active }" />
    </div>
    <div class="reveal col-start-2 min-w-0 md:col-start-3 md:row-start-1 md:ps-6">
      <h2 :id="`${id}-title`" class="mb-6 font-display text-h2 text-highlighted">
        {{ title }}
      </h2>
      <slot />
    </div>
  </section>
</template>

<style scoped>
.spine-dot {
  position: relative;
  z-index: 1;
  width: 11px;
  height: 11px;
  border-radius: 9999px;
  background: var(--ui-bg);
  border: 2px solid var(--ui-border-accented);
  transition: transform var(--duration-fast, 150ms) var(--ease-out-soft), border-color 200ms, background-color 200ms;
}

.spine-dot.is-active {
  border-color: var(--splash);
  background: var(--splash);
  transform: scale(1.25);
}

@media (prefers-reduced-motion: reduce) {
  .spine-dot {
    transition: none;
  }
}
</style>
