// Posts that may be listed, newest first. Drafts are included in `pnpm dev` by default, and wherever the caller passes
// useShowDrafts() (a signed-in Studio editor). Prerendered lists (header, home, /writing) use the default, so a build
// lists published posts only.
export function publishedPosts(showDrafts: boolean = import.meta.dev) {
  const query = queryCollection('posts').order('date', 'DESC')
  return showDrafts ? query : query.where('draft', '=', false)
}

