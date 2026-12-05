<script setup lang="ts">
const data = await useHomeData()

// The home tab reads "Stephen Salano | Full-stack Engineer": name first, so no site-name template here.
useHead({ titleTemplate: null })
useSeoMeta({
  title: 'Stephen Salano | Full-stack Engineer',
  description: 'Stephen Salano, full-stack engineer in Nairobi with a backend focus. Java, Spring Boot, Nuxt and PostgreSQL. Open to remote roles in EMEA.'
})

const sections = [
  { id: 'about', label: 'About', title: 'About' },
  { id: 'work', label: 'Work', title: 'Selected work' },
  { id: 'experience', label: 'Experience', title: 'Experience' },
  { id: 'how-i-work', label: 'Approach', title: 'How I work' },
  { id: 'skills', label: 'Skills', title: 'Skills' },
  { id: 'education', label: 'Education', title: 'Education' },
  { id: 'writing', label: 'Writing', title: 'Latest writing' }
] as const

// Marks the current section in the header nav.
useActiveSection([...sections.map(section => section.id), 'connect'])
</script>

<template>
  <div>
    <HomeHeroSection :profile="data.profile" />

    <!-- Lazy*/hydrate-never: static sections stay server-rendered HTML and load no JavaScript. -->
    <div class="mx-auto max-w-(--container-page) px-6 lg:px-10">
      <HomeSection v-bind="sections[0]">
        <div class="flex flex-col gap-4 text-toned">
          <p v-for="paragraph in data.profile.about" :key="paragraph">
            {{ paragraph }}
          </p>
        </div>
      </HomeSection>

      <HomeSection v-bind="sections[1]">
        <LazyHomeWorkSection hydrate-never :projects="data.projects" />
      </HomeSection>

      <HomeSection v-bind="sections[2]">
        <LazyHomeExperienceSection hydrate-never :items="data.experience" />
      </HomeSection>

      <HomeSection v-bind="sections[3]">
        <LazyHomePrinciplesSection hydrate-never :principles="data.principles" />
      </HomeSection>

      <HomeSection v-bind="sections[4]">
        <LazyHomeSkillsSection hydrate-never :skills="data.skills" />
      </HomeSection>

      <HomeSection v-bind="sections[5]">
        <LazyHomeEducationSection hydrate-never :education="data.education" />
      </HomeSection>

      <!-- Hidden until the first post is published. -->
      <HomeSection v-if="data.posts.length" v-bind="sections[6]">
        <div class="divide-y divide-default border-b border-default">
          <PostRow v-for="post in data.posts" :key="post.path" :post="post" />
        </div>
        <NuxtLink to="/writing" class="mt-6 inline-flex items-center gap-1 text-small text-highlighted hover:underline">
          All writing <UIcon name="i-lucide-arrow-right" class="size-4" />
        </NuxtLink>
      </HomeSection>
    </div>

    <LazyHomeConnectSection hydrate-never :profile="data.profile" />
  </div>
</template>
