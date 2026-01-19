import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '../views/HomePage.vue';
import CollectionPage from '../views/CollectionPage.vue';
import ProductDetailPage from '../views/ProductDetailPage.vue';
import CartPage from '../views/CartPage.vue'; // Import Cart

const routes = [
    {
        path: '/',
        name: 'Home',
        component: HomePage
    },
    {
        path: '/collection',
        name: 'Collection',
        component: CollectionPage
    },
    { path: '/product/:id', name: 'ProductDetail', component: ProductDetailPage },
    { path: '/cart', name: 'Cart', component: CartPage } // Register Route
];

const router = createRouter({
    history: createWebHistory(),
    routes,
    // This ensures that when you navigate, the page scrolls back to the top
    scrollBehavior(to, from, savedPosition) {
        return { top: 0 };
    }
});

export default router;