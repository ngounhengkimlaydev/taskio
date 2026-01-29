<template>
  <Hero />
  <ReadyToUse />
  <Feature />
  <PricingView />
  <Comparison />
</template>

<script lang="ts" setup>
import Comparison from '~/components/comparison.vue';
import Feature from '~/components/feature.vue';
import Hero from '~/components/hero.vue';
import PricingView from '~/components/pricingView.vue';

const config = useRuntimeConfig();
const siteUrl = config.public.appUrl
useHead({
  title: 'Taskio – Organize Tasks. Get Things Done.',
  meta: [
    {
      name: 'description',
      content:
        'Taskio is a modern task and project management platform that helps teams plan, track, and complete work efficiently.'
    },
    {
      property: 'og:title',
      content: 'Taskio – Task & Project Management'
    },
    { property: 'og:image', content: '/og-image.png' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:image', content: '/og-image.png' },
    {
      property: 'og:description',
      content:
        'Manage projects, collaborate with your team, and stay productive with Taskio.'
    },
    {
      property: 'og:url',
      content: siteUrl
    },
    {
      property: 'og:type',
      content: 'website'
    },
  ],
  link: [{ rel: 'canonical', href: siteUrl }],
  script: [

    /* =========================
       Software Application (SaaS)
    ========================= */
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        '@id': `${siteUrl}#software`,
        name: 'Taskio',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        image: `${siteUrl}/og-image.png`,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD'
        },
        publisher: {
          '@id': `${siteUrl}#organization`
        }
      })
    },



    /* =========================
       Navigation / Menu
    ========================= */
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', url: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'About Us', url: `${siteUrl}/about` },
          { '@type': 'ListItem', position: 3, name: 'Pricing', url: `${siteUrl}/pricing` },
          { '@type': 'ListItem', position: 4, name: 'Contact', url: `${siteUrl}/contact` },
          { '@type': 'ListItem', position: 5, name: 'Login', url: `${siteUrl}/auth/login` },
          { '@type': 'ListItem', position: 6, name: 'Register', url: `${siteUrl}/auth/register` }
        ]
      })
    }
  ]
})

</script>

<style></style>