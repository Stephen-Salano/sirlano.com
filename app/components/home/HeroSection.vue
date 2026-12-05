<script setup lang="ts">
import type { ProfileCollectionItem } from '@nuxt/content'

defineProps<{ profile: ProfileCollectionItem }>()
</script>

<template>
  <section aria-labelledby="hero-title" class="mx-auto flex max-w-xl flex-col items-center px-6 pt-14 pb-10 text-center md:pt-20">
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
      {{ profile.hero.title }}
    </h1>
    <p class="rise mt-3 text-toned" style="--rise-delay: 160ms">
      {{ profile.hero.pitch }}
    </p>
    <div class="rise mt-7 flex flex-wrap justify-center gap-2" style="--rise-delay: 240ms">
      <UButton
to="#work"
label="View work"
trailing-icon="i-lucide-arrow-down"
class="group" />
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
