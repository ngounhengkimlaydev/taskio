<template>
  <footer class="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
    <div class="container py-14 grid gap-10 md:grid-cols-4">

      <!-- Brand -->
      <div>
        <NuxtLink to="/" class="flex items-center gap-2">
          <img src="/logo.png" alt="Taskio – Task Management Software" class="h-8 w-auto dark:hidden" />
          <img src="/logoDark.png" alt="Taskio – Task Management Software" class="h-7.5 w-auto dark:block hidden" />
        </NuxtLink>
        <p class="mt-4 text-sm text-slate-600 dark:text-slate-400 max-w-xs">
          Taskio helps teams organize tasks, collaborate efficiently, and get work done faster.
        </p>
      </div>

      <!-- Product -->
      <div>
        <h4 class="text-sm font-semibold text-slate-900 dark:text-white mb-3">
          Product
        </h4>
        <ul class="space-y-2 text-sm text-slate-600 dark:text-slate-400">
          <li>
            <NuxtLink to="/pricing" class="hover:text-indigo-600">Pricing</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/auth/register" class="hover:text-indigo-600">Get Started</NuxtLink>
          </li>
          <!-- <li>
            <NuxtLink to="/trello-alternative" class="hover:text-indigo-600">Trello Alternative</NuxtLink>
          </li> -->
        </ul>
      </div>

      <!-- Company -->
      <div>
        <h4 class="text-sm font-semibold text-slate-900 dark:text-white mb-3">
          Company
        </h4>
        <ul class="space-y-2 text-sm text-slate-600 dark:text-slate-400">
          <li>
            <NuxtLink to="/about" class="hover:text-indigo-600">About Us</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/contact" class="hover:text-indigo-600">Contact</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/privacy-policy" class="hover:text-indigo-600">Privacy Policy</NuxtLink>
          </li>
        </ul>
      </div>

      <!-- Utilities -->
      <div>
        <h4 class="text-sm font-semibold text-slate-900 dark:text-white mb-3">
          Preferences
        </h4>

        <!-- Theme toggle -->
        <button @click="toggle" class="relative inline-flex h-7 w-14 items-center rounded-full
                 bg-indigo-100 dark:bg-indigo-900/40 transition-colors duration-300" aria-label="Toggle theme">
          <span class="inline-block h-6 w-6 transform rounded-full bg-white shadow
                   transition-transform duration-300
                   translate-x-1 dark:translate-x-7" />
          <span class="absolute left-1 text-xs">🌞</span>
          <span class="absolute right-1 text-xs">🌙</span>
        </button>
      </div>

    </div>

    <!-- Bottom bar -->
    <div class="border-t border-slate-200 dark:border-slate-800">
      <div class="container py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p class="text-sm text-slate-500">
          © {{ new Date().getFullYear() }} Taskio. All rights reserved.
        </p>
        <div class="flex gap-4 text-sm text-slate-500">
          <NuxtLink to="/terms" class="hover:text-indigo-600">Terms</NuxtLink>
          <NuxtLink to="/privacy-policy" class="hover:text-indigo-600">Privacy</NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<script lang="ts" setup>
const colorMode = useColorMode()

const toggle = () => {
  colorMode.preference =
    colorMode.preference === 'dark' ? 'light' : 'dark'
}
</script>
