<script setup lang="ts">
// The résumé as plain HTML from the same YAML as the home page: readable by ATS parsers and language models, and it
// prints cleanly (rail, header and footer are hidden in print). The PDF is the designed version.
const data = await useHomeData()
const { profile } = data

useSeoMeta({
  title: 'Résumé',
  description: `${profile.name}, ${profile.role.toLowerCase()} in ${profile.location}. Experience, projects, skills and education.`
})
</script>

<template>
  <article class="resume mx-auto max-w-(--container-page) px-6 pt-10 pb-20 lg:px-10 print:max-w-none print:p-0">
    <header class="flex flex-col gap-4 border-b border-default pb-8 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="font-display text-display text-highlighted">
          {{ profile.name }}
        </h1>
        <p class="mt-1 text-toned">
          {{ profile.role }} · {{ profile.location }} · {{ profile.availability }}
        </p>
        <p class="mt-2 flex flex-wrap gap-x-3 text-small text-muted">
          <a :href="mailto(profile.email)" class="hover:text-highlighted">{{ profile.email }}</a>
          <a href="https://sirlano.com" class="hover:text-highlighted">sirlano.com</a>
          <a
v-for="link in profile.links"
:key="link.href"
:href="link.href"
class="hover:text-highlighted">{{ link.href.replace('https://', '').replace('www.', '') }}</a>
        </p>
      </div>
      <UButton
:to="profile.resume"
external
download
icon="i-lucide-download"
label="Download PDF"
class="self-start print:hidden" />
    </header>

    <section class="mt-8" aria-labelledby="summary">
      <h2 id="summary" class="resume__h2">
        Summary
      </h2>
      <p class="text-toned">
        {{ profile.hero.pitch }} {{ profile.about[2] }}
      </p>
    </section>

    <section class="mt-10" aria-labelledby="experience">
      <h2 id="experience" class="resume__h2">
        Experience
      </h2>
      <div v-for="job in data.experience" :key="job.company" class="resume__item">
        <div class="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
          <h3 class="font-medium text-highlighted">
            {{ job.role }}, {{ job.company }}
          </h3>
          <p class="text-small text-muted tabular-nums">
            {{ dateRange(job.start, job.end) }} · {{ job.location }}
          </p>
        </div>
        <p class="mt-1 text-small text-toned">
          {{ job.summary }}
        </p>
        <ul v-if="job.highlights.length" class="mt-2 list-disc ps-5 text-small text-toned">
          <li v-for="line in job.highlights" :key="line">
            {{ line }}
          </li>
        </ul>
        <p v-if="job.stack.length" class="mt-2 text-small text-muted">
          {{ job.stack.join(', ') }}
        </p>
      </div>
    </section>

    <section class="mt-10" aria-labelledby="projects">
      <h2 id="projects" class="resume__h2">
        Projects
      </h2>
      <div v-for="project in data.projects" :key="project.stem" class="resume__item">
        <div class="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
          <h3 class="font-medium text-highlighted">
            {{ project.title }}
            <span class="font-normal text-muted">· {{ project.role }}</span>
          </h3>
          <p class="text-small text-muted">
            {{ statusLabel(project.status) }}<template v-if="project.period">
              · {{ project.period }}
            </template>
          </p>
        </div>
        <p class="mt-1 text-small text-toned">
          {{ project.summary }}
        </p>
        <ul class="mt-2 list-disc ps-5 text-small text-toned">
          <li v-for="line in project.highlights" :key="line">
            {{ line }}
          </li>
        </ul>
        <p class="mt-2 text-small text-muted">
          {{ project.stack.join(', ') }}
        </p>
      </div>
    </section>

    <section class="mt-10" aria-labelledby="skills">
      <h2 id="skills" class="resume__h2">
        Skills
      </h2>
      <dl class="grid gap-2 text-small sm:grid-cols-[12rem_minmax(0,1fr)]">
        <template v-for="group in data.skills.groups" :key="group.label">
          <dt class="font-medium text-highlighted">
            {{ group.label }}
          </dt>
          <dd class="text-toned">
            {{ group.items.map(item => item.name).join(', ') }}
          </dd>
        </template>
      </dl>
    </section>

    <section class="mt-10" aria-labelledby="education">
      <h2 id="education" class="resume__h2">
        Education
      </h2>
      <div v-for="degree in data.education.degrees" :key="degree.title" class="resume__item">
        <h3 class="font-medium text-highlighted">
          {{ degree.title }}, {{ degree.school }}
        </h3>
      </div>
      <p class="mt-4 text-small text-toned">
        Languages: {{ profile.languages.join(', ') }}
      </p>
    </section>
  </article>
</template>

<style scoped>
.resume__h2 {
  margin-bottom: 1rem;
  font-family: var(--font-mono);
  font-size: var(--text-label);
  letter-spacing: var(--text-label--letter-spacing);
  text-transform: uppercase;
  color: var(--ui-text-dimmed);
}

.resume__item + .resume__item {
  margin-top: 1.5rem;
}

@media print {
  .resume__item {
    break-inside: avoid;
  }
}
</style>
