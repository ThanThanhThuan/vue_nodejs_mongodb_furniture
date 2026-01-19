<template>
  <section class="quote-banner">
    <div class="quote-content">
      <div class="quote-image">
        <!-- Placeholder for s-Rectangle_13 -->
      </div>
      <div class="quote-text">
        <h2>Redefining Living Spaces with Furniture home</h2>
        <p class="quote">
          "They expertly turned my space into a haven of style and comfort. 
          Every design element seemed to reflect my vision..."
        </p>
        <button class="learn-btn">Learn More</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.quote-banner {
  padding: 80px 10%;
  background-color: #fff;
}

.quote-content {
  display: flex;
  gap: 50px;
  align-items: center;
}

.quote-image {
  flex: 1;
  height: 400px;
  background: #eee url('https://placehold.co/500x460') center/cover;
  border-radius: 8px;
}

.quote-text {
  flex: 1;
}

h2 {
  font-size: 2.2rem;
  margin-bottom: 20px;
}

.quote {
  font-style: italic;
  color: #555;
  margin-bottom: 30px;
  position: relative;
  padding-left: 20px;
  border-left: 3px solid #333;
}

.learn-btn {
  padding: 12px 30px;
  background: #333;
  color: white;
  border: none;
  cursor: pointer;
}
</style>