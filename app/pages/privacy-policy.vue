<template>
  <section class="min-h-screen bg-gray-50 dark:bg-gray-950 py-20 px-4">
    <UContainer>
      <header class="mb-12">
        <h1
          class="text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100"
        >
          Privacy Policy
        </h1>
        <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Last updated: {{ lastUpdated }}
        </p>
      </header>

      <article class="space-y-10 text-gray-700 dark:text-gray-300">
        <p class="text-lg">
          This Privacy Policy explains how <strong>Taskio</strong> collects,
          uses, and protects your information when you use our website and
          services.
        </p>

        <section>
          <h2 class="section-title">1. Information We Collect</h2>
          <p>
            We may collect personal information such as your name, email
            address, and account details when you register or use our services.
          </p>
        </section>

        <section>
          <h2 class="section-title">2. How We Use Your Information</h2>
          <ul class="list-disc pl-6 space-y-2">
            <li>To provide and improve our services</li>
            <li>To communicate with you</li>
            <li>To ensure security and prevent abuse</li>
          </ul>
        </section>

        <section>
          <h2 class="section-title">3. Cookies & Tracking</h2>
          <p>
            Taskio may use cookies and similar technologies to improve user
            experience, analyze usage, and enhance performance.
          </p>
        </section>

        <section>
          <h2 class="section-title">4. Data Sharing</h2>
          <p>
            We do not sell your personal data. We may share data with trusted
            service providers strictly for operating the platform.
          </p>
        </section>

        <section>
          <h2 class="section-title">5. Data Security</h2>
          <p>
            We take reasonable measures to protect your information, but no
            method of transmission over the internet is 100% secure.
          </p>
        </section>

        <section>
          <h2 class="section-title">6. Your Rights</h2>
          <p>
            You have the right to access, update, or delete your personal data.
            Please contact us if you wish to exercise these rights.
          </p>
        </section>

        <section>
          <h2 class="section-title">7. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Continued use
            of the service means acceptance of the updated policy.
          </p>
        </section>

        <section>
          <h2 class="section-title">8. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, contact us at
            <a
              href="mailto:support@taskio.site"
              class="text-primary-600 dark:text-primary-400 underline"
            >
              support@taskio.site
            </a>
          </p>
        </section>
      </article>
    </UContainer>
  </section>
</template>

<script lang="ts" setup>
const lastUpdated = 'January 15, 2026'

useHead({
  title: 'Privacy Policy | Taskio',
  meta: [
    {
      name: 'description',
      content:
        'Learn how Taskio collects, uses, and protects your personal data. Read our Privacy Policy for full details.'
    },
    { name: 'robots', content: 'index, follow' }
  ],
  link: [
    {
      rel: 'canonical',
      href: 'https://taskio.site/privacy-policy'
    }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Privacy Policy',
        url: 'https://taskio.site/privacy-policy',
        isPartOf: {
          '@type': 'WebSite',
          name: 'Taskio',
          url: 'https://taskio.site'
        }
      })
    }
  ]
})
</script>

<style scoped>

</style>
