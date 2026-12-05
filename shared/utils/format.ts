// Pure display helpers, shared by the app and covered by unit tests.

export type ProjectStatus = 'shipped' | 'live' | 'in-progress' | 'completed'

const statusLabels: Record<ProjectStatus, string> = {
  'live': 'Live',
  'shipped': 'Shipped',
  'in-progress': 'In progress',
  'completed': 'Completed'
}

export function statusLabel(status: ProjectStatus): string {
  return statusLabels[status]
}

/** "Sep 2026 – Present"; the year is written once when both ends share it: "Jul – Dec 2022". */
export function dateRange(start: string, end: string): string {
  const [startMonth, startYear] = start.split(' ')
  const [endMonth, endYear] = end.split(' ')
  if (end !== 'Present' && startYear && startYear === endYear) return `${startMonth} – ${endMonth} ${endYear}`
  return `${start} – ${end}`
}

/** "mailto:" link with an optional subject, encoded. */
export function mailto(email: string, subject?: string): string {
  return subject ? `mailto:${email}?subject=${encodeURIComponent(subject)}` : `mailto:${email}`
}

/** "5 Dec 2026" from an ISO date, in UTC so the server and the browser agree. */
export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso))
}
