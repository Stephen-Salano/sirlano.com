<script setup lang="ts">
// Light/dark switch. Where the View Transitions API exists, the new theme opens as a circle from the button;
// otherwise (or with reduced motion) it switches at once. Both icons are rendered and CSS shows the right one, so the
// prerendered HTML never disagrees with the visitor's theme.
const colorMode = useColorMode()

function toggle(event: MouseEvent) {
  const next = colorMode.value === 'dark' ? 'light' : 'dark'
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce || typeof document.startViewTransition !== 'function') {
    colorMode.preference = next
    return
  }

  const root = document.documentElement
  const x = event.clientX || window.innerWidth - 80
  const y = event.clientY || 32
  root.style.setProperty('--mode-x', `${x}px`)
  root.style.setProperty('--mode-y', `${y}px`)
  root.style.setProperty('--mode-r', `${Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))}px`)

  document.startViewTransition(async () => {
    colorMode.preference = next
    await nextTick()
  })
}
</script>

<template>
  <UButton
    color="neutral"
    variant="ghost"
    aria-label="Switch between light and dark mode"
    @click="toggle"
  >
    <UIcon name="i-lucide-moon" class="size-5 dark:hidden" />
    <UIcon name="i-lucide-sun" class="hidden size-5 dark:block" />
  </UButton>
</template>
