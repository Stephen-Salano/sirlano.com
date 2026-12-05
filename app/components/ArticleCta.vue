<script setup lang="ts">
// Ends every case study and post: the two ways to reach me.
defineProps<{ booking: string, email: string }>()
</script>

<template>
  <aside class="mt-16 flex flex-col gap-4 border border-default bg-elevated p-6 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <p class="font-display text-h3 text-highlighted">
        Want to talk about this?
      </p>
      <p class="text-small text-toned">
        A 30-minute call or a short email both work.
      </p>
    </div>
    <div class="flex shrink-0 gap-2">
      <UButton
:to="booking"
target="_blank"
rel="noopener"
icon="i-lucide-calendar"
label="Book a call" />
      <UButton
:to="mailto(email)"
icon="i-lucide-mail"
label="Email"
color="neutral"
variant="outline" />
    </div>
  </aside>
</template>
