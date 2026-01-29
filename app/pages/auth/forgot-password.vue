<template>
  <section class="min-h-screen grid md:grid-cols-2 bg-slate-50 dark:bg-slate-950">

    <!-- Left Brand (REUSE SAME) -->
    <div class="relative hidden md:flex flex-col justify-center px-16 overflow-hidden text-slate-900
             bg-[url('/auth-illustration.png')] bg-cover bg-center">
      <!-- Overlay -->
      <div class="absolute inset-0
           bg-gradient-to-br
           from-white/90 via-[#eef4ff]/60 to-[#dfe9ff]/50
           dark:from-slate-950/95
           dark:via-slate-900/90
           dark:to-slate-800/85">
      </div>

      <!-- Blobs -->
      <div class="absolute -top-32 -left-32 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl"></div>
      <div class="absolute bottom-0 -right-32 w-96 h-96 bg-indigo-300/20 rounded-full blur-3xl"></div>

      <!-- Content -->
      <div class="relative z-10 animate-fade-in-up">
        <NuxtLink to="/" class="flex items-center gap-2 mb-10">
          <img src="/logo.png" class="h-9 w-auto dark:hidden" />
          <img src="/logoDark.png" class="h-8.5 w-auto dark:block hidden" />
        </NuxtLink>

        <h1 class="text-4xl font-bold leading-tight text-slate-900 dark:text-white">
          Forgot your password?
        </h1>

        <p class="mt-4 max-w-md text-slate-600 dark:text-slate-300">
          No worries — we’ll help you reset it and get back to your work.
        </p>
      </div>
    </div>

    <!-- Forgot Password Form -->
    <div class="flex items-center justify-center px-6 md:px-12">
      <div class="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 shadow-xl p-8">

        <!-- Heading -->
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">
          Reset your password
        </h2>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Enter your email address and we’ll send you a reset link.
        </p>

        <!-- Form -->
        <!-- Form -->
        <form v-if="!success" class="mt-8 space-y-5" @submit.prevent="sendReset">
          <div>
            <label for="email" class="block mb-1 text-sm font-medium text-slate-700 dark:text-slate-300">
              Email address
            </label>
            <input id="email" v-model="email" type="email" placeholder="example@gmail.com" class="auth-input"
              required />
          </div>

          <button type="submit" :disabled="loading" class="w-full rounded-lg bg-indigo-600 py-3 text-white font-medium
           hover:bg-indigo-700 transition
           disabled:opacity-60 disabled:cursor-not-allowed">
            {{ loading ? 'Sending…' : 'Send reset link' }}
          </button>
        </form>

        <!-- SUCCESS STATE -->
        <div v-else class="mt-8 text-center space-y-4">
          <p class="text-sm text-green-600 dark:text-green-400">
            ✅ We’ve sent a password reset link to<br />
            <strong>{{ email }}</strong>
          </p>

          <button @click="resend" :disabled="cooldown > 0"
            class="text-sm text-indigo-600 hover:underline disabled:opacity-50">
            Resend email
            <span v-if="cooldown > 0">({{ cooldown }}s)</span>
          </button>
        </div>
        <!-- ERROR MESSAGE -->
        <p v-if="errorMessage" class="mt-4 text-sm text-red-600 dark:text-red-400 text-center">
          {{ errorMessage }}
        </p>
        <!-- Footer -->
        <p class="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
          Remember your password?
          <NuxtLink to="/auth/login" class="text-indigo-600 font-medium hover:underline">
            Back to login
          </NuxtLink>
        </p>

      </div>
    </div>

  </section>
</template>
<script lang="ts" setup>
import { ref } from 'vue'
import { useFirebaseAuth } from '~/composables/useFirebaseAuth'

const { resetPassword } = useFirebaseAuth()

const email = ref('')
const loading = ref(false)
const success = ref(false)
const errorMessage = ref('')
const cooldown = ref(0)

let timer: any = null

const sendReset = async () => {
  errorMessage.value = ''
  loading.value = true

  try {
    await resetPassword(email.value)
    success.value = true
    startCooldown()
  } catch (err: any) {
    errorMessage.value = mapFirebaseError(err)
  } finally {
    loading.value = false
  }
}

const resend = async () => {
  if (cooldown.value > 0) return
  await sendReset()
}

const startCooldown = () => {
  cooldown.value = 60
  timer = setInterval(() => {
    cooldown.value--
    if (cooldown.value <= 0) clearInterval(timer)
  }, 1000)
}

// Friendly error messages
const mapFirebaseError = (err: any) => {
  switch (err?.code) {
    case 'auth/user-not-found':
      return 'No account found with this email.'
    case 'auth/invalid-email':
      return 'Please enter a valid email address.'
    case 'auth/too-many-requests':
      return 'Too many attempts. Please try again later.'
    default:
      return 'Failed to send reset email. Please try again.'
  }
}

definePageMeta({
  layout: 'authentication'
})

useSeoMeta({
  title: 'Forgot Password – Taskio',
  ogTitle: 'Reset your Taskio password',
  description: 'Reset your Taskio account password.',
  ogDescription: 'Request a password reset link for your Taskio account.'
})
</script>
