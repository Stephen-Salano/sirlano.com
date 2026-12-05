<script setup lang="ts">
// The `s_` mark (Me/Assets/Logo). Inline so it follows the theme and the cursor can blink on hover.
withDefaults(defineProps<{ size?: number }>(), { size: 32 })
</script>

<template>
  <svg
    class="app-logo"
    :width="size"
    :height="size"
    viewBox="0 0 64 64"
    role="img"
    aria-label="salano"
  >
    <rect
width="64"
height="64"
rx="14"
fill="var(--ui-text-highlighted)" />
    <path
      d="M31.5 25.5C29 21.5 14.5 21 14.5 28.5C14.5 34.5 32.5 32.5 32.5 39.5C32.5 46.5 17 47 13.5 42.5"
      fill="none"
      stroke="var(--ui-bg)"
      stroke-width="6"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <rect
class="app-logo__cursor"
x="37"
y="40"
width="14"
height="6"
rx="2"
fill="var(--ui-bg)" />
  </svg>
</template>

<style scoped>
.app-logo:hover .app-logo__cursor,
a:hover > .app-logo .app-logo__cursor,
a:focus-visible > .app-logo .app-logo__cursor {
  animation: blink 1s steps(1) infinite;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .app-logo__cursor {
    animation: none !important;
  }
}
</style>
