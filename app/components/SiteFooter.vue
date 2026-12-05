<script setup lang="ts">
import type { ProfileCollectionItem } from '@nuxt/content'

// The Paper "New Footer": link columns, then my name set wide in the display face. The call to action lives in
// Let's connect just above, so the footer doesn't repeat it.
defineProps<{ profile: ProfileCollectionItem }>()
const year = new Date().getFullYear()

const menu = [
  { label: 'About', to: '/#about' },
  { label: 'Work', to: '/#work' },
  { label: 'Experience', to: '/#experience' },
  { label: 'Skills', to: '/#skills' }
]
</script>

<template>
  <footer class="border-t border-default">
    <div class="mx-auto max-w-(--container-page) px-6 pt-16 lg:px-10">
      <div class="grid grid-cols-2 gap-10 sm:grid-cols-3">
        <div>
          <p class="mb-3 font-mono text-label uppercase text-dimmed">
            Menu
          </p>
          <ul class="flex flex-col gap-2 text-small text-toned">
            <li v-for="link in menu" :key="link.to">
              <NuxtLink :to="link.to" class="transition-colors hover:text-highlighted">
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div>
          <p class="mb-3 font-mono text-label uppercase text-dimmed">
            Contact
          </p>
          <ul class="flex flex-col gap-2 text-small text-toned">
            <li>
              <a :href="mailto(profile.email)" class="transition-colors hover:text-highlighted">{{ profile.email }}</a>
            </li>
            <li>
              <a
:href="profile.booking"
target="_blank"
rel="noopener"
class="transition-colors hover:text-highlighted">Book a call</a>
            </li>
            <li>{{ profile.location }}</li>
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
                class="transition-colors hover:text-highlighted"
              >{{ link.label }}</a>
            </li>
            <li>
              <a :href="profile.resume" download class="transition-colors hover:text-highlighted">Résumé (PDF)</a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Sized to the container's width (cqw), so the word spans it at every screen size. -->
      <div class="@container mt-16" aria-hidden="true">
        <p class="font-display text-[35cqw] leading-[0.8] tracking-[-0.03em] text-highlighted select-none">
          Salano
        </p>
      </div>
    </div>

    <div class="mx-auto mt-8 flex max-w-(--container-page) items-center justify-between border-t border-default px-6 py-5 text-small text-dimmed lg:px-10">
      <p>© {{ year }} {{ profile.name }}</p>
      <a href="#top" class="inline-flex items-center gap-1 transition-colors hover:text-highlighted">
        Back to top <UIcon name="i-lucide-arrow-up" class="size-4" />
      </a>
    </div>
  </footer>
</template>
