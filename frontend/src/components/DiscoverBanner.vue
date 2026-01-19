<template>
  <section class="discover-banner">
    <div class="content-wrapper">
      <div class="text-side">
        <h2>Discover our new accessories collection</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed convallis nisi eu ultricies hendrerit. 
          Fusce massa ligula, suscipit sit amet porta in, consectetur ut sem.
        </p>
        <button class="learn-btn">Learn More</button>
      </div>
      <div class="image-side">
        <!-- Placeholder for s-Rectangle_7 -->
      </div>
    </div>
  </section>
</template>

<style scoped>
.discover-banner {
  padding: 80px 10%;
  background-color: #fff;
  margin-bottom: 40px;
}

.content-wrapper {
  display: flex;
  align-items: center;
  background-color: #f9f9f9; /* s-Rectangle_13 bg */
  padding: 0;
  border-radius: 8px;
  overflow: hidden;
}

.text-side {
  flex: 1;
  padding: 60px;
}

h2 {
  font-size: 2.2rem;
  margin-bottom: 20px;
  line-height: 1.2;
}

p {
  color: #666;
  line-height: 1.6;
  margin-bottom: 30px;
}

.learn-btn {
  padding: 12px 35px;
  background: transparent;
  border: 1px solid #333;
  color: #333;
  cursor: pointer;
  transition: all 0.3s;
}

.learn-btn:hover {
  background: #333;
  color: white;
}

.image-side {
  flex: 1;
  min-height: 400px;
  background-image: url('https://placehold.co/600x400/dedede/555?text=Accessories');
  background-size: cover;
  background-position: center;
}

@media (max-width: 768px) {
  .content-wrapper {
    flex-direction: column;
  }
  .image-side {
    width: 100%;
    min-height: 300px;
  }
}
</style>