<script setup>
import { ref } from 'vue';
import NavBar from '../components/NavBar.vue';
import SiteFooter from '../components/SiteFooter.vue';
import { useCart } from '../store/cart';
import axios from 'axios'; // Import Axios

const { items, removeFromCart, updateQuantity, clearCart, subtotal, vat, total } = useCart();
const isProcessing = ref(false);

const handleCheckout = async () => {
  if (items.length === 0) return;

  isProcessing.value = true;

  try {
    // Validate IDs before sending
    const validItems = items.map(item => {
      // Ensure we grab the MongoDB _id
      const id = item.product || item._id || item.id;
      return {
        name: item.name,
        qty: item.quantity,
        image: item.image,
        price: item.price,
        color: item.color,
        product: id 
      };
    });

    // Debug log to check IDs
    console.log("Sending Order Items:", validItems);

    const orderData = {
      orderItems: validItems,
      totalPrice: parseFloat(total.value)
    };

    const response = await axios.post('http://localhost:5000/api/orders', orderData);

    if (response.status === 201) {
      alert('Order placed successfully! Thank you for your purchase.');
      clearCart();
    }
  } catch (error) {
    console.error('Checkout failed details:', error.response?.data || error.message);
    alert(`Failed: ${error.response?.data?.error || 'Server Error'}`);
  } finally {
    isProcessing.value = false;
  }
};
</script>

<template>
  <div class="page-container">
    <NavBar />

    <div class="cart-content">
      <!-- ... Breadcrumb ... -->
      <nav class="breadcrumb">
        <router-link to="/">Home</router-link> 
        <span class="divider">/</span>
        <router-link to="/collection">Collection</router-link> 
        <span class="divider">/</span>
        <span class="current">Cart</span>
      </nav>

      <!-- Cart Header -->
      <div class="cart-header">
        <div class="header-text">
          <h1>Your cart total is ${{ total }}</h1>
          <p class="free-shipping">Free shipping and return</p>
        </div>
        <!-- Update button logic -->
        <button class="checkout-btn" @click="handleCheckout" :disabled="isProcessing">
          {{ isProcessing ? 'Processing...' : 'Check out' }}
        </button>
      </div>

      <!-- ... (Cart Items List logic remains the same) ... -->
      <div class="cart-items">
        <div v-if="items.length === 0" class="empty-cart">
          <p>Your cart is empty.</p>
          <router-link to="/collection" class="continue-link">Continue Shopping</router-link>
        </div>

        <div v-else class="items-list">
          <div v-for="(item, index) in items" :key="index" class="cart-item">
            <!-- Remove Button -->
            <button class="remove-icon" @click="removeFromCart(index)">✕</button>
            
            <div class="item-image">
              <img :src="item.image" :alt="item.name" />
            </div>

            <div class="item-details">
              <div class="name-col">
                <span class="item-name">{{ item.name }}</span>
                <span class="item-color" v-if="item.color">Color: {{ item.color }}</span>
              </div>
              <div class="qty-col">
                <div class="select-wrapper">
                  <select :value="item.quantity" @change="e => updateQuantity(index, e.target.value)">
                    <option v-for="n in 10" :key="n" :value="n">{{ n }}</option>
                  </select>
                  <span class="chevron">▼</span>
                </div>
              </div>
              <div class="price-col">${{ item.price }}</div>
              <div class="action-col">
                 <button class="remove-text-btn" @click="removeFromCart(index)">Remove</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Cart Summary Bottom -->
      <div v-if="items.length > 0" class="cart-footer">
        <div class="summary-lines">
          <div class="line"><span>Subtotal</span><span>${{ subtotal }}</span></div>
          <div class="line"><span>Shipping</span><span>Free</span></div>
          <div class="line"><span>VAT</span><span>${{ vat }}</span></div>
          <div class="line total">
            <span>Total</span>
            <div class="total-price"><span class="currency">$</span><span>{{ total }}</span></div>
          </div>
        </div>

        <div class="bottom-actions">
           <!-- Update bottom button too -->
           <button class="checkout-btn large" @click="handleCheckout" :disabled="isProcessing">
             {{ isProcessing ? 'Processing...' : 'Check out' }}
           </button>
        </div>
      </div>
    </div>

    <SiteFooter />
  </div>
</template>

<!-- Styles remain the same as previous response -->
<style scoped>
/* Paste the styles from previous CartPage response here */
.page-container { background-color: white; min-height: 100vh; }
.cart-content { max-width: 1440px; margin: 0 auto; padding: 0 5%; }
.breadcrumb { padding: 20px 0; font-size: 14px; color: #888; }
.breadcrumb a { text-decoration: none; color: #888; }
.breadcrumb .divider { margin: 0 10px; }
.breadcrumb .current { color: #333; font-weight: 500; }
.cart-header { display: flex; justify-content: space-between; align-items: flex-start; padding: 40px; border-bottom: 1px solid #eee; background-color: #f9f9f9; margin-bottom: 20px; }
.cart-header h1 { font-size: 2.2rem; margin: 0 0 10px 0; font-weight: 400; }
.free-shipping { color: #666; font-size: 1.1rem; }
.checkout-btn { background-color: #333; color: white; padding: 15px 40px; border: none; font-size: 1rem; cursor: pointer; transition: background 0.3s; }
.checkout-btn:hover { background-color: #000; }
.checkout-btn:disabled { background-color: #999; cursor: not-allowed; }
.empty-cart { padding: 60px; text-align: center; }
.continue-link { color: #333; text-decoration: underline; }
.items-list { display: flex; flex-direction: column; }
.cart-item { display: flex; padding: 30px 0; border-bottom: 1px solid #eee; position: relative; align-items: center; }
.remove-icon { position: absolute; top: 20px; left: 0; background: none; border: none; font-size: 1.2rem; color: #ccc; cursor: pointer; display: none; }
.item-image { width: 140px; height: 140px; background-color: #f4f4f4; margin-right: 40px; }
.item-image img { width: 100%; height: 100%; object-fit: cover; }
.item-details { flex: 1; display: flex; align-items: center; justify-content: space-between; }
.name-col { flex: 2; }
.item-name { display: block; font-size: 1.2rem; margin-bottom: 5px; }
.item-color { font-size: 0.9rem; color: #888; }
.qty-col { flex: 1; }
.select-wrapper { position: relative; width: 70px; }
select { width: 100%; padding: 8px; border: 1px solid #ddd; background: white; appearance: none; text-align: center; }
.chevron { position: absolute; right: 8px; top: 50%; transform: translateY(-50%); font-size: 0.6rem; pointer-events: none; }
.price-col { flex: 0.5; font-size: 1.2rem; font-weight: 500; text-align: right; }
.action-col { flex: 0.5; text-align: right; }
.remove-text-btn { background: none; border: 1px solid #ddd; padding: 8px 15px; cursor: pointer; font-size: 0.9rem; }
.remove-text-btn:hover { background: #f4f4f4; }
.cart-footer { margin-top: 40px; display: flex; flex-direction: column; align-items: flex-end; }
.summary-lines { width: 100%; max-width: 400px; }
.line { display: flex; justify-content: space-between; margin-bottom: 15px; font-size: 1.1rem; color: #555; }
.line.total { font-size: 1.5rem; font-weight: 600; color: #000; margin-top: 20px; padding-top: 20px; border-top: 1px solid #ddd; }
.bottom-actions { margin-top: 30px; }
.checkout-btn.large { width: 200px; height: 60px; font-size: 1.1rem; }
@media (max-width: 768px) { .item-details { flex-direction: column; align-items: flex-start; gap: 15px; } .cart-header { flex-direction: column; gap: 20px; } }
</style>