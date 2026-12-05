<script setup lang="ts">
const props = defineProps<{ email: string }>()
const toast = useToast()

async function copy() {
  try {
    await navigator.clipboard.writeText(props.email)
    toast.add({ title: 'Email copied', description: props.email, icon: 'i-lucide-check', duration: 2500 })
  } catch {
    toast.add({ title: 'Could not copy', description: `Write to ${props.email}`, color: 'error' })
  }
}
</script>

<template>
  <UTooltip text="Copy email">
    <UButton
      icon="i-lucide-copy"
      color="neutral"
      variant="outline"
      :aria-label="`Copy ${email}`"
      @click="copy"
    />
  </UTooltip>
</template>
