<template>
  <section class="features">
    <div class="feature-text">
      <h2>What We Do</h2>
      <h3>Our Focus: Crafting Inspiring Living Spaces.</h3>
      <p>
        At Furniture home, we're dedicated to turning ordinary spaces into visual masterpieces. 
        Whether your style is contemporary, classic, or eclectic, let us expertly transform your dreams into stunning reality.
      </p>
      <button class="learn-btn">Learn More</button>
    </div>
  </section>
</template>

<style scoped>
.features {
  padding: 80px 10%;
  text-align: center;
}

.feature-text {
  max-width: 800px;
  margin: 0 auto;
}

h2 {
  color: #888;
  font-size: 14px;
  text-transform: uppercase;
  margin-bottom: 20px;
}

h3 {
  font-size: 2rem;
  margin-bottom: 20px;
}

p {
  color: #555;
  line-height: 1.6;
  margin-bottom: 30px;
}

.learn-btn {
  padding: 12px 30px;
  background: transparent;
  border: 1px solid #333;
  cursor: pointer;
  transition: all 0.3s;
}

.learn-btn:hover {
  background: #333;
  color: white;
}
</style>