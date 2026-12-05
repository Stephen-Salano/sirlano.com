<script setup lang="ts">
const data = await useHomeData()

useSeoMeta({
  title: 'Backend Engineer in Nairobi',
  description: 'Stephen Salano, backend engineer in Nairobi. Java, Spring Boot and PostgreSQL. Open to remote backend roles in EMEA.'
})

// The order of the timeline. Writing joins it once the first post exists (M3).
const sections = [
  { id: 'about', label: 'About', title: 'About' },
  { id: 'work', label: 'Work', title: 'Selected work' },
  { id: 'experience', label: 'Experience', title: 'Experience' },
  { id: 'how-i-work', label: 'Approach', title: 'How I work' },
  { id: 'skills', label: 'Skills', title: 'Skills' },
  { id: 'education', label: 'Education', title: 'Education & certifications' }
] as const

const active = useActiveSection(sections.map(section => section.id))
</script>

<template>
  <div>
    <HomeHeroSection :profile="data.profile" />

    <div class="mx-auto max-w-[56rem] px-6 lg:px-10">
      <div class="spine relative">
        <div class="spine__track" aria-hidden="true">
          <div class="spine__fill" />
        </div>

        <HomeSection v-bind="sections[0]" :active="active === 'about'">
          <div class="flex flex-col gap-4 text-toned">
            <p v-for="paragraph in data.profile.about" :key="paragraph">
              {{ paragraph }}
            </p>
          </div>
        </HomeSection>

        <HomeSection v-bind="sections[1]" :active="active === 'work'">
          <LazyHomeWorkSection hydrate-never :projects="data.projects" />
        </HomeSection>

        <HomeSection v-bind="sections[2]" :active="active === 'experience'">
          <LazyHomeExperienceSection hydrate-never :items="data.experience" />
        </HomeSection>

        <HomeSection v-bind="sections[3]" :active="active === 'how-i-work'">
          <LazyHomePrinciplesSection hydrate-never :principles="data.principles" />
        </HomeSection>

        <HomeSection v-bind="sections[4]" :active="active === 'skills'">
          <LazyHomeSkillsSection hydrate-never :skills="data.skills" />
        </HomeSection>

        <HomeSection v-bind="sections[5]" :active="active === 'education'">
          <LazyHomeEducationSection hydrate-never :education="data.education" />
        </HomeSection>
      </div>
    </div>

    <!-- Lazy*/hydrate-never (here and above): static sections stay server-rendered HTML and load no JavaScript. -->
    <LazyHomeConnectSection hydrate-never :profile="data.profile" />
  </div>
</template>

<style scoped>
/*
 * The timeline spine: one line down the dot column (HomeSection's grid), from the first dot to the last.
 * The fill grows with scroll through the timeline (CSS scroll-driven animation); without support it stays hidden
 * and only the active dot (useActiveSection) marks progress.
 */
.spine {
  --spine-x: 0.625rem;
  view-timeline-name: --spine;
}

@media (min-width: 48rem) {
  .spine {
    --spine-x: 10rem;
  }
}

.spine__track {
  position: absolute;
  top: 3.5rem;
  bottom: 3.5rem;
  left: var(--spine-x);
  width: 2px;
  translate: -50% 0;
  background: var(--ui-border);
  border-radius: 2px;
}

.spine__fill {
  display: none;
  height: 100%;
  background: var(--splash);
  transform-origin: top;
  border-radius: 2px;
}

@keyframes spine-fill {
  from {
    transform: scaleY(0);
  }
}

@supports (animation-timeline: view()) {
  .spine__fill {
    display: block;
    animation: spine-fill linear both;
    animation-timeline: --spine;
    animation-range: entry 40% exit 60%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .spine__fill {
    display: none;
  }
}
</style>
