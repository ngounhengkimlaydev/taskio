<template>
  <header
    class="sticky top-0 z-50 backdrop-blur bg-white/80 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800">
    <nav class="container flex items-center justify-between h-16" aria-label="Main navigation">
      <!-- Logo -->
      <NuxtLink to="/" class="flex items-center gap-2">
        <img src="/logo.png" alt="Taskio – Task Management Software" class="h-8 w-auto dark:hidden" />
        <img src="/logoDark.png" alt="Taskio – Task Management Software" class="h-7.5 w-auto dark:block hidden" />
      </NuxtLink>

      <!-- Main menu -->
      <ul class="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
        <li>
          <NuxtLink to="/" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
            {{ $t('home') }}
          </NuxtLink>
        </li>
        <li>
          <NuxtLink to="/about" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
            {{ $t('about_us') }}
          </NuxtLink>
        </li>
        <li>
          <NuxtLink to="/pricing" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
            {{ $t('pricing') }}
          </NuxtLink>
        </li>
        <li>
          <NuxtLink to="/contact" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
            {{ $t('contact') }}
          </NuxtLink>
        </li>
      </ul>

      <!-- Right actions -->
      <div class="flex items-center gap-4">
        <!-- Language -->
        <UDropdownMenu :items="lang" :content="{ align: 'end', side: 'bottom', sideOffset: 10 }"
          :ui="{ content: 'w-40' }">
          <UButton aria-label="Change language" variant="ghost" class="rounded-full">
            <UIcon name="i-lucide-languages" />
          </UButton>
        </UDropdownMenu>

        <!-- Login -->
        <NuxtLink to="/auth/login"
          class="hidden sm:inline text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition">
          {{ $t('login') }}
        </NuxtLink>

        <!-- Primary CTA -->
        <NuxtLink to="/auth/register" class="inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2
                 text-sm font-medium text-white
                 hover:bg-indigo-700 transition shadow">
          Get Started
        </NuxtLink>
      </div>
    </nav>
  </header>
</template>


<script lang="ts" setup>
import type { DropdownMenuItem } from '@nuxt/ui'
const { setLocale, locale } = useI18n()
const lang = computed<DropdownMenuItem[]>(() => [
  {
    label: $t('lang.en'),
    icon: 'circle-flags:en',
    onSelect: () => setLocale('en')
  },
  {
    label: $t('lang.zh'),
    icon: 'circle-flags:cn',
    onSelect: () => setLocale('zh')
  },
  {
    label: $t('lang.km'),
    icon: 'circle-flags:lang-km',
    onSelect: () => setLocale('km')
  },
])
</script>

<style></style>