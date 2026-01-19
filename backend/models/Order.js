const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    // Since we don't have user auth yet, we'll store orders anonymously or just the items
    orderItems: [
        {
            name: { type: String, required: true },
            qty: { type: Number, required: true },
            image: { type: String, required: true },
            price: { type: Number, required: true },
            color: { type: String },
            // Reference to the original product ID
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product',
                required: true,
            },
        },
    ],
    totalPrice: {
        type: Number,
        required: true,
        default: 0.0,
    },
    isPaid: {
        type: Boolean,
        required: true,
        default: false,
    },
    status: {
        type: String,
        default: 'Processing'
    }
}, {
    timestamps: true, // Automatically adds createdAt and updatedAt
});

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;