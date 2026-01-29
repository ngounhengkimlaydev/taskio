<script setup>

import gsap from 'gsap';
import Lenis from '@studio-freight/lenis'
import ScrollTrigger from 'gsap/ScrollTrigger';
import Footer from '~/components/footer.vue';
import Navbar from '~/components/navbar.vue';

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis();
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000)
  })
  gsap.ticker.lagSmoothing(0)
})
</script>

<template>
  <Navbar/>
  <slot />
  <Footer />
</template>
