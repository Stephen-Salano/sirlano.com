<script setup lang="ts">
import type { ProjectsCollectionItem } from '@nuxt/content'

const props = defineProps<{ projects: ProjectsCollectionItem[] }>()
const featured = computed(() => props.projects.filter(project => project.featured))
const others = computed(() => props.projects.filter(project => !project.featured))

const slugOf = (project: ProjectsCollectionItem) => project.stem.split('/').pop() ?? project.stem
const linkOf = (project: ProjectsCollectionItem) => project.caseStudy ? `/${project.stem}` : (project.repo ?? project.live)
</script>

<template>
  <div class="grid gap-5 sm:grid-cols-2">
    <article v-for="project in featured" :key="project.stem" class="group relative flex flex-col gap-3">
      <HomeProjectCover :slug="slugOf(project)" :title="project.title" class="transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none" />
      <div class="flex items-center gap-2 font-mono text-label uppercase text-dimmed">
        <span :class="project.status === 'live' ? 'text-success' : ''">● {{ statusLabel(project.status) }}</span>
        <span v-if="project.visibility === 'private'">· Private</span>
      </div>
      <h3 class="text-h3 font-medium text-highlighted">
        <NuxtLink
          v-if="linkOf(project)"
          :to="linkOf(project)"
          :target="project.caseStudy ? undefined : '_blank'"
          class="after:absolute after:inset-0 after:content-['']"
        >
          {{ project.title }}
          <UIcon name="i-lucide-arrow-up-right" class="size-4 align-middle text-dimmed transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </NuxtLink>
        <span v-else>{{ project.title }}</span>
      </h3>
      <p class="text-small text-toned">
        {{ project.summary }}
      </p>
      <p class="text-small text-muted">
        {{ project.outcome }}
      </p>
      <ul class="flex flex-wrap gap-1.5" aria-label="Stack">
        <li v-for="item in project.stack" :key="item" class="rounded-sm bg-elevated px-2 py-0.5 text-label text-toned">
          {{ item }}
        </li>
      </ul>
    </article>
  </div>

  <ul class="mt-8 divide-y divide-default border-y border-default">
    <li v-for="project in others" :key="project.stem" class="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-4">
      <p class="shrink-0 font-medium text-highlighted sm:w-32">
        {{ project.title }}
      </p>
      <p class="grow text-small text-toned">
        {{ project.summary }}
      </p>
      <p class="shrink-0 font-mono text-label uppercase text-dimmed">
        {{ statusLabel(project.status) }}
      </p>
    </li>
  </ul>
</template>
