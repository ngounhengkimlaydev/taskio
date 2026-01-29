<template>
  <section class="py-24 bg-slate-50 dark:bg-slate-950">
    <div class="container">

      <!-- Heading -->
      <div
        class="text-center max-w-2xl mx-auto"
        data-aos="fade-up"
      >
        <h2 class="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
          Why Teams Choose Taskio Over Trello
        </h2>
        <p class="mt-4 text-slate-600 dark:text-slate-400">
          A simple, powerful alternative built for teams that want clarity without complexity.
        </p>
      </div>

      <!-- Comparison Table -->
      <div
        class="mt-16 overflow-x-auto"
        data-aos="fade-up"
        data-aos-delay="150"
      >
        <div class="min-w-[640px] rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
          <table class="w-full text-sm">
            <thead class="bg-slate-100 dark:bg-slate-800">
              <tr>
                <th class="px-6 py-4 text-left font-medium text-slate-600 dark:text-slate-300">
                  Feature
                </th>
                <th class="px-6 py-4 text-center font-semibold text-indigo-600">
                  Taskio
                </th>
                <th class="px-6 py-4 text-center font-medium text-slate-600 dark:text-slate-300">
                  Trello
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
              <tr>
                <td class="px-6 py-4">Built-in analytics</td>
                <td class="px-6 py-4 text-center text-green-600">✔</td>
                <td class="px-6 py-4 text-center text-red-500">✖</td>
              </tr>
              <tr>
                <td class="px-6 py-4">Simple & clean UI</td>
                <td class="px-6 py-4 text-center text-green-600">✔</td>
                <td class="px-6 py-4 text-center text-green-600">✔</td>
              </tr>
              <tr>
                <td class="px-6 py-4">Team collaboration</td>
                <td class="px-6 py-4 text-center text-green-600">✔</td>
                <td class="px-6 py-4 text-center text-green-600">✔</td>
              </tr>
              <tr>
                <td class="px-6 py-4">Reports & exports</td>
                <td class="px-6 py-4 text-center text-green-600">✔</td>
                <td class="px-6 py-4 text-center text-red-500">✖</td>
              </tr>
              <tr>
                <td class="px-6 py-4">Pricing transparency</td>
                <td class="px-6 py-4 text-center text-green-600">✔</td>
                <td class="px-6 py-4 text-center text-red-500">✖</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- CTA -->
      <div
        class="mt-12 text-center"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        <NuxtLink
          to="/auth/register"
          class="inline-flex items-center rounded-lg bg-indigo-600
                 px-6 py-3 text-white font-medium
                 hover:bg-indigo-700 transition shadow"
        >
          Try Taskio Free
        </NuxtLink>
      </div>

    </div>
  </section>
</template>
