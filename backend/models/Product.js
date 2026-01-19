const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    type: { type: String, required: true },
    onSale: { type: Boolean, default: false },
    description: { type: String, required: true },
    colors: [String],
    image: { type: String, required: true },
    images: [String]
});

// IMPORTANT: Make sure this line exists and uses .model()
const Product = mongoose.model('Product', productSchema);

// IMPORTANT: Make sure this uses module.exports
module.exports = Product;