/**
 * Whether drafts may be shown: always in `pnpm dev`, and in a build only to someone signed in to Studio, so an editor
 * can preview a draft before publishing it. Studio sets `studio-session-check` on sign-in. Drafts aren't secret (every
 * row ships in the content database the browser downloads), so this cookie only decides what's previewed.
 */
export function useShowDrafts(): boolean {
  if (import.meta.dev) return true
  return useCookie<boolean | string | null>('studio-session-check').value === true
}
