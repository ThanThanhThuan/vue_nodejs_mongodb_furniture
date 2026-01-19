<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const products = ref([]);

onMounted(async () => {
  try {
    const { data } = await axios.get('http://localhost:5000/api/products');
    // Just take the first 4 for the homepage
    products.value = data.slice(0, 4).map(p => ({...p, id: p._id}));
  } catch (error) {
    console.error(error);
  }
});
</script>

<template>
    <!-- Use the same template as before, but with <router-link> updates if you haven't added them yet -->
  <section class="collection">
    <h2>Popular Collection</h2>
    <div class="grid">
      <div v-for="item in products" :key="item.id" class="product-card">
        <router-link :to="`/product/${item.id}`" class="image-wrapper">
          <img :src="item.image" :alt="item.name" />
          <div class="hover-overlay">Add to Cart</div>
        </router-link>
        <div class="product-info">
          <router-link :to="`/product/${item.id}`" class="product-name">{{ item.name }}</router-link>
          <span class="product-price">${{ item.price }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Keep existing styles */
.collection { padding: 60px 10%; }
h2 { font-size: 2.5rem; margin-bottom: 40px; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 30px; }
.product-card { display: flex; flex-direction: column; }
.image-wrapper { position: relative; overflow: hidden; margin-bottom: 15px; display:block; }
.image-wrapper img { width: 100%; height: auto; display: block; transition: transform 0.3s; }
.product-card:hover img { transform: scale(1.05); }
.product-info { display: flex; justify-content: space-between; font-weight: bold; font-size: 1.1rem; }
.product-name { text-decoration: none; color: inherit; }
</style>