<script setup lang="ts">
const route = useRoute()
const path = `/writing/${String(route.params.slug)}`
const { profile } = await useHomeData()
const showDrafts = useShowDrafts()

const { data } = await useAsyncData(`post-${path}-${showDrafts}`, async () => {
  const post = await queryCollection('posts').path(path).first()
  if (!post || (post.draft && !showDrafts)) return null
  const [surround, project] = await Promise.all([
    queryCollectionItemSurroundings('posts', path, { fields: ['description'] })
      .where('draft', '=', showDrafts ? post.draft : false)
      .order('date', 'DESC'),
    post.project
      ? queryCollection('projects').path(`/work/${post.project}`).select('path', 'title', 'summary', 'caseStudy', 'draft').first()
      : Promise.resolve(null)
  ])
  return { post, newer: surround[0] ?? null, older: surround[1] ?? null, project }
})
if (!data.value) throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true })
const { post, newer, older, project } = data.value
const minutes = readingMinutes(post.body)
// Link to the project's case study only when it can be opened: a link to a draft would 404 for visitors and fail the
// prerender (the crawler follows every link).
const caseStudy = project?.caseStudy && (!project.draft || showDrafts) ? project : null

useSeoMeta({
  title: post.title,
  description: post.description,
  ogType: 'article',
  articlePublishedTime: post.date,
  articleModifiedTime: post.updated ?? post.date
})
</script>

<template>
  <article class="mx-auto max-w-(--container-page) px-6 pt-10 pb-20 lg:px-10 xl:max-w-[66rem]">
    <NuxtLink to="/writing" class="inline-flex items-center gap-1 text-small text-muted hover:text-highlighted">
      <UIcon name="i-lucide-arrow-left" class="size-4" /> Writing
    </NuxtLink>

    <header class="mt-8 border-b border-default pb-8">
      <p class="flex flex-wrap gap-x-2 font-mono text-label uppercase text-dimmed">
        <span v-if="post.draft" class="text-(--splash-text)">Draft</span>
        <span v-for="tag in post.tags" :key="tag">{{ tag }}</span>
      </p>
      <h1 class="mt-3 font-display text-display text-highlighted">
        {{ post.title }}
      </h1>
      <p class="mt-4 max-w-prose text-toned">
        {{ post.description }}
      </p>
      <p class="mt-4 text-small text-muted">
        <time :datetime="post.date">{{ formatDate(post.date) }}</time>
        <template v-if="minutes">
          · {{ minutes }} min read
        </template>
        <template v-if="caseStudy">
          · <NuxtLink :to="caseStudy.path" class="underline hover:text-highlighted">{{ caseStudy.title }}</NuxtLink>
        </template>
      </p>
    </header>

    <ArticleBody :links="post.body?.toc?.links ?? []">
      <ContentRenderer :value="post" class="article-prose" />
    </ArticleBody>

    <nav v-if="newer || older" aria-label="More posts" class="mt-16 grid gap-4 border-t border-default pt-8 sm:grid-cols-2">
      <NuxtLink v-if="older" :to="older.path" class="group flex flex-col gap-1">
        <span class="font-mono text-label uppercase text-dimmed">← Older</span>
        <span class="font-display text-h3 text-highlighted group-hover:underline">{{ older.title }}</span>
      </NuxtLink>
      <NuxtLink v-if="newer" :to="newer.path" class="group flex flex-col gap-1 sm:col-start-2 sm:text-end">
        <span class="font-mono text-label uppercase text-dimmed">Newer →</span>
        <span class="font-display text-h3 text-highlighted group-hover:underline">{{ newer.title }}</span>
      </NuxtLink>
    </nav>

    <ArticleCta :booking="profile.booking" :email="profile.email" />
  </article>
</template>
