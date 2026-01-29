<template>
  <AboutHero />
  <AboutMission />
  <AboutStory />
  <AboutCore />
  <AboutCTA />
</template>

<script lang="ts" setup>
import AboutCore from '~/components/about_section/aboutCore.vue';
import AboutCTA from '~/components/about_section/aboutCTA.vue';
import AboutHero from '~/components/about_section/aboutHero.vue';
import AboutMission from '~/components/about_section/aboutMission.vue';
import AboutStory from '~/components/about_section/aboutStory.vue';

const config = useRuntimeConfig()
const siteUrl = config.public.appUrl

useSeoMeta({
  title: 'About Us – Taskio',
  ogTitle: 'About Us – Taskio',
  description:
    'Learn more about Taskio, our mission, and how we help teams work smarter and stay organized.',
  ogDescription:
    'Discover the story behind Taskio and our mission to improve team productivity.'
})

useHead({
  link: [
    {
      rel: 'canonical',
      href: config.public.appUrl + '/about'
    }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About Taskio',
        url: `${siteUrl}/about`
      })
    }
  ]
})

</script>


<style></style>