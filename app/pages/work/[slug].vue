<script setup lang="ts">
// A case study: the project's frontmatter as the header, its body as the story. Only projects with caseStudy: true
// (and not drafts, unless useShowDrafts) have a page.
const route = useRoute()
const showDrafts = useShowDrafts()
const path = `/work/${String(route.params.slug)}`
const { profile } = await useHomeData()

const { data } = await useAsyncData(`case-${path}-${showDrafts}`, async () => {
  const project = await queryCollection('projects').path(path).first()
  if (!project || !project.caseStudy || (project.draft && !showDrafts)) return null
  const slug = path.split('/').pop() ?? ''
  const posts = await publishedPosts(showDrafts).where('project', '=', slug).select('path', 'title', 'description', 'date', 'tags', 'cover', 'project', 'draft').all()
  return { project, posts, slug }
})
if (!data.value) throw createError({ statusCode: 404, statusMessage: 'Case study not found', fatal: true })
const { project, posts, slug } = data.value

useSeoMeta({ title: project.title, description: project.summary })
</script>

<template>
  <article class="mx-auto max-w-(--container-page) px-6 pt-10 pb-20 lg:px-10 xl:max-w-[66rem]">
    <NuxtLink to="/#work" class="inline-flex items-center gap-1 text-small text-muted hover:text-highlighted">
      <UIcon name="i-lucide-arrow-left" class="size-4" /> All work
    </NuxtLink>

    <header class="mt-8">
      <p class="flex flex-wrap gap-x-2 font-mono text-label uppercase text-dimmed">
        <span v-if="project.draft" class="text-(--splash-text)">Draft</span>
        <span :class="project.status === 'live' ? 'text-success' : ''">● {{ statusLabel(project.status) }}</span>
        <span v-if="project.period">· {{ project.period }}</span>
        <span v-if="project.visibility === 'private'">· Private</span>
      </p>
      <h1 class="mt-3 font-display text-display text-highlighted">
        {{ project.title }}
      </h1>
      <p class="mt-4 max-w-prose text-body text-toned">
        {{ project.summary }}
      </p>

      <dl class="mt-8 grid gap-6 border-y border-default py-6 text-small sm:grid-cols-[1fr_2fr_auto]">
        <div>
          <dt class="font-mono text-label uppercase text-dimmed">
            Role
          </dt>
          <dd class="mt-1 text-toned">
            {{ project.role }}
          </dd>
        </div>
        <div>
          <dt class="font-mono text-label uppercase text-dimmed">
            Stack
          </dt>
          <dd class="mt-2 flex flex-wrap gap-1.5">
            <span v-for="item in project.stack" :key="item" class="border border-default px-2 py-0.5 font-mono text-label text-toned">{{ item }}</span>
          </dd>
        </div>
        <div v-if="project.live || project.repo">
          <dt class="font-mono text-label uppercase text-dimmed">
            Links
          </dt>
          <dd class="mt-1 flex flex-col gap-1">
            <a
v-if="project.live"
:href="project.live"
target="_blank"
rel="noopener"
class="inline-flex items-center gap-1 text-highlighted hover:underline">Live <UIcon name="i-lucide-arrow-up-right" class="size-4" /></a>
            <a
v-if="project.repo"
:href="project.repo"
target="_blank"
rel="noopener"
class="inline-flex items-center gap-1 text-highlighted hover:underline">Code <UIcon name="i-lucide-arrow-up-right" class="size-4" /></a>
          </dd>
        </div>
      </dl>
    </header>

    <div class="mt-10 border border-default">
      <HomeProjectCover :slug="slug" :title="project.title" />
    </div>

    <UAlert
      v-if="project.visibility === 'private'"
      class="mt-8"
      color="neutral"
      variant="subtle"
      icon="i-lucide-lock"
      title="Private codebase"
      description="I describe the architecture and the decisions, not the code or anyone's data."
    />

    <ArticleBody :links="project.body?.toc?.links ?? []">
      <ContentRenderer :value="project" class="article-prose" />
    </ArticleBody>

    <section v-if="posts.length" class="mt-16" aria-labelledby="build-log">
      <h2 id="build-log" class="font-display text-h2 text-highlighted">
        Build log
      </h2>
      <div class="divide-y divide-default">
        <PostRow v-for="post in posts" :key="post.path" :post="post" />
      </div>
    </section>

    <ArticleCta :booking="profile.booking" :email="profile.email" />
  </article>
</template>
