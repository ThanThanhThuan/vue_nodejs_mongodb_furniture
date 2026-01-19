<script setup>
import { ref } from 'vue';

const isProfileOpen = ref(false);
const toggleProfile = () => isProfileOpen.value = !isProfileOpen.value;
</script>

<template>
  <nav class="navbar">
    <div class="logo">
      <h2>THAN's Furniture Home</h2>
    </div>

    <div class="nav-links">
      <!-- router-link replaces 'a' tags -->
      <router-link to="/">Home</router-link>
      <router-link to="/collection">Collection</router-link>
      <router-link to="/cart">Cart</router-link>
      <a href="#">Contact</a>
    </div>

    <div class="user-actions">
      <a href="#">Shops</a>
      <div class="profile-container" @click="toggleProfile">
        <div class="avatar-circle"></div>
        <span>Account</span>
        
        <div v-if="isProfileOpen" class="dropdown">
          <div class="dropdown-item">Profile</div>
          <div class="dropdown-item">Preferences</div>
          <div class="dropdown-line"></div>
          <div class="dropdown-item">Help & Support</div>
          <div class="dropdown-item">Log out</div>
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 40px;
  height: 90px;
  background: white;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  /* Ensure navbar stays on top if pages get long */
  position: sticky;
  top: 0;
  z-index: 1000; 
}

.nav-links a, .user-actions a, .profile-container {
  margin: 0 15px;
  text-decoration: none;
  color: #333;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.3s;
}

/* Vue Router automatically adds this class to the active link */
.nav-links a.router-link-active {
  font-weight: bold;
  color: #000;
  border-bottom: 2px solid #000; /* Optional: adds a visual indicator */
  padding-bottom: 4px;
}

.user-actions {
  display: flex;
  align-items: center;
}

.avatar-circle {
  width: 30px;
  height: 30px;
  background-color: #ddd;
  border-radius: 50%;
  display: inline-block;
  vertical-align: middle;
  margin-right: 8px;
}

.profile-container {
  position: relative;
}

.dropdown {
  position: absolute;
  top: 40px;
  right: 0;
  background: white;
  border: 1px solid #eee;
  width: 200px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  border-radius: 4px;
}

.dropdown-item {
  padding: 10px 15px;
  font-size: 14px;
}

.dropdown-item:hover {
  background-color: #f5f5f5;
}

.dropdown-line {
  height: 1px;
  background: #eee;
  margin: 5px 0;
}
</style>