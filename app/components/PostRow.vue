<script setup lang="ts">
import type { PostsCollectionItem } from '@nuxt/content'

// One post in a list (/writing, a project's build log): cover, tag, title, excerpt, date · reading time.
export type PostSummary = Pick<PostsCollectionItem, 'path' | 'title' | 'description' | 'date' | 'tags' | 'readingTime' | 'cover' | 'project' | 'draft'>
defineProps<{ post: PostSummary }>()
</script>

<template>
  <article class="group relative grid gap-4 py-8 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6">
    <div class="aspect-[16/10] overflow-hidden border border-default bg-elevated">
      <AppImg
v-if="post.cover"
:src="post.cover"
alt=""
:width="192"
:height="120"
class="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" />
      <div v-else class="flex size-full items-end p-3 font-mono text-label text-dimmed" aria-hidden="true">
        <span>~/writing/<span class="text-highlighted">{{ post.path.split('/').pop() }}</span>.md</span>
      </div>
    </div>
    <div class="min-w-0">
      <p class="flex flex-wrap gap-x-2 font-mono text-label uppercase text-dimmed">
        <span v-if="post.draft" class="text-(--splash-text)">Draft</span>
        <span v-for="tag in post.tags" :key="tag">{{ tag }}</span>
      </p>
      <h3 class="mt-1 font-display text-h3 text-highlighted">
        <NuxtLink :to="post.path" class="after:absolute after:inset-0 after:content-['']">
          {{ post.title }}
        </NuxtLink>
      </h3>
      <p class="mt-2 line-clamp-2 text-small text-toned">
        {{ post.description }}
      </p>
      <p class="mt-3 text-small text-muted">
        <time :datetime="post.date">{{ formatDate(post.date) }}</time>
        <template v-if="post.readingTime">
          · {{ post.readingTime }} min read
        </template>
      </p>
    </div>
  </article>
</template>
