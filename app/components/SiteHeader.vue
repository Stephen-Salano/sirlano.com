<script setup lang="ts">
defineProps<{ booking: string }>()

// The section the reader is in (set by useActiveSection on the home page) is marked in the nav.
const active = useState<string>('active-section', () => '')

const links = [
  { label: 'About', id: 'about' },
  { label: 'Work', id: 'work' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'Contact', id: 'connect' }
]
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-default bg-default/85 backdrop-blur">
    <!-- [logo]  [nav, centred]  [mode | book a call] -->
    <div class="mx-auto grid h-16 max-w-(--container-page) grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 lg:px-10">
      <NuxtLink to="/" class="justify-self-start" aria-label="Home">
        <AppLogo :size="28" />
      </NuxtLink>

      <nav aria-label="Main" class="hidden md:block">
        <ul class="flex items-center gap-1">
          <li v-for="link in links" :key="link.id">
            <NuxtLink
              :to="`/#${link.id}`"
              class="nav-link relative px-3 py-2 text-small transition-colors hover:text-highlighted"
              :class="active === link.id ? 'is-active text-highlighted' : 'text-toned'"
              :aria-current="active === link.id ? 'location' : undefined"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="col-start-3 flex items-center justify-self-end">
        <!-- The clean / Neovim mode toggle joins this group in M6. -->
        <ColorModeToggle />
        <span class="mx-3 h-5 w-px bg-(--ui-border-accented)" aria-hidden="true" />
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

<style scoped>
/* A splash underline grows in under the hovered and the current link. */
.nav-link::after {
  content: "";
  position: absolute;
  left: 0.75rem;
  right: 0.75rem;
  bottom: 0.25rem;
  height: 1.5px;
  background: var(--splash);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 250ms var(--ease-out-soft);
}

.nav-link:hover::after,
.nav-link.is-active::after {
  transform: scaleX(1);
}

@media (prefers-reduced-motion: reduce) {
  .nav-link::after {
    transition: none;
  }
}
</style>
