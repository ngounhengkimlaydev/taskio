<template>
    <section class="relative overflow-hidden">
        <!-- Background gradient -->
        <div class="absolute inset-0 bg-gradient-to-br
      from-indigo-600 via-indigo-500 to-sky-400
      dark:from-indigo-900 dark:via-indigo-800 dark:to-sky-700" />

        <!-- Content -->
        <div class="relative container mx-auto px-6 py-24
      grid gap-16 lg:grid-cols-2 items-center">
            <!-- Left: Text -->
            <div class="text-white">
                <h1 class="text-4xl md:text-5xl font-bold leading-tight">
                    Task Management Software<br />
                    <span class="text-sky-200">Built for Focused Teams</span>
                </h1>

                <p class="mt-6 text-lg text-indigo-100 max-w-xl">
                    Plan tasks, track progress, and collaborate effortlessly with Taskio —
                    a simple and powerful way to get work done.
                </p>

                <div class="mt-8 flex flex-wrap gap-4">
                    <NuxtLink to="/auth/register" class="inline-flex items-center justify-center
              rounded-lg bg-white px-6 py-3
              text-indigo-700 font-medium
              shadow-lg hover:bg-indigo-50 transition">
                        Get Started — It’s Free
                    </NuxtLink>

                    <NuxtLink to="/pricing" class="inline-flex items-center justify-center
              rounded-lg border border-white/40 px-6 py-3
              text-white hover:bg-white/10 transition">
                        View Pricing
                    </NuxtLink>
                </div>

                <p class="mt-6 text-sm text-indigo-200">
                    No credit card required · Free forever plan
                </p>
            </div>

            <!-- Right: App Preview -->
            <div class="relative hidden lg:block perspective">
                <!-- Glow -->
                <div class="absolute -inset-16 bg-indigo-500/30 blur-3xl rounded-full" />

                <!-- 3D Scene -->
                <div class="relative preserve-3d">
                    <!-- Main Dashboard -->
                    <img src="/dashboard/dash-light.png" alt="Taskio dashboard" class="relative z-10 rounded-2xl shadow-2xl
      ring-1 ring-white/20
      card-3d-main dark:hidden" />
                    <img src="/dashboard/dash-dark.png" alt="Taskio dashboard" class="relative z-10 rounded-2xl shadow-2xl
      ring-1 ring-white/20
      card-3d-main dark:block hidden" />
                </div>
            </div>

        </div>
    </section>
</template>

<script lang="ts" setup>
</script>

<style scoped>
/* Perspective */
.perspective {
    perspective: 1200px;
}

.preserve-3d {
    transform-style: preserve-3d;
}

/* Main card 3D */
.card-3d-main {
    transform: rotateX(6deg) rotateY(-10deg) translateZ(0);
    transition: transform 0.7s ease;
}

.card-3d-main:hover {
    transform: rotateX(0deg) rotateY(0deg) scale(1.03);
}

/* Floating card 3D */
.card-3d-float {
    transform: rotateX(12deg) rotateY(16deg) translateZ(40px);
    transition: transform 0.7s ease;
}

.card-3d-float:hover {
    transform: rotateX(0deg) rotateY(0deg) scale(1.05);
}

/* Floating animation */
@keyframes float {

    0%,
    100% {
        transform: rotateX(12deg) rotateY(16deg) translateZ(40px) translateY(0);
    }

    50% {
        transform: rotateX(12deg) rotateY(16deg) translateZ(40px) translateY(-14px);
    }
}

.animate-float {
    animation: float 6s ease-in-out infinite;
}
</style>
