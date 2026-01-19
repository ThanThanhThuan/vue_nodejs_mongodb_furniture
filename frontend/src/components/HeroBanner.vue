<template>
  <section class="hero">
    <div class="hero-content">
      <span class="brand-sub">Furniture Home</span>
      <h1>Embrace Peaceful Oasis</h1>
      <button class="shop-btn">Shop Now <span class="arrow">↗</span></button>
    </div>
    <!-- In real app, use <img> tag here with src from assets -->
    <div class="hero-image-placeholder"></div>
  </section>
</template>

<style scoped>
.hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 60px 10%;
  background-color: #f9f9f9;
  min-height: 600px;
}

.hero-content {
  max-width: 500px;
}

.brand-sub {
  color: #666;
  text-transform: uppercase;
  letter-spacing: 1px;
}

h1 {
  font-size: 3.5rem;
  margin: 20px 0;
  line-height: 1.1;
  color: #222;
}

.shop-btn {
  padding: 15px 40px;
  background-color: #222;
  color: white;
  border: none;
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
}

.hero-image-placeholder {
  width: 50%;
  height: 500px;
  background-color: #e0e0e0;
  background-image: url('https://placehold.co/600x500/png'); /* Placeholder */
  background-size: cover;
  border-radius: 8px;
}
</style>