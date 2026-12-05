<script setup lang="ts">
// The blog list (plan §5, from the Paper "Blogs Page UI inspo"): one row per post, newest first.
const { data: posts } = await useAsyncData('writing-list', () =>
  publishedPosts().select('path', 'title', 'description', 'date', 'tags', 'readingTime', 'cover', 'project', 'draft').all())

useSeoMeta({
  title: 'Writing',
  description: 'Notes from the build: decisions, trade-offs and lessons from the backends and products I work on.'
})
</script>

<template>
  <div class="mx-auto max-w-(--container-page) px-6 pt-14 pb-20 lg:px-10">
    <header class="border-b border-default pb-10">
      <SectionLabel text="Writing" />
      <h1 class="mt-4 font-display text-display text-highlighted">
        Notes from the build
      </h1>
      <p class="mt-3 max-w-prose text-toned">
        Short write-ups from the projects I'm building: the decisions, the trade-offs and what I learned.
      </p>
    </header>

    <div v-if="posts?.length" class="divide-y divide-default">
      <PostRow v-for="post in posts" :key="post.path" :post="post" />
    </div>

    <div v-else class="flex flex-col items-center py-16 text-center">
      <AppImg
src="/images/illustrations/me-on-desk.png"
alt="Illustration of Stephen at his desk"
:width="200"
:height="197"
class="h-auto w-40" />
      <p class="mt-6 font-display text-h3 text-highlighted">
        The first post is on its way.
      </p>
      <p class="mt-2 text-small text-muted">
        Until then, the case studies on the <NuxtLink to="/#work" class="underline hover:text-highlighted">home page</NuxtLink> have the details.
      </p>
    </div>
  </div>
</template>
