<script setup lang="ts">
import type { ProfileCollectionItem } from '@nuxt/content'

defineProps<{ profile: ProfileCollectionItem }>()
</script>

<template>
  <section id="connect" aria-labelledby="connect-title" class="reveal mx-auto flex max-w-2xl flex-col items-center px-6 py-20 text-center">
    <SectionLabel text="Contact" />
    <h2 id="connect-title" class="mt-4 font-display text-display text-highlighted">
      Let's connect
    </h2>
    <p class="mt-3 max-w-md text-toned">
      I'm open to backend roles on product teams, remote in EMEA. A short email or a 30-minute call both work.
    </p>

    <div class="mt-8 grid w-full gap-3 text-start sm:grid-cols-2">
      <a :href="mailto(profile.email)" class="group flex items-center gap-4 rounded-lg bg-elevated p-4 transition-colors hover:bg-accented">
        <span class="flex size-10 shrink-0 items-center justify-center rounded-lg bg-inverted text-inverted">
          <UIcon name="i-lucide-mail" class="size-5" />
        </span>
        <span class="min-w-0">
          <span class="block font-medium text-highlighted">Email me</span>
          <span class="block truncate text-small text-muted">{{ profile.email }}</span>
        </span>
      </a>
      <a
:href="profile.booking"
target="_blank"
rel="noopener"
class="group flex items-center gap-4 rounded-lg bg-elevated p-4 transition-colors hover:bg-accented">
        <span class="flex size-10 shrink-0 items-center justify-center rounded-lg bg-inverted text-inverted">
          <UIcon name="i-lucide-calendar" class="size-5" />
        </span>
        <span class="min-w-0">
          <span class="block font-medium text-highlighted">Book a call</span>
          <span class="block text-small text-muted">30 minutes, {{ profile.timezoneLabel }} (GMT+3)</span>
        </span>
      </a>
    </div>
  </section>
</template>
