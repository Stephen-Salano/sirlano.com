// Everything the home page and the rail render, loaded in one request and prerendered with the page.
export async function useHomeData() {
  const { data, error } = await useAsyncData('home-data', async () => {
    const [profile, experience, projects, skills, education, principles] = await Promise.all([
      queryCollection('profile').first(),
      queryCollection('experience').order('order', 'ASC').all(),
      queryCollection('projects').order('order', 'ASC').all(),
      queryCollection('skills').first(),
      queryCollection('education').first(),
      queryCollection('principles').first()
    ])
    if (!profile || !skills || !education || !principles) {
      throw createError({ statusCode: 500, statusMessage: 'Site data is missing from content/data' })
    }
    return { profile, experience, projects, skills, education, principles }
  })
  if (error.value || !data.value) {
    throw createError({ statusCode: 500, statusMessage: 'Could not load site data', fatal: true })
  }
  return data.value
}
