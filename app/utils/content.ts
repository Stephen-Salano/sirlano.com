// Posts that may be listed, newest first. Drafts only with showDrafts (see useShowDrafts).
export function publishedPosts(showDrafts = false) {
  const query = queryCollection('posts').order('date', 'DESC')
  return showDrafts ? query : query.where('draft', '=', false)
}

