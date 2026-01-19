<script setup>
import { ref, watch } from 'vue';

const emit = defineEmits(['filter-change']);

const filters = ref({
  type: '',
  priceRange: '',
  onSale: false
});

// Watch for changes and emit to parent
watch(filters, (newVal) => {
  emit('filter-change', newVal);
}, { deep: true });

const clearAll = () => {
  filters.value = { type: '', priceRange: '', onSale: false };
};
</script>

<template>
  <div class="filter-bar">
    <div class="dropdown-group">
      <!-- Type Select -->
      <div class="select-wrapper">
        <select v-model="filters.type">
          <option value="" disabled selected>Type</option>
          <option value="All">All</option>
          <option value="Furniture">Furniture</option>
          <option value="Accessories">Accessories</option>
          <option value="Vases">Vases</option>
        </select>
        <span class="chevron">▼</span>
      </div>

      <!-- Price Select -->
      <div class="select-wrapper">
        <select v-model="filters.priceRange">
          <option value="" disabled selected>Price</option>
          <option value="All">All</option>
          <option value="10-100">$10 - $100</option>
          <option value="101-200">$101 - $200</option>
          <option value="201-300">$201 - $300</option>
        </select>
        <span class="chevron">▼</span>
      </div>
    </div>

    <div class="action-group">
      <!-- Sale Toggle -->
      <div class="sale-toggle" @click="filters.onSale = !filters.onSale">
        <div class="toggle-track" :class="{ active: filters.onSale }">
          <div class="toggle-thumb"></div>
        </div>
        <span class="toggle-label">{{ filters.onSale ? 'Sale On' : 'Sale Off' }}</span>
      </div>

      <button class="clear-btn" @click="clearAll">Clear All</button>
    </div>
  </div>
</template>

<style scoped>
.filter-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 10%;
  background-color: #fff;
  border-bottom: 1px solid #f0f0f0;
  flex-wrap: wrap;
  gap: 20px;
}

.dropdown-group, .action-group {
  display: flex;
  align-items: center;
  gap: 20px;
}

/* Custom Select Styling */
.select-wrapper {
  position: relative;
  width: 200px;
}

select {
  width: 100%;
  padding: 12px 15px;
  appearance: none;
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-family: inherit;
  color: #333;
  cursor: pointer;
}

.chevron {
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 10px;
  color: #888;
  pointer-events: none;
}

/* Sale Toggle Switch */
.sale-toggle {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.toggle-track {
  width: 50px;
  height: 26px;
  background-color: #ddd;
  border-radius: 13px;
  position: relative;
  transition: background 0.3s;
}

.toggle-track.active {
  background-color: #333;
}

.toggle-thumb {
  width: 20px;
  height: 20px;
  background-color: white;
  border-radius: 50%;
  position: absolute;
  top: 3px;
  left: 3px;
  transition: transform 0.3s;
}

.toggle-track.active .toggle-thumb {
  transform: translateX(24px);
}

.toggle-label {
  font-size: 14px;
  font-weight: 500;
}

.clear-btn {
  background: none;
  border: none;
  text-decoration: underline;
  color: #666;
  cursor: pointer;
  font-size: 14px;
}

.clear-btn:hover {
  color: #000;
}
</style>