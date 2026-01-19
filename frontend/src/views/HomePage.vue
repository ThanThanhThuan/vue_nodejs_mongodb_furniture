<script setup>
import NavBar from '../components/NavBar.vue';
import HeroBanner from '../components/HeroBanner.vue';
import Features from '../components/Features.vue';
import ProductGrid from '../components/ProductGrid.vue'; // The simple grid for home
import Testimonials from '../components/Testimonials.vue';
import SiteFooter from '../components/SiteFooter.vue';
</script>

<template>
  <div class="page-container">
    <NavBar />
    <HeroBanner />
    <Features />
    <ProductGrid /> <!-- Fixed list for homepage -->
    <Testimonials />
    <SiteFooter />
  </div>
</template>