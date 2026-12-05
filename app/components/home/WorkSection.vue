<script setup lang="ts">
import type { ProjectCard } from '~/composables/useHomeData'

defineProps<{ projects: ProjectCard[] }>()

const slugOf = (project: ProjectCard) => project.stem.split('/').pop() ?? project.stem
// A case study wins over the live site or repo: it's where the reasoning is. A draft one counts only in dev.
const hasCaseStudy = (project: ProjectCard) => project.caseStudy && (!project.draft || import.meta.dev)
const linkOf = (project: ProjectCard) => hasCaseStudy(project) ? project.path : (project.live ?? project.repo)
const linkLabel = (project: ProjectCard) => hasCaseStudy(project) ? 'Case study' : project.live ? 'Visit' : project.repo ? 'Code' : undefined
</script>

<template>
  <!-- Pure CSS hover: the whole card is the link (when there is one), the cover zooms and the arrow nudges. -->
  <div class="grid gap-x-12 gap-y-20 sm:grid-cols-2">
    <article v-for="project in projects" :key="project.stem" class="project group relative flex flex-col">
      <div class="overflow-hidden border border-default transition-colors duration-300 group-hover:border-accented">
        <HomeProjectCover :slug="slugOf(project)" :title="project.title" class="project__cover" />
      </div>

      <div class="mt-4 flex flex-wrap items-center gap-x-2 font-mono text-label uppercase text-dimmed">
        <span :class="project.status === 'live' ? 'text-success' : ''">● {{ statusLabel(project.status) }}</span>
        <span v-if="project.period">· {{ project.period }}</span>
        <span v-if="project.visibility === 'private'">· Private</span>
      </div>

      <h3 class="mt-2 flex items-baseline justify-between gap-3 font-display text-h3 text-highlighted">
        <NuxtLink
          v-if="linkOf(project)"
          :to="linkOf(project)"
          :target="hasCaseStudy(project) ? undefined : '_blank'"
          :rel="hasCaseStudy(project) ? undefined : 'noopener'"
          class="after:absolute after:inset-0 after:content-['']"
        >
          {{ project.title }}
        </NuxtLink>
        <span v-else>{{ project.title }}</span>
        <span v-if="linkLabel(project)" class="flex shrink-0 items-center gap-1 font-sans text-small text-muted transition-colors group-hover:text-highlighted" aria-hidden="true">
          {{ linkLabel(project) }}
          <UIcon name="i-lucide-arrow-up-right" class="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
        </span>
      </h3>
      <p class="mt-1 text-small text-muted">
        {{ project.role }}
      </p>

      <p class="mt-3 text-small text-toned">
        {{ project.summary }}
      </p>
      <ul class="mt-3 flex flex-col gap-2 text-small text-toned">
        <li v-for="line in project.highlights" :key="line" class="relative ps-4 before:absolute before:top-[0.6em] before:left-0 before:size-1.5 before:bg-(--splash) before:content-['']">
          {{ line }}
        </li>
      </ul>

      <ul class="mt-4 flex flex-wrap gap-1.5" aria-label="Stack">
        <li v-for="item in project.stack" :key="item" class="border border-default px-2 py-0.5 font-mono text-label text-toned">
          {{ item }}
        </li>
      </ul>
    </article>
  </div>
</template>

<style scoped>
.project__cover {
  transition: transform 500ms var(--ease-out-soft);
}

.project:hover .project__cover {
  transform: scale(1.03);
}

@media (prefers-reduced-motion: reduce) {
  .project__cover {
    transition: none;
  }

  .project:hover .project__cover {
    transform: none;
  }
}
</style>
