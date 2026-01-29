<template>
    <section class="py-24 bg-slate-50 dark:bg-slate-950">
        <div class="container max-w-4xl">

            <h2 class="text-3xl font-bold text-center text-slate-900 dark:text-white" data-aos="fade-up">
                Compare Plans
            </h2>

            <div class="mt-12 overflow-x-auto" data-aos="fade-up" data-aos-delay="100">
                <table class="w-full text-sm border border-slate-200 dark:border-slate-800">
                    <thead class="bg-slate-100 dark:bg-slate-800">
                        <tr>
                            <th class="p-4 text-left">Feature</th>
                            <th class="p-4 text-center">Free</th>
                            <th class="p-4 text-center">Pro</th>
                            <th class="p-4 text-center">Team</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
                        <tr>
                            <td class="p-4">Unlimited tasks</td>
                            <td class="text-center">✔</td>
                            <td class="text-center">✔</td>
                            <td class="text-center">✔</td>
                        </tr>
                        <tr>
                            <td class="p-4">Team collaboration</td>
                            <td class="text-center">✖</td>
                            <td class="text-center">✔</td>
                            <td class="text-center">✔</td>
                        </tr>
                        <tr>
                            <td class="p-4">Analytics & reports</td>
                            <td class="text-center">✖</td>
                            <td class="text-center">✖</td>
                            <td class="text-center">✔</td>
                        </tr>
                    </tbody>
                </table>
            </div>

        </div>
    </section>

</template>

<script lang="ts" setup>

</script>

<style></style>