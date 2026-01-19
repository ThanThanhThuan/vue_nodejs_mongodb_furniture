<script setup>
import { ref } from 'vue';

const activeTab = ref('reviews'); // Default to reviews based on prototype

const reviews = [
  { id: 1, user: 'Robert Fox', date: 'February 3, 2023', rating: 5, text: 'Absolutely captivated by the minimalist aesthetic in this decor! The clean lines, neutral tones, and thoughtfully placed elements create such a serene and inviting atmosphere.' },
  { id: 2, user: 'Kristin Watson', date: '2 days ago', rating: 5, text: 'Classy. Your unique perspective, lessons, and moments of triumph can resonate deeply with others.' },
  { id: 3, user: 'Savannah Williams', date: 'February 3, 2023', rating: 5, text: 'Wow, that vintage-inspired furniture is an absolute game-changer. The seamless blend of old-world charm with contemporary elements is pure genius.' },
  { id: 4, user: 'Kathryn Murphy', date: 'February 3, 2023', rating: 4, text: 'I can\'t help but marvel at the skillful use of the vibrant color scheme in this space. It adds an incredible amount of energy.' }
];
</script>

<template>
  <div class="product-tabs">
    <!-- Tab Headers -->
    <div class="tab-headers">
      <button 
        :class="{ active: activeTab === 'details' }" 
        @click="activeTab = 'details'">
        Details
      </button>
      <button 
        :class="{ active: activeTab === 'reviews' }" 
        @click="activeTab = 'reviews'">
        Reviews
      </button>
      <button 
        :class="{ active: activeTab === 'shipping' }" 
        @click="activeTab = 'shipping'">
        Shipping and Returns
      </button>
    </div>

    <div class="tab-content">
      
      <!-- Details Tab -->
      <div v-if="activeTab === 'details'" class="tab-pane details">
        <h3>Product Specifications</h3>
        <p>Mattis aliquam faucibus purus in massa tempor nec feugiat nisl. Justo donec enim diam vulputate ut pharetra. Tempus egestas sed sed risus. Feugiat sed lectus vestibulum mattis.</p>
        <ul>
          <li>Premium material finish</li>
          <li>Handcrafted details</li>
          <li>Eco-friendly manufacturing</li>
        </ul>
      </div>

      <!-- Reviews Tab -->
      <div v-if="activeTab === 'reviews'" class="tab-pane reviews">
        <div class="review-header">
          <h3>190 Reviews</h3>
          <div class="stars">★★★★★</div>
          <button class="write-btn">Write a review</button>
        </div>
        
        <div class="review-list">
          <div v-for="review in reviews" :key="review.id" class="review-item">
            <div class="review-meta">
              <div class="avatar"></div>
              <div class="meta-text">
                <span class="user">{{ review.user }}</span>
                <span class="date">{{ review.date }}</span>
              </div>
              <div class="review-rating">
                <span v-for="n in 5" :key="n" :class="{ filled: n <= review.rating }">★</span>
              </div>
            </div>
            <p class="review-text">{{ review.text }}</p>
            <div class="separator"></div>
          </div>
        </div>
      </div>

      <!-- Shipping Tab -->
      <div v-if="activeTab === 'shipping'" class="tab-pane shipping">
        <div class="shipping-grid">
          <div class="shipping-col">
            <h4>Shipping Costs</h4>
            <ul>
              <li>Japan – JPY 2,500</li>
              <li>Europe – EUR 10</li>
              <li>USA – USD 20</li>
              <li>United Kingdom – GBP 10</li>
            </ul>
          </div>
          <div class="shipping-col">
            <h4>Return Policy</h4>
            <p>Pharetra et ultrices neque ornare aenean euismod elementum nisi. Diam phasellus vestibulum lorem sed. Mattis molestie a iaculis at.</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
.product-tabs {
  margin-top: 60px;
}

.tab-headers {
  display: flex;
  gap: 40px;
  border-bottom: 1px solid #e5e5e5;
  margin-bottom: 40px;
}

.tab-headers button {
  background: none;
  border: none;
  padding-bottom: 15px;
  font-size: 1.1rem;
  color: #888;
  cursor: pointer;
  position: relative;
}

.tab-headers button.active {
  color: #000;
  font-weight: 600;
}

.tab-headers button.active::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: #000;
}

/* Review Styles */
.review-header {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 40px;
}

.write-btn {
  margin-left: auto;
  padding: 10px 20px;
  border: 1px solid #000;
  background: transparent;
  cursor: pointer;
}

.review-item {
  margin-bottom: 30px;
}

.review-meta {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 15px;
}

.avatar {
  width: 50px;
  height: 50px;
  background-color: #ddd;
  border-radius: 50%;
}

.meta-text {
  display: flex;
  flex-direction: column;
}

.user { font-weight: bold; }
.date { font-size: 0.85rem; color: #888; }

.review-rating {
  margin-left: auto;
  color: #ddd;
}
.review-rating .filled { color: #333; }

.review-text {
  line-height: 1.6;
  color: #555;
}

.separator {
  height: 1px;
  background-color: #eee;
  margin-top: 30px;
}

/* Shipping Styles */
.shipping-grid {
  display: flex;
  gap: 60px;
}
.shipping-col h4 { margin-bottom: 15px; font-size: 1.1rem; }
.shipping-col ul { list-style: none; padding: 0; line-height: 1.8; color: #555; }
.shipping-col p { line-height: 1.6; color: #555; max-width: 400px; }
</style>