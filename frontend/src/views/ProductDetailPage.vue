<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import axios from 'axios'; // Import Axios
import NavBar from '../components/NavBar.vue';
import ProductTabs from '../components/ProductTabs.vue';
import CatalogGrid from '../components/CatalogGrid.vue';
import SiteFooter from '../components/SiteFooter.vue';
import { useCart } from '../store/cart';

const route = useRoute();
const router = useRouter();
const { addToCart } = useCart();
const productId = route.params.id;

const product = ref(null);
const relatedProducts = ref([]);
const isLoading = ref(true);

const selectedImage = ref(0);
const selectedColor = ref(''); // Will set after fetch
const quantity = ref(1);

const selectImage = (index) => {
  selectedImage.value = index;
};

const handleAddToCart = () => {
  if(!product.value) return;
  // Use _id from Mongo
  addToCart({ ...product.value, id: product.value._id }, quantity.value, selectedColor.value);
  router.push('/cart');
};

onMounted(async () => {
  try {
    // 1. Fetch current product
    const { data } = await axios.get(`http://localhost:5000/api/products/${productId}`);
    product.value = data;
    selectedColor.value = data.colors[0]; // Default color

    // 2. Fetch related products (Fetching all for simplicity, typically would filter on backend)
    const allRes = await axios.get('http://localhost:5000/api/products');
    // Filter out current product and limit to 4
    relatedProducts.value = allRes.data
      .filter(p => p._id !== productId)
      .slice(0, 4)
      .map(p => ({...p, id: p._id}));

    isLoading.value = false;
  } catch (error) {
    console.error("Error loading product", error);
    isLoading.value = false;
  }
});
</script>

<template>
  <div class="page-container">
    <NavBar />
    
    <div v-if="isLoading" class="loading-state">Loading...</div>

    <div v-else-if="product" class="product-detail-container">
      <!-- Breadcrumb -->
      <nav class="breadcrumb">
        <router-link to="/">Home</router-link> 
        <span class="divider">/</span>
        <router-link to="/collection">Collection</router-link> 
        <span class="divider">/</span>
        <span class="current">{{ product.name }}</span>
      </nav>

      <!-- Main Product Layout -->
      <div class="product-layout">
        <!-- Gallery -->
        <div class="gallery">
          <div class="thumbnails">
            <img 
              v-for="(img, index) in product.images" 
              :key="index" 
              :src="img" 
              class="thumb"
              :class="{ active: selectedImage === index }"
              @click="selectImage(index)"
            />
          </div>
          <div class="main-image">
            <!-- Fallback if images array is empty but main image exists -->
            <img :src="product.images.length ? product.images[selectedImage] : product.image" alt="Main Product" />
          </div>
        </div>

        <!-- Info -->
        <div class="info">
          <h1>{{ product.name }}</h1>
          <div class="price-rating">
            <span class="price">${{ product.price }}</span>
            <div class="rating">★★★★★ <span class="review-count">(190 reviews)</span></div>
          </div>
          
          <p class="description">{{ product.description }}</p>

          <div class="selectors">
            <!-- Color Selector -->
            <div class="selector-group">
              <label>Color</label>
              <div class="select-wrapper">
                <select v-model="selectedColor">
                  <option v-for="col in product.colors" :key="col" :value="col">{{ col }}</option>
                </select>
                <span class="chevron">▼</span>
              </div>
            </div>

            <!-- Quantity Selector -->
            <div class="selector-group">
              <label>Quantity</label>
              <div class="select-wrapper small">
                <select v-model="quantity">
                  <option v-for="n in 4" :key="n" :value="n">{{ n }}</option>
                </select>
                <span class="chevron">▼</span>
              </div>
            </div>
          </div>

          <button class="add-cart-btn" @click="handleAddToCart">Add to Cart</button>

          <div class="extra-info">
            <div class="info-item"><span class="icon">↺</span> 30 Days Return Policy</div>
            <div class="info-item"><span class="icon">💳</span> Pay in 21 days</div>
          </div>
        </div>
      </div>

      <ProductTabs />
      <div class="section-divider"></div>

      <div class="popular-section">
        <h2>Popular Collection</h2>
        <CatalogGrid :products="relatedProducts" />
      </div>
    </div>
    
    <div v-else class="error-state">Product not found.</div>

    <SiteFooter />
  </div>
</template>

<style scoped>
/* Reuse styles from previous step */
.page-container { background-color: white; }
.product-detail-container { max-width: 1440px; margin: 0 auto; padding: 0 5%; }
.loading-state, .error-state { padding: 100px; text-align: center; font-size: 1.5rem; }
.breadcrumb { padding: 20px 0; font-size: 14px; color: #888; }
.breadcrumb a { text-decoration: none; color: #888; }
.breadcrumb .divider { margin: 0 10px; }
.breadcrumb .current { color: #333; font-weight: 500; }
.product-layout { display: flex; gap: 60px; margin-top: 20px; }
.gallery { flex: 1; display: flex; gap: 20px; }
.thumbnails { display: flex; flex-direction: column; gap: 15px; }
.thumb { width: 100px; height: 100px; object-fit: cover; cursor: pointer; border: 1px solid transparent; transition: border 0.2s; }
.thumb.active { border-color: #333; }
.main-image { flex: 1; background-color: #f9f9f9; }
.main-image img { width: 100%; height: auto; display: block; }
.info { flex: 0.8; }
h1 { font-size: 2.5rem; margin: 0 0 10px 0; }
.price-rating { display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px; border-bottom: 1px solid #eee; padding-bottom: 20px; }
.price { font-size: 1.5rem; font-weight: 500; }
.rating { color: #333; }
.review-count { color: #888; font-size: 0.9rem; margin-left: 5px; }
.description { color: #666; line-height: 1.6; margin-bottom: 30px; }
.selectors { display: flex; gap: 30px; margin-bottom: 30px; }
.selector-group label { display: block; font-size: 0.9rem; margin-bottom: 8px; font-weight: 500; }
.select-wrapper { position: relative; width: 200px; }
.select-wrapper.small { width: 100px; }
select { width: 100%; padding: 10px; appearance: none; border: 1px solid #ddd; background: white; font-size: 1rem; }
.chevron { position: absolute; right: 10px; top: 50%; transform: translateY(-50%); font-size: 0.7rem; pointer-events: none; }
.add-cart-btn { width: 100%; padding: 15px; background-color: #333; color: white; border: none; font-size: 1rem; cursor: pointer; margin-bottom: 30px; transition: background 0.3s; }
.add-cart-btn:hover { background-color: #000; }
.extra-info { display: flex; gap: 30px; color: #666; font-size: 0.9rem; }
.section-divider { height: 1px; background-color: #eee; margin: 60px 0; }
.popular-section h2 { font-size: 2rem; margin-bottom: 30px; }

@media (max-width: 768px) {
  .product-layout { flex-direction: column; }
  .gallery { flex-direction: column-reverse; }
  .thumbnails { flex-direction: row; overflow-x: auto; }
}
</style>