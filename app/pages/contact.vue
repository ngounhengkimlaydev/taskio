<template>
  <ContactHero />
  <ContactOption />
  <ContactForm />
  <ContactCTA />
</template>

<script lang="ts" setup>
import ContactCTA from '~/components/contact_section/contactCTA.vue';
import ContactForm from '~/components/contact_section/contactForm.vue';
import ContactHero from '~/components/contact_section/contactHero.vue';
import ContactOption from '~/components/contact_section/contactOption.vue';

const config = useRuntimeConfig()
const siteUrl = config.public.appUrl
useSeoMeta({
  title: 'Contact Us – Taskio',
  ogTitle: 'Contact Taskio',
  description:
    'Get in touch with the Taskio team. We’re here to help you succeed.',
  ogDescription:
    'Contact Taskio for support, sales inquiries, or feedback.'
})

useHead({
  link: [
    {
      rel: 'canonical',
      href: config.public.appUrl + '/contact'
    }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact Taskio',
        url: `${siteUrl}/contact`
      })
    }
  ]
})

</script>

<style></style>