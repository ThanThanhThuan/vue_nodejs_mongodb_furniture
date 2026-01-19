const mongoose = require('mongoose');
const dotenv = require('dotenv');
// 1. Ensure path is correct
const products = require('./data/products');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();

// 2. Wrap everything in a main function
const importData = async () => {
    try {
        // 3. Connect inside the function to ensure order
        await connectDB();

        console.log('Clearing existing data...');
        // 4. This is where your error was. Product must be a Mongoose Model
        await Product.deleteMany();

        console.log('Inserting new data...');
        await Product.insertMany(products);

        console.log('Data Imported Successfully!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error}`);
        process.exit(1);
    }
};

importData();