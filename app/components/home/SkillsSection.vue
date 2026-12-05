<script setup lang="ts">
import type { SkillsCollectionItem } from '@nuxt/content'

defineProps<{ skills: SkillsCollectionItem }>()
</script>

<template>
  <dl class="flex flex-col divide-y divide-default">
    <div v-for="group in skills.groups" :key="group.label" class="grid gap-2 py-4 first:pt-0 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4">
      <dt class="pt-1 font-mono text-label uppercase text-dimmed">
        {{ group.label }}
      </dt>
      <dd>
        <ul class="flex flex-wrap gap-1.5">
          <li
            v-for="item in group.items"
            :key="item.name"
            class="skill-chip inline-flex h-7 items-center gap-1.5 border border-default bg-elevated px-2 text-small text-default"
          >
            <UIcon v-if="item.icon" :name="item.icon" class="size-4 shrink-0" />
            {{ item.name }}
            <span v-if="item.note" class="text-dimmed">({{ item.note }})</span>
          </li>
        </ul>
      </dd>
    </div>
  </dl>
</template>

<style scoped>
/* Logos keep their own colours; the chip lifts its border on hover. */
.skill-chip {
  transition: border-color 200ms, background-color 200ms;
}

.skill-chip:hover {
  border-color: var(--ui-border-accented);
  background: var(--ui-bg-accented);
}
</style>
