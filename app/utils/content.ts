// Posts that may be shown: drafts only appear in `pnpm dev` (and in Studio's preview), never in a build.
export function publishedPosts() {
  const query = queryCollection('posts').order('date', 'DESC')
  return import.meta.dev ? query : query.where('draft', '=', false)
}

