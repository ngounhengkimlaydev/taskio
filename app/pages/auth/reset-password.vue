<template>
  <section class="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-6">

    <div class="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 shadow-xl p-8">

      <!-- Logo -->
      <NuxtLink to="/" class="flex justify-center mb-6">
        <img src="/logo.png" class="h-9 dark:hidden" />
        <img src="/logoDark.png" class="h-8 hidden dark:block" />
      </NuxtLink>

      <!-- Heading -->
      <h2 class="text-2xl font-bold text-slate-900 dark:text-white text-center">
        Set a new password
      </h2>
      <p class="mt-2 text-sm text-slate-600 dark:text-slate-400 text-center">
        Enter your new password below.
      </p>

      <!-- FORM -->
      <form v-if="!success" class="mt-8 space-y-5" @submit.prevent="reset">

        <!-- New password -->
        <div>
          <label class="block mb-1 text-sm font-medium text-slate-700 dark:text-slate-300">
            New password
          </label>
          <input v-model="password" :type="show ? 'text' : 'password'" placeholder="••••••••" class="auth-input"
            required />
        </div>

        <!-- Confirm password -->
        <div>
          <label class="block mb-1 text-sm font-medium text-slate-700 dark:text-slate-300">
            Confirm password
          </label>
          <input v-model="confirm" :type="show ? 'text' : 'password'" placeholder="••••••••" class="auth-input"
            required />
        </div>

        <!-- Toggle -->
        <label class="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
          <input type="checkbox" v-model="show" />
          Show password
        </label>

        <button type="submit" :disabled="loading" class="w-full rounded-lg bg-indigo-600 py-3 text-white font-medium
                 hover:bg-indigo-700 transition
                 disabled:opacity-60 disabled:cursor-not-allowed">
          {{ loading ? 'Updating…' : 'Update password' }}
        </button>
      </form>

      <!-- SUCCESS -->
      <div v-else class="mt-8 text-center space-y-4">
        <p class="text-green-600 dark:text-green-400 text-sm">
          ✅ Your password has been reset successfully.
        </p>

        <NuxtLink to="/auth/login" class="inline-block text-indigo-600 hover:underline text-sm font-medium">
          Go to login
        </NuxtLink>
      </div>

      <!-- ERROR -->
      <p v-if="error" class="mt-4 text-sm text-red-600 dark:text-red-400 text-center">
        {{ error }}
      </p>

    </div>
  </section>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useFirebaseAuth } from '~/composables/useFirebaseAuth'

const router = useRouter()
const route = useRoute()
const { confirmResetPassword } = useFirebaseAuth()

const oobCode = route.query.oobCode as string

const password = ref('')
const confirm = ref('')
const show = ref(false)
const loading = ref(false)
const success = ref(false)
const error = ref('')

// onMounted(() => {
//   // 🔒 Block invalid access
//   if (!oobCode) {
//     router.replace('/auth/forgot-password')
//     return
//   }

//   const lang = route.query.lang as string | undefined
//   const defaultLang = 'en' // 👈 change if needed

//   // 🔁 Case 1: NO lang → add default lang
//   if (!lang) {
//     router.replace({
//       path: `/${defaultLang}${route.path}`,
//       query: route.query
//     })
//     return
//   }

//   // 🔁 Case 2: lang exists but path is not prefixed
//   if (!route.path.startsWith(`/${lang}`)) {
//     router.replace({
//       path: `/${lang}${route.path}`,
//       query: { ...route.query, lang: undefined }
//     })
//   }
// })

const reset = async () => {
  error.value = ''

  if (!oobCode) {
    error.value = 'Invalid or missing reset link.'
    return
  }

  if (password.value.length < 8) {
    error.value = 'Password must be at least 8 characters.'
    return
  }

  if (password.value !== confirm.value) {
    error.value = 'Passwords do not match.'
    return
  }

  try {
    loading.value = true
    await confirmResetPassword(oobCode, password.value)
    success.value = true
  } catch (err: any) {
    error.value = mapFirebaseError(err)
  } finally {
    loading.value = false
  }
}

const mapFirebaseError = (err: any) => {
  switch (err?.code) {
    case 'auth/expired-action-code':
      return 'This reset link has expired. Please request a new one.'
    case 'auth/invalid-action-code':
      return 'Invalid reset link.'
    case 'auth/weak-password':
      return 'Password is too weak.'
    default:
      return 'Failed to reset password. Please try again.'
  }
}

definePageMeta({
  layout: 'authentication',
  middleware: 'reset-password'
})

useSeoMeta({
  title: 'Reset Password – Taskio',
})
</script>
