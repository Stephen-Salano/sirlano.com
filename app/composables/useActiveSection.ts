// The id of the section nearest the reading line (40% down the viewport), for the timeline dots and the nav.
export function useActiveSection(ids: readonly string[]) {
  const active = useState<string>('active-section', () => ids[0] ?? '')

  onMounted(() => {
    const visible = new Map<string, boolean>()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) visible.set(entry.target.id, entry.isIntersecting)
      const first = ids.find(id => visible.get(id))
      if (first) active.value = first
    }, { rootMargin: '-40% 0px -55% 0px' })

    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    onBeforeUnmount(() => observer.disconnect())
  })

  return active
}
