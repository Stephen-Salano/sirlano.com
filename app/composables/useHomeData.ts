// Everything the home page and the rail render, loaded in one request and prerendered with the page.
// Projects and posts are pages with bodies: only the card fields are selected, so the home payload stays small.
import type { ProjectsCollectionItem } from '@nuxt/content'

const projectCardFields = ['stem', 'path', 'title', 'summary', 'highlights', 'status', 'visibility', 'role', 'period', 'stack', 'repo', 'live', 'caseStudy', 'draft', 'order'] as const
export type ProjectCard = Pick<ProjectsCollectionItem, typeof projectCardFields[number]>

export async function useHomeData() {
  const { data, error } = await useAsyncData('home-data', async () => {
    const [profile, experience, projects, skills, education, principles, posts] = await Promise.all([
      queryCollection('profile').first(),
      queryCollection('experience').order('order', 'ASC').all(),
      queryCollection('projects').select(...projectCardFields).order('order', 'ASC').all(),
      queryCollection('skills').first(),
      queryCollection('education').first(),
      queryCollection('principles').first(),
      publishedPosts().select('path', 'title', 'description', 'date', 'tags', 'readingTime', 'cover', 'project', 'draft').limit(3).all()
    ])
    if (!profile || !skills || !education || !principles) {
      throw createError({ statusCode: 500, statusMessage: 'Site data is missing from content/data' })
    }
    return { profile, experience, projects, skills, education, principles, posts }
  })
  if (error.value || !data.value) {
    throw createError({ statusCode: 500, statusMessage: 'Could not load site data', fatal: true })
  }
  return data.value
}
