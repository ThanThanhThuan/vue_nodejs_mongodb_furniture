<script setup>
// App.vue is now just a layout wrapper
</script>

<template>
  <div class="app-container">
    <!-- This component changes based on the URL -->
    <router-view />
  </div>
</template>

<style>
/* Global resets */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap');

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Inter', sans-serif;
  color: #333;
}

.app-container {
  width: 100%;
  max-width: 1440px; 
  margin: 0 auto;
}
</style>