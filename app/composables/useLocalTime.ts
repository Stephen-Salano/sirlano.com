// Live "14:32" in a given IANA timezone. Empty during SSR and hydration (the server's clock and the visitor's
// differ), filled in once mounted, then updated every 30 seconds.
export function useLocalTime(timeZone: string) {
  const time = ref('')
  const format = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone })

  onMounted(() => {
    const tick = () => {
      time.value = format.format(new Date())
    }
    tick()
    const timer = window.setInterval(tick, 30_000)
    onBeforeUnmount(() => window.clearInterval(timer))
  })

  return time
}
