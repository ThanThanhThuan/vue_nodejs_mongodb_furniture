<template>
  <footer class="footer">
    <div class="footer-top">
      <div class="link-column">
        <h4>Company</h4>
        <a href="#">Home</a>
        <a href="#">Features</a>
        <a href="#">Pricing</a>
        <a href="#">About</a>
      </div>
      <div class="link-column">
        <h4>Resources</h4>
        <a href="#">Get Started</a>
        <a href="#">Learn</a>
        <a href="#">Case Studies</a>
      </div>
      <div class="link-column">
        <h4>Community</h4>
        <a href="#">Discord</a>
        <a href="#">Events</a>
        <a href="#">Blog</a>
      </div>
      <div class="newsletter-column">
        <h4>Subscribe to our newsletter</h4>
        <p>Monthly digest of what's new and exciting.</p>
        <div class="input-group">
          <input type="text" placeholder="Email address" />
          <button>Subscribe</button>
        </div>
      </div>
    </div>
    
    <div class="footer-bottom">
      <p>© 2026 Furniture Company, Inc. All rights reserved.</p>
      <div class="socials">
        <!-- SVG Icons placeholders -->
        <span>IG</span>
        <span>TW</span>
        <span>FB</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background-color: #f9f9f9;
  padding: 60px 10% 20px;
  border-top: 1px solid #eee;
}

.footer-top {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  margin-bottom: 50px;
}

.link-column {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

h4 {
  margin-bottom: 15px;
  font-weight: bold;
}

.link-column a {
  text-decoration: none;
  color: #666;
  font-size: 14px;
}

.newsletter-column {
  flex: 1.5;
  min-width: 300px;
}

.input-group {
  display: flex;
  gap: 10px;
  margin-top: 15px;
}

.input-group input {
  flex: 1;
  padding: 10px;
  border: 1px solid #ddd;
}

.input-group button {
  padding: 10px 20px;
  background: #333;
  color: white;
  border: none;
  cursor: pointer;
}

.footer-bottom {
  border-top: 1px solid #ddd;
  padding-top: 20px;
  display: flex;
  justify-content: space-between;
  color: #888;
  font-size: 13px;
}

.socials span {
  margin-left: 15px;
  cursor: pointer;
}
</style>