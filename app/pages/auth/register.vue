<template>
  <section class="min-h-screen grid md:grid-cols-2 bg-slate-50 dark:bg-slate-950">

    <!-- Left Brand (Register) -->
    <div class="relative hidden md:flex flex-col justify-center px-16 overflow-hidden
         bg-[url('/auth-illustration.png')] bg-cover bg-center text-slate-900">

      <!-- Soft optimistic overlay -->
      <div class="absolute inset-0
         bg-gradient-to-br
         from-white/90 via-[#eef4ff]/60 to-[#dfe9ff]/50
         dark:from-slate-950/95
         dark:via-slate-900/90
         dark:to-slate-800/85">
      </div>

      <!-- Subtle ambient blobs -->
      <div class="absolute -top-32 -left-32 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl"></div>
      <div class="absolute bottom-0 -right-32 w-96 h-96 bg-indigo-300/20 rounded-full blur-3xl"></div>

      <!-- Content -->
      <div class="relative z-10 animate-fade-in-up">
        <NuxtLink to="/" class="flex items-center gap-2 mb-10">
          <img src="/logo.png" alt="Taskio – Task Management Software" class="h-9 w-auto dark:hidden" />
          <img src="/logoDark.png" alt="Taskio – Task Management Software" class="h-8.5 w-auto dark:block hidden" />
        </NuxtLink>

        <h1 class="text-4xl font-bold leading-tight text-slate-900 dark:text-white">
          Start organizing<br />
          your work today.
        </h1>

        <p class="mt-4 max-w-md text-slate-600 dark:text-slate-300">
          Join thousands of teams using Taskio to manage tasks, track progress, and stay focused.
        </p>

        <!-- Value bullets -->
        <ul class="mt-8 space-y-3 text-slate-700 text-sm dark:text-slate-300">
          <li class="flex items-center gap-2">✨ Free to get started</li>
          <li class="flex items-center gap-2">⚡ Set up in minutes</li>
          <li class="flex items-center gap-2">🔒 Secure & reliable</li>
        </ul>
      </div>
    </div>

    <!-- Register Form -->
    <div class="flex items-center justify-center px-6 md:px-12">
      <div class="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 shadow-xl p-8">

        <!-- Heading -->
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">
          Create your Taskio account
        </h2>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Get started in just a few seconds.
        </p>

        <!-- Google signup -->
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
        <form @submit.prevent="createAccount" class="space-y-3">

          <!-- Full name -->
          <div>
            <label for="name" class="block mb-1 text-sm font-medium text-slate-700 dark:text-slate-300">
              Full name
            </label>
            <input id="name" type="text" placeholder="John Doe" class="auth-input" v-model="form.username" />
          </div>

          <!-- Email -->
          <div>
            <label for="email" class="block mb-1 text-sm font-medium text-slate-700 dark:text-slate-300">
              Email address
            </label>
            <input id="email" type="email" placeholder="example@gmail.com" class="auth-input" v-model="form.email" />
          </div>

          <!-- Password -->
          <div>
            <label for="password" class="block mb-1 text-sm font-medium text-slate-700 dark:text-slate-300">
              Password
            </label>

            <div class="relative">
              <input id="password" :type="showPassword ? 'text' : 'password'" placeholder="••••••••"
                class="auth-input pr-12" v-model="form.password" />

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


          <!-- Terms -->
          <label class="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
            <input type="checkbox" class="mt-0.5 rounded border-slate-300 dark:border-slate-600" />
            <span>
              I agree to the
              <NuxtLink to="/terms-condition" class="text-indigo-600 hover:underline">
                Terms
              </NuxtLink>
              and
              <NuxtLink to="/privacy-policy" class="text-indigo-600 hover:underline">
                Privacy Policy
              </NuxtLink>
            </span>
          </label>

          <!-- Submit -->
          <button type="submit" class="w-full rounded-lg bg-indigo-600 py-3 text-white font-medium
           hover:bg-indigo-700 transition cursor-pointer">
            Create account
          </button>

        </form>


        <!-- Footer -->
        <p class="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
          Already have an account?
          <NuxtLink to="/auth/login" class="text-indigo-600 font-medium hover:underline">
            Login
          </NuxtLink>
        </p>

      </div>
    </div>
  </section>
</template>
<script lang="ts" setup>
import { useFirebaseAuth } from '~/composables/useFirebaseAuth'
const { loginWithGoogle, registerWithEmail, user } = useFirebaseAuth();
const config = useRuntimeConfig()
const showPassword = ref(false)
const generalError = ref('')
const loading = ref(false)

interface Form {
  username: null | string
  email: null | string
  password: null | string
}

const form = reactive<Form>({
  username: "",
  email: "",
  password: ""
})

const login = async () => {
  await loginWithGoogle()
}
const createAccount = async () => {

  try {
    loading.value = true

    await registerWithEmail(
      form.email as string,
      form.password as string
    )
  } catch (err: any) {
    if (err.code === 'auth/email-already-in-use') {
      generalError.value = 'Email is already registered'
    } else {
      generalError.value = 'Something went wrong. Please try again.'
    }
  } finally {
    loading.value = false
  }
}
useSeoMeta({
  title: 'Sign Up – Taskio',
  ogTitle: 'Create Your Taskio Account',
  description: 'Sign up for Taskio and start organizing your work today.',
  ogDescription: 'Create a free Taskio account and get started.'
})
useHead({
  link: [
    {
      rel: 'canonical',
      href: config.public.appUrl + '/register'
    }
  ],
})
definePageMeta({
  layout: 'authentication'
})
</script>

<style></style>