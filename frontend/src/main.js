import { createApp } from 'vue'
import './style.css' // if you have global styles
import App from './App.vue'
import router from './router' // Import the router

const app = createApp(App)
app.use(router) // Tell Vue to use it
app.mount('#app')