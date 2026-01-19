<script setup>
defineProps({
  products: {
    type: Array,
    required: true
  }
});
</script>

<template>
  <div class="catalog-grid">
    <div v-if="products.length === 0" class="no-results">
      <p>No products found matching your filters.</p>
    </div>
    
    <div v-else class="grid">
      <div v-for="item in products" :key="item.id" class="product-card">
         <!-- Wrap image in router-link -->
        <router-link :to="`/product/${item.id}`" class="image-wrapper">
          <div v-if="item.onSale" class="sale-badge">Sale</div>
          <img :src="item.image" :alt="item.name" />
          <div class="hover-overlay">View Details</div>
        </router-link>
        <div class="product-info">
          <router-link :to="`/product/${item.id}`" class="product-name-link">
            <span class="product-name">{{ item.name }}</span>
          </router-link>
          <div class="price-box">
            <span class="product-price">${{ item.price }}</span>
            <span class="product-type">{{ item.type }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.product-name-link {
  text-decoration: none;
  color: inherit;
}
.image-wrapper {
  display: block; /* Ensure link behaves like div */
  /* keep existing styles */
}    
.catalog-grid {
  padding: 40px 10%;
  min-height: 400px;
}

.no-results {
  text-align: center;
  color: #888;
  margin-top: 50px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 40px;
}

.product-card {
  display: flex;
  flex-direction: column;
}

.image-wrapper {
  position: relative;
  overflow: hidden;
  margin-bottom: 15px;
  background: #f4f4f4;
  height: 335px; /* Matches prototype height */
}

.image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.product-card:hover img {
  transform: scale(1.05);
}

.sale-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background-color: #d9534f;
  color: white;
  padding: 4px 12px;
  font-size: 12px;
  border-radius: 2px;
  z-index: 2;
}

.hover-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 15px;
  background: rgba(255, 255, 255, 0.9);
  text-align: center;
  transform: translateY(100%);
  transition: transform 0.3s;
  font-weight: 600;
  cursor: pointer;
}

.product-card:hover .hover-overlay {
  transform: translateY(0);
}

.product-info {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.product-name {
  font-weight: bold;
  font-size: 1.1rem;
}

.price-box {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.product-type {
  font-size: 0.85rem;
  color: #888;
}
</style>