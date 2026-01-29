<template>
    <section class="py-24 bg-slate-50 dark:bg-slate-950">
        <div class="container max-w-3xl">

            <h2 class="text-3xl font-bold text-center text-slate-900 dark:text-white" data-aos="fade-up">
                Send Us a Message
            </h2>

            <form class="mt-12 space-y-6" data-aos="fade-up" data-aos-delay="100">
                <div class="grid gap-6 md:grid-cols-2">
                    <input type="text" placeholder="Your name" class="w-full rounded-lg border border-slate-300 dark:border-slate-700
                 bg-white dark:bg-slate-900 px-4 py-3
                 text-slate-900 dark:text-white" required />
                    <input type="email" placeholder="Your email" class="w-full rounded-lg border border-slate-300 dark:border-slate-700
                 bg-white dark:bg-slate-900 px-4 py-3
                 text-slate-900 dark:text-white" required />
                </div>

                <input type="text" placeholder="Subject" class="w-full rounded-lg border border-slate-300 dark:border-slate-700
               bg-white dark:bg-slate-900 px-4 py-3
               text-slate-900 dark:text-white" required />

                <textarea rows="5" placeholder="Your message" class="w-full rounded-lg border border-slate-300 dark:border-slate-700
               bg-white dark:bg-slate-900 px-4 py-3
               text-slate-900 dark:text-white" required />

                <button type="submit" class="inline-flex items-center justify-center rounded-lg
               bg-indigo-600 px-6 py-3 text-white font-medium
               hover:bg-indigo-700 transition shadow">
                    Send Message
                </button>
            </form>

        </div>
    </section>

</template>

<script lang="ts" setup>

</script>

<style></style>