<script setup lang="ts">
import type { ProfileCollectionItem } from '@nuxt/content'

defineProps<{ profile: ProfileCollectionItem }>()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-default">
    <div class="mx-auto grid max-w-(--container-page) gap-10 px-6 py-16 sm:grid-cols-[1.4fr_1fr_1fr] lg:px-10">
      <div class="flex flex-col items-start gap-5">
        <p class="font-display text-h2 text-highlighted">
          Have a role in mind? Let's talk.
        </p>
        <UButton
          :to="profile.booking"
          target="_blank"
          rel="noopener"
          icon="i-lucide-calendar"
          label="Book a call"
        />
      </div>

      <div>
        <p class="mb-3 font-mono text-label uppercase text-dimmed">
          Contact
        </p>
        <ul class="flex flex-col gap-2 text-small text-toned">
          <li>
            <a :href="mailto(profile.email)" class="hover:text-highlighted">{{ profile.email }}</a>
          </li>
          <li>{{ profile.location }}</li>
          <li>{{ profile.timezoneLabel }} (GMT+3)</li>
        </ul>
      </div>

      <div>
        <p class="mb-3 font-mono text-label uppercase text-dimmed">
          Elsewhere
        </p>
        <ul class="flex flex-col gap-2 text-small text-toned">
          <li v-for="link in profile.links" :key="link.href">
            <a
:href="link.href"
target="_blank"
rel="me noopener"
class="hover:text-highlighted">{{ link.label }}</a>
          </li>
          <li>
            <a :href="profile.resume" download class="hover:text-highlighted">Résumé (PDF)</a>
          </li>
        </ul>
      </div>
    </div>

    <div class="mx-auto flex max-w-[56rem] items-center justify-between border-t border-default px-6 py-5 text-small text-dimmed lg:px-10">
      <p>© {{ year }} {{ profile.name }}</p>
      <a href="#top" class="inline-flex items-center gap-1 hover:text-highlighted">
        Back to top <UIcon name="i-lucide-arrow-up" class="size-4" />
      </a>
    </div>
  </footer>
</template>
