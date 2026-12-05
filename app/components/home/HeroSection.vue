<script setup lang="ts">
import type { ProfileCollectionItem } from '@nuxt/content'

const props = defineProps<{ profile: ProfileCollectionItem }>()

// The title types itself inside a LaTeX-style \begin{...} (the Paper "Code inspired header", after Overleaf).
// Pure CSS: the word is in the HTML from the start and a mono-width mask reveals it, so it reads fine without
// JavaScript, to screen readers (one plain label) and with reduced motion (shown whole, no typing).
const title = computed(() => props.profile.hero.title)
</script>

<template>
  <section aria-labelledby="hero-title" class="mx-auto flex max-w-2xl flex-col items-center px-6 pt-14 pb-12 text-center md:pt-20">
    <AppImg
      src="/images/illustrations/hero-bust.png"
      alt="Illustration of Stephen, arms crossed"
      :width="168"
      :height="240"
      priority
      class="rise h-auto w-36 md:w-[168px]"
      style="--rise-delay: 0ms"
    />
    <h1 id="hero-title" class="rise mt-6 font-display text-display text-highlighted" style="--rise-delay: 80ms">
      {{ profile.name }}
      <span class="sr-only">, {{ title }}</span>
    </h1>
    <p
      class="rise mt-3 font-mono text-[clamp(1.25rem,4.5vw,2rem)] leading-tight"
      style="--rise-delay: 160ms"
      aria-hidden="true"
    >
      <span class="text-(--splash-text)">\begin</span><span class="text-dimmed">{</span><span class="typed text-highlighted" :style="{ '--chars': title.length }">{{ title }}</span><span class="caret" /><span class="text-dimmed">}</span>
    </p>
    <p class="rise mt-5 max-w-md text-toned" style="--rise-delay: 240ms">
      {{ profile.hero.pitch }}
    </p>
    <div class="rise mt-7 flex flex-wrap justify-center gap-2" style="--rise-delay: 320ms">
      <UButton
        to="#work"
        label="View work"
        trailing-icon="i-lucide-arrow-down"
      />
      <UButton
        :to="profile.booking"
        target="_blank"
        rel="noopener"
        label="Book a call"
        icon="i-lucide-calendar"
        color="neutral"
        variant="outline"
      />
    </div>
  </section>
</template>

<style scoped>
/*
 * Typing, composited: the word is always full width, and a cover in the page colour slides off it to the right in
 * one step per character (transform only, so it runs off the main thread). The cover's left edge is the moving caret.
 * Once typed, the cover is clipped away and the resting caret starts to blink.
 */
.typed {
  position: relative;
  display: inline-block;
  overflow: hidden;
  white-space: nowrap;
  vertical-align: bottom;
}

.typed::after {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--ui-bg);
  border-left: 0.08em solid var(--splash);
  transform: translateX(100%);
  animation: type 1.6s steps(var(--chars)) 0.5s both;
}

.caret {
  display: inline-block;
  width: 0.08em;
  height: 1em;
  margin-inline: 0.04em;
  vertical-align: -0.12em;
  background: var(--splash);
  /* Hidden while the cover's edge is the caret; blinks from 2.1s (on for the first half of each second). */
  opacity: 0;
  animation: caret 1s steps(1) 2.1s infinite;
}

@keyframes type {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(100%);
  }
}

@keyframes caret {
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .typed::after {
    display: none;
  }

  .caret {
    opacity: 1;
    animation: none;
  }
}
</style>
