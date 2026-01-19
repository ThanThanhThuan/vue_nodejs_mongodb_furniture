# Furniture Web Shop

This is a full-stack E-commerce application using Vue 3 for the frontend and Node.js/Express/MongoDB for the backend.
Many thanks to the author of the frontend template: https://www.justinmind.com/open-resource?url=/design-templates/Furniture-web-shop-template.vp

**Tech Stack**

    Frontend: Vue 3 (Composition API), Vite, Vue Router, Axios.

    Backend: Node.js, Express.js.

    Database: MongoDB (using Mongoose ODM).

    State Management: Vue Reactivity API (reactive, computed) for a lightweight Cart store.

<img width="1463" height="1090" alt="image" src="https://github.com/user-attachments/assets/177c1664-3ced-4e0d-930a-8a3364521041" />
    

**Key Features Implemented**

1. Home Page

    Hero banner and "What We Do" feature section.

    "Popular Collection" preview grid (fetches initial 4 items from the database).

    Testimonials/Quote section.

2. Collection Page

    Dynamic Catalog: Fetches all products from MongoDB via API.

    Client-side Filtering: Users can filter by Category (Furniture, Vases), Price Range, and Sale status without reloading.

    Responsive Grid: Automatically adjusts to screen size.

3. Product Detail Page

    Dynamic Routing: Loads product data based on URL ID (e.g., /product/64b...).

    Image Gallery: Interactive thumbnail selection.

    Tabs System: Switches between "Details", "Reviews", and "Shipping" information.

    Add to Cart: Selects color/quantity and updates the global cart state.

4. Shopping Cart & Checkout

    Global State: A reactive cart.js store that persists data across pages (until refresh).

    Logic: Automatically calculates Subtotal, 5% VAT, and Total Price.

    Checkout: Sends the order payload (Items + Total) to the backend API.

    Feedback: Clears cart and alerts success upon valid database insertion.

5. Backend API

    RESTful Endpoints:

        GET /api/products: Retrieve all items.

        GET /api/products/:id: Retrieve single item details.

        POST /api/orders: Validates and saves new orders to MongoDB.

    Data Seeding: A utility script (seeder.js) to populate the database with initial mock data.

    Error Handling: Logs requests and specific database errors for easier debugging.

**How to Run the Project**

1. Start Backend:

cd backend
npm run dev
- Server runs on http://localhost:5000

2. Start Frontend:

cd furniture-shop
npm run dev
- App runs on http://localhost:5173
