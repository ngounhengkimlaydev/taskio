export default defineNuxtRouteMiddleware((to) => {
  const oobCode = to.query.oobCode as string | undefined

  // 🔒 No token → block access
  if (!oobCode) {
    return navigateTo('/auth/forgot-password', { replace: true })
  }
})
