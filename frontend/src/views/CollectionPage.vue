<script setup>
import { ref, computed, onMounted } from 'vue';
import axios from 'axios'; // Import Axios
import NavBar from '../components/NavBar.vue';
import FilterBar from '../components/FilterBar.vue';
import CatalogGrid from '../components/CatalogGrid.vue';
import DiscoverBanner from '../components/DiscoverBanner.vue';
import SiteFooter from '../components/SiteFooter.vue';

const allProducts = ref([]); // Reactive array
const isLoading = ref(true);

// Fetch data from backend
onMounted(async () => {
  try {
    const { data } = await axios.get('http://localhost:5000/api/products');
    allProducts.value = data;
    isLoading.value = false;
  } catch (error) {
    console.error('Error fetching products:', error);
    isLoading.value = false;
  }
});

const activeFilters = ref({
  type: '',
  priceRange: '',
  onSale: false
});

const handleFilterChange = (newFilters) => {
  activeFilters.value = newFilters;
};

// Filtering Logic (Client-side filtering for speed on small datasets)
const filteredProducts = computed(() => {
  return allProducts.value.filter(product => {
    // Filter by Type
    if (activeFilters.value.type && activeFilters.value.type !== 'All') {
      if (product.type !== activeFilters.value.type) return false;
    }

    // Filter by Sale Status
    if (activeFilters.value.onSale && !product.onSale) return false;

    // Filter by Price
    if (activeFilters.value.priceRange && activeFilters.value.priceRange !== 'All') {
      const [min, max] = activeFilters.value.priceRange.split('-').map(Number);
      if (product.price < min || product.price > max) return false;
    }

    return true;
  });
});
</script>

<template>
  <div class="page-container">
    <NavBar />
    
    <header class="collection-header">
      <h1>Popular Collection</h1>
    </header>

    <FilterBar @filter-change="handleFilterChange" />
    
    <div v-if="isLoading" class="loading">Loading products...</div>
    <!-- Note: We map product._id to product.id for compatibility if needed, but MongoDB uses _id -->
    <CatalogGrid v-else :products="filteredProducts.map(p => ({...p, id: p._id}))" />
    
    <DiscoverBanner />
    
    <SiteFooter />
  </div>
</template>

<style scoped>
.page-container {
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  background-color: white;
}

.collection-header {
  padding: 60px 10% 20px;
  text-align: left;
}

.collection-header h1 {
  font-size: 3rem;
  color: #222;
  margin: 0;
}

.loading {
  padding: 50px;
  text-align: center;
  font-size: 1.2rem;
  color: #666;
}
</style>