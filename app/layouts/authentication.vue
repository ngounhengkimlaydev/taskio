<template>
  <div class="h-dvh overflow-hidden relative">
    <NuxtLink to="/" class=" items-center gap-2 mb-10 md:hidden flex absolute top-5 left-5 z-50">
      <img src="/logo.png" alt="Taskio – Task Management Software" class="h-9 w-auto dark:hidden" />
      <img src="/logoDark.png" alt="Taskio – Task Management Software" class="h-8.5 w-auto dark:block hidden" />
    </NuxtLink>
    <slot />
    <!-- <ToggleSwitch class=" absolute -top-full right-0 md:bottom-15 md:left-5" /> -->
  </div>
</template>

<script lang="ts" setup>

</script>

<style></style>