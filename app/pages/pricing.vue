<template>
  <PricingHero />
  <PricingCore />
  <PricingComparison />
  <PricingFAQ />
  <PricingCTA />
</template>

<script lang="ts" setup>
import PricingComparison from '~/components/pricing_section/pricingComparison.vue';
import PricingCore from '~/components/pricing_section/pricingCore.vue';
import PricingFAQ from '~/components/pricing_section/pricingFAQ.vue';
import PricingCTA from '~/components/pricing_section/pricingCTA.vue';
import PricingHero from '~/components/pricing_section/pricingHero.vue';
const config = useRuntimeConfig()
const siteUrl = config.public.appUrl
useSeoMeta({
  title: 'Pricing – Taskio',
  ogTitle: 'Taskio Pricing – Simple & Flexible Plans',
  description:
    'Explore Taskio pricing plans. Start free and upgrade as your team grows.',
  ogDescription:
    'Simple and transparent pricing for teams of all sizes.'
})

useHead({
  link: [
    {
      rel: 'canonical',
      href: config.public.appUrl + '/pricing'
    }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Taskio Pricing',
        about: {
          '@id': `${config.public.appUrl}#software`
        }
      })
    }
  ]
})

</script>

<style></style>