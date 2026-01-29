<template>
  <section class="min-h-screen bg-gray-50 dark:bg-gray-950 py-20 px-4">
    <UContainer>
      <UCard class="p-8 sm:p-12">
        <!-- Header -->
        <header class="mb-10">
          <h1
            class="text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100"
          >
            Terms & Conditions
          </h1>
          <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Last updated: {{ lastUpdated }}
          </p>
        </header>

        <UDivider class="mb-10" />

        <!-- Content -->
        <article class="space-y-10 text-gray-700 dark:text-gray-300">
          <p class="text-lg">
            Welcome to <strong>Taskio</strong>. By accessing or using our website
            and services, you agree to be bound by these Terms & Conditions.
            Please read them carefully.
          </p>

          <section>
            <h2 class="section-title">1. Acceptance of Terms</h2>
            <p>
              By using Taskio, you confirm that you have read, understood, and
              agreed to these Terms. If you do not agree, you may not use our
              services.
            </p>
          </section>

          <section>
            <h2 class="section-title">2. Description of Service</h2>
            <p>
              Taskio is a web-based task management and productivity platform
              designed to help individuals and teams organize their work
              efficiently.
            </p>
          </section>

          <section>
            <h2 class="section-title">3. User Accounts</h2>
            <p>
              You are responsible for maintaining the confidentiality of your
              account credentials and for all activities that occur under your
              account.
            </p>
          </section>

          <section>
            <h2 class="section-title">4. Acceptable Use</h2>
            <ul class="list-disc pl-6 space-y-2">
              <li>No unauthorized access or misuse of the service</li>
              <li>No illegal, harmful, or abusive content</li>
              <li>No interference with system security or performance</li>
            </ul>
          </section>

          <section>
            <h2 class="section-title">5. Subscription & Payments</h2>
            <p>
              Taskio may offer free and paid subscription plans. Pricing,
              features, and billing terms are described on the pricing page and
              may change at any time.
            </p>
          </section>

          <section>
            <h2 class="section-title">6. Intellectual Property</h2>
            <p>
              All content, trademarks, logos, and software associated with
              Taskio are the exclusive property of Taskio and may not be used
              without written permission.
            </p>
          </section>

          <section>
            <h2 class="section-title">7. Termination</h2>
            <p>
              We reserve the right to suspend or terminate accounts that violate
              these Terms or misuse the service.
            </p>
          </section>

          <section>
            <h2 class="section-title">8. Disclaimer</h2>
            <p>
              Taskio is provided on an “as is” and “as available” basis. We do
              not guarantee uninterrupted or error-free service.
            </p>
          </section>

          <section>
            <h2 class="section-title">9. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, Taskio shall not be liable
              for any indirect or consequential damages resulting from use of
              the service.
            </p>
          </section>

          <section>
            <h2 class="section-title">10. Changes to These Terms</h2>
            <p>
              We may update these Terms from time to time. Continued use of the
              service constitutes acceptance of the updated Terms.
            </p>
          </section>

          <section>
            <h2 class="section-title">11. Contact Us</h2>
            <p>
              If you have questions regarding these Terms, please contact us at
              <a
                href="mailto:support@taskio.site"
                class="text-primary-600 dark:text-primary-400 font-medium underline"
              >
                support@taskio.site
              </a>
              .
            </p>
          </section>
        </article>
      </UCard>
    </UContainer>
  </section>
</template>

<script lang="ts" setup>
const lastUpdated = 'January 15, 2026'

useHead({
  title: 'Terms & Conditions | Taskio',
  meta: [
    {
      name: 'description',
      content:
        'Read Taskio Terms & Conditions to understand your rights, responsibilities, and usage of our task management platform.'
    },
    { name: 'robots', content: 'index, follow' }
  ],
  link: [
    {
      rel: 'canonical',
      href: 'https://taskio.site/terms-condition'
    }
  ]
})
</script>

<style scoped>

</style>
