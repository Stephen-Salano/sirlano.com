<script setup lang="ts">
defineProps<{ booking: string }>()

const links = [
  { label: 'Work', to: '/#work' },
  { label: 'About', to: '/#about' },
  { label: 'Experience', to: '/#experience' },
  { label: 'Contact', to: '/#connect' }
]
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-default bg-default/85 backdrop-blur">
    <div class="mx-auto flex h-16 max-w-[56rem] items-center gap-4 px-6 lg:px-10">
      <NuxtLink to="/" class="rounded-md" aria-label="Home">
        <AppLogo :size="28" />
      </NuxtLink>

      <nav aria-label="Main" class="hidden sm:block">
        <ul class="flex items-center gap-1">
          <li v-for="link in links" :key="link.to">
            <NuxtLink :to="link.to" class="rounded-md px-2.5 py-1.5 text-small text-toned transition-colors hover:text-highlighted">
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="ms-auto flex items-center gap-2">
        <!-- The clean / Neovim mode toggle joins this group in M6. -->
        <UColorModeButton color="neutral" variant="ghost" />
        <UButton
          :to="booking"
          target="_blank"
          rel="noopener"
          icon="i-lucide-calendar"
          label="Book a call"
        />
      </div>
    </div>
  </header>
</template>
