<template>
  <section class="min-h-screen grid md:grid-cols-2 bg-slate-50 dark:bg-slate-950">

    <!-- Left Brand -->
    <div class="relative hidden md:flex flex-col justify-center px-16 overflow-hidden text-slate-900
         bg-[url('/auth-illustration.png')] bg-cover bg-center">

      <!-- Soft overlay (THIS is the key) -->
      <div class="absolute inset-0
         bg-gradient-to-br
         from-white/90 via-[#eef4ff]/60 to-[#dfe9ff]/50
         dark:from-slate-950/95
         dark:via-slate-900/90
         dark:to-slate-800/85">
      </div>

      <!-- Very subtle blobs (optional, soft only) -->
      <div class="absolute -top-32 -left-32 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl"></div>
      <div class="absolute bottom-0 -right-32 w-96 h-96 bg-indigo-300/20 rounded-full blur-3xl"></div>

      <!-- Content -->
      <div class="relative z-10 animate-fade-in-up">
        <NuxtLink to="/" class="flex items-center gap-2 mb-10">
          <img src="/logo.png" alt="Taskio – Task Management Software" class="h-9 w-auto dark:hidden" />
          <img src="/logoDark.png" alt="Taskio – Task Management Software" class="h-8.5 w-auto dark:block hidden" />
        </NuxtLink>

        <h1 class="text-4xl font-bold leading-tight text-slate-900 dark:text-white">
          Organize your work.<br />
          Get things done.
        </h1>

        <p class="mt-4 max-w-md text-slate-600 dark:text-slate-300">
          Taskio helps you plan tasks, track progress, and collaborate with your team — all in one place.
        </p>

        <!-- Feature bullets -->
        <ul class="mt-8 space-y-3 text-slate-700 dark:text-slate-300 text-sm">
          <li class="flex items-center gap-2">✅ Smart task management</li>
          <li class="flex items-center gap-2">🚀 Boost team productivity</li>
          <li class="flex items-center gap-2">📊 Clear progress tracking</li>
        </ul>
      </div>
    </div>



    <!-- Login Form -->
    <div class="flex items-center justify-center px-6 md:px-12">
      <div class="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 shadow-xl p-8">

        <!-- Heading -->
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">
          Login to Taskio
        </h2>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Welcome back! Please enter your details.
        </p>

        <!-- Google login -->
        <button @click="login" class="mt-6 w-full flex items-center justify-center gap-3 rounded-lg
             border border-slate-200 dark:border-slate-700
             bg-white dark:bg-slate-800
             py-3 text-sm font-medium text-slate-700 dark:text-slate-200
             hover:bg-slate-50 dark:hover:bg-slate-700 transition cursor-pointer">
          <UIcon name="material-icon-theme:google" size="xl" />
          Continue with Google
        </button>

        <!-- Divider -->
        <div class="relative my-6">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-slate-200 dark:border-slate-700"></div>
          </div>
          <div class="relative flex justify-center text-xs uppercase">
            <span class="bg-white dark:bg-slate-900 px-2 text-slate-500">
              or
            </span>
          </div>
        </div>

        <!-- Form -->
        <form class="space-y-3">
          <!-- Email -->
          <div>
            <label for="email" class="block mb-1 text-sm font-medium text-slate-700 dark:text-slate-300">
              Email address
            </label>
            <input v-model="form.email" id="email" type="email" placeholder="example@gmail.com" class="auth-input" />
          </div>

          <!-- Password -->
          <div>
            <label for="password" class="block mb-1 text-sm font-medium text-slate-700 dark:text-slate-300">
              Password
            </label>

            <div class="relative">
              <input id="password" :type="showPassword ? 'text' : 'password'" placeholder="••••••••"
                class="auth-input pr-12" />

              <!-- Toggle button -->
              <button type="button" @click="showPassword = !showPassword" class="absolute inset-y-0 right-3 flex items-center
             text-slate-500 hover:text-slate-700 dark:hover:text-slate-300" aria-label="Toggle password visibility">
                <span v-if="!showPassword">
                  <UIcon name="i-lucide-eye-off" />
                </span>
                <span v-else>
                  <UIcon name="i-lucide-eye" />
                </span>
              </button>
            </div>
          </div>

          <div class="flex justify-between items-center text-sm">
            <label class="flex items-center gap-2 text-slate-600 dark:text-slate-400">
              <input type="checkbox" class="rounded border-slate-300 dark:border-slate-600" />
              Remember me
            </label>
            <NuxtLink to="/auth/forgot-password" class="text-indigo-600 hover:underline">
              Forgot password?
            </NuxtLink>
          </div>
          <!-- Submit -->
          <button class="w-full rounded-lg bg-indigo-600 py-3 text-white font-medium
           hover:bg-indigo-700 transition cursor-pointer">
            Login
          </button>
        </form>
        <!-- Footer -->
        <p class="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
          Don’t have an account?
          <NuxtLink to="/auth/register" class="text-indigo-600 font-medium hover:underline">
            Create one
          </NuxtLink>
        </p>

      </div>
    </div>

  </section>
</template>
<script lang="ts" setup>
import { useFirebaseAuth } from '~/composables/useFirebaseAuth'
const { loginWithGoogle, user } = useFirebaseAuth();
const showPassword = ref(false)
const config = useRuntimeConfig()
interface Form {
  email: null | string
  password: null | string
}

const form = reactive<Form>({
  email: "",
  password: ""
})

const login = async () => {
  await loginWithGoogle()
}
definePageMeta({
  layout: 'authentication'
})


useSeoMeta({
  title: 'Login – Taskio',
  ogTitle: 'Login to Taskio',
  description: 'Log in to your Taskio account.',
  ogDescription: 'Access your Taskio workspace.'
})
useHead({
  link: [
    {
      rel: 'canonical',
      href: config.public.appUrl + '/login'
    }
  ],
})
</script>

<style scoped>
/* */
</style>