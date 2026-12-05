<script setup lang="ts">
import type { ProfileCollectionItem } from '@nuxt/content'

// Desktop (lg+): a full-height rail that stays in view while only the main column scrolls.
// Below lg it is a normal profile block at the top of the page.
const props = defineProps<{ profile: ProfileCollectionItem }>()
const time = useLocalTime(props.profile.timezone)
</script>

<template>
  <aside
    aria-label="Profile"
    class="flex flex-col gap-6 border-b border-default px-6 py-8 lg:sticky lg:top-0 lg:h-dvh lg:overflow-y-auto lg:border-r lg:border-b-0 lg:px-8 lg:py-10"
  >
    <div class="flex items-center gap-4 lg:flex-col lg:items-start">
      <AppImg
        :src="profile.photo"
        alt="Stephen Salano"
        :width="96"
        :height="96"
        class="size-20 rounded-xl object-cover lg:size-24"
      />
      <div>
        <p class="font-display text-h3 text-highlighted">
          {{ profile.name }}
        </p>
        <p class="text-small text-muted">
          {{ profile.role }}
        </p>
      </div>
    </div>

    <p class="text-small text-toned">
      {{ profile.blurb }}
    </p>

    <ul class="flex flex-col gap-2 border-t border-default pt-6 text-small text-toned">
      <li class="flex items-center gap-2">
        <UIcon name="i-lucide-map-pin" class="size-4 shrink-0 text-dimmed" />
        {{ profile.location }}
      </li>
      <li class="flex items-center gap-2">
        <UIcon name="i-lucide-clock" class="size-4 shrink-0 text-dimmed" />
        <span>
          <span v-if="time" class="tabular-nums">{{ time }} in Nairobi</span>
          <span v-else>Nairobi time</span>
          <span class="text-dimmed"> ({{ profile.timezoneLabel }})</span>
        </span>
      </li>
      <li class="flex items-center gap-2">
        <span class="availability-dot relative flex size-4 shrink-0 items-center justify-center" aria-hidden="true">
          <span class="size-2 rounded-full bg-success" />
        </span>
        {{ profile.availability }}
      </li>
    </ul>

    <ul class="flex gap-1" aria-label="Elsewhere">
      <li v-for="link in profile.links" :key="link.href">
        <UButton
          :to="link.href"
          target="_blank"
          rel="me noopener"
          :icon="link.icon"
          :aria-label="link.label"
          color="neutral"
          variant="ghost"
          :ui="{ leadingIcon: link.icon === 'i-devicon-github' ? 'dark:invert' : '' }"
        />
      </li>
    </ul>

    <div class="mt-auto flex gap-2">
      <UButton
        :to="profile.resume"
        external
        download
        icon="i-lucide-download"
        label="Download CV"
        class="grow justify-center"
      />
      <UTooltip :text="profile.email">
        <UButton
          :to="mailto(profile.email)"
          icon="i-lucide-mail"
          color="neutral"
          variant="outline"
          :aria-label="`Email ${profile.email}`"
        />
      </UTooltip>
      <CopyEmail :email="profile.email" />
    </div>
  </aside>
</template>

<style scoped>
/* A soft ring that pulses out from the availability dot. */
.availability-dot::before {
  content: "";
  position: absolute;
  inset: 3px;
  border-radius: 9999px;
  background: var(--ui-success);
  opacity: 0.35;
  animation: pulse 2.4s var(--ease-out-soft) infinite;
}

@keyframes pulse {
  0% {
    transform: scale(0.6);
    opacity: 0.45;
  }
  100% {
    transform: scale(1.8);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .availability-dot::before {
    animation: none;
    opacity: 0;
  }
}
</style>
