<template>
    <section class="py-24 bg-white dark:bg-slate-900">
        <div class="container grid gap-8 md:grid-cols-3">

            <!-- Free -->
            <div class="rounded-xl border border-slate-200 dark:border-slate-800
         bg-slate-50 dark:bg-slate-800 p-8" data-aos="fade-up">

                <h3 class="text-lg font-semibold text-slate-900 dark:text-white">
                    Free
                </h3>
                <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    For individuals getting started
                </p>

                <div class="mt-6 text-4xl font-bold text-slate-900 dark:text-white">
                    $0
                </div>

                <ul class="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-400">
                    <li>✔ Unlimited tasks & boards</li>
                    <li>✔ 1 workspace</li>
                    <li>✔ Basic automation</li>
                    <li>✔ Mobile & desktop access</li>
                </ul>

                <NuxtLink to="/auth/register" class="mt-8 inline-flex w-full justify-center rounded-lg
        border border-slate-300 dark:border-slate-700
        px-4 py-2 text-sm font-medium
        hover:bg-slate-100 dark:hover:bg-slate-700 transition">
                    Get Started
                </NuxtLink>
            </div>

            <!-- Pro -->
            <div class="relative rounded-xl bg-indigo-600 p-8 text-white shadow-xl scale-105" data-aos="fade-up"
                data-aos-delay="150">

                <span class="absolute -top-3 left-1/2 -translate-x-1/2
        rounded-full bg-indigo-500 px-3 py-1 text-xs">
                    Most Popular
                </span>

                <h3 class="text-lg font-semibold">Pro</h3>
                <p class="mt-2 text-sm text-indigo-100">
                    For growing teams
                </p>

                <div class="mt-6 text-4xl font-bold">
                    $3.99
                    <span class="text-sm font-normal">/user/month</span>
                </div>

                <ul class="mt-6 space-y-3 text-sm">
                    <li>✔ Unlimited workspaces</li>
                    <li>✔ Team collaboration</li>
                    <li>✔ Due dates & priorities</li>
                    <li>✔ Advanced filters & search</li>
                    <li>✔ File attachments</li>
                    <li>✔ Basic analytics</li>
                </ul>

                <NuxtLink to="/auth/register" class="mt-8 inline-flex w-full justify-center rounded-lg
        bg-white px-4 py-2 text-sm font-medium
        text-indigo-600 hover:bg-indigo-50 transition">
                    Start Free Trial
                </NuxtLink>
            </div>

            <!-- Business -->
            <div class="rounded-xl border border-slate-200 dark:border-slate-800
         bg-slate-50 dark:bg-slate-800 p-8" data-aos="fade-up" data-aos-delay="300">

                <h3 class="text-lg font-semibold text-slate-900 dark:text-white">
                    Business
                </h3>
                <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    For serious teams & organizations
                </p>

                <div class="mt-6 text-4xl font-bold text-slate-900 dark:text-white">
                    $9.99
                    <span class="text-sm font-normal">/user/month</span>
                </div>

                <ul class="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-400">
                    <li>✔ Role-based permissions</li>
                    <li>✔ Advanced automation</li>
                    <li>✔ Workflow templates</li>
                    <li>✔ Team analytics & reports</li>
                    <li>✔ Audit logs</li>
                    <li>✔ Priority support</li>
                </ul>

                <NuxtLink to="/auth/register" class="mt-8 inline-flex w-full justify-center rounded-lg
        border border-slate-300 dark:border-slate-700
        px-4 py-2 text-sm font-medium
        hover:bg-slate-100 dark:hover:bg-slate-700 transition">
                    Upgrade to Business
                </NuxtLink>
            </div>

        </div>
    </section>
</template>

<script lang="ts" setup>

</script>

<style></style>