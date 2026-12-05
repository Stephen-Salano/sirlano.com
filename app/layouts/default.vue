<script setup lang="ts">
const { profile, posts } = await useHomeData()

useHead({ link: [{ rel: 'alternate', type: 'application/rss+xml', title: 'Stephen Salano: Writing', href: '/rss.xml' }] })
</script>

<template>
  <!--
    Mobile/tablet: header, profile block, page, footer (stacked).
    Desktop (lg+): the rail hugs the left edge at every width and stays in view (sticky, full height) while the right
    column scrolls. Only the content inside the right column is width-capped and centred.
  -->
  <div id="top" class="flex flex-col lg:grid lg:grid-cols-[var(--container-rail)_minmax(0,1fr)] lg:grid-rows-[auto_1fr_auto]">
    <SiteHeader :booking="profile.booking" :has-writing="posts.length > 0" class="lg:col-start-2 lg:row-start-1 print:hidden" />
    <ProfileRail :profile="profile" class="lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:self-start print:hidden" />
    <main class="min-w-0 lg:col-start-2 lg:row-start-2">
      <slot />
    </main>
    <LazySiteFooter hydrate-never :profile="profile" class="lg:col-start-2 lg:row-start-3 print:hidden" />
  </div>
</template>
