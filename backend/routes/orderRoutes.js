const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// The route is just '/' because it is mounted at '/api/orders' in server.js
router.post('/', async (req, res) => {
    console.log("POST request received at /api/orders"); // <--- Debug Log
    console.log("Body:", req.body); // <--- Debug Log

    const { orderItems, totalPrice } = req.body;

    if (!orderItems || orderItems.length === 0) {
        return res.status(400).json({ message: 'No order items' });
    }

    try {
        const order = new Order({
            orderItems,
            totalPrice,
            isPaid: true
        });

        const createdOrder = await order.save();
        console.log('Order saved to DB:', createdOrder._id);
        res.status(201).json(createdOrder);
    } catch (error) {
        console.error("Database Save Error:", error.message);
        res.status(500).json({ message: 'Order creation failed', error: error.message });
    }
});

module.exports = router;