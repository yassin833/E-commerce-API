require("dotenv").config({path: "../.env"});

const mongoose = require("mongoose");
const {connectDB} = require("../db/connectDB.js");

const Category = require("../models/Category.js");
const Product = require("../models/Product.js");
const Order = require("../models/Order.js");

async function seed() {
    try {
        await connectDB();

        //cleanup (required order)
        await Order.deleteMany({});
        await Product.deleteMany({});
        await Category.deleteMany({});

        //create categories
        const categories = await Category.create([
            {
                name: "Electronics",
                description: "Electronic devices and accessories",
                slug: "electronics"
            },
            {
                name: "Books",
                description: "Books from various genres",
                slug: "books"
            },
            {
                name: "Clothing",
                description: "Fashion and clothing products",
                slug: "clothing"
            }
        ]);

        //create products
        const products = await Product.create([
            {
                name: "Gaming Mouse",
                description: "High-performance gaming mouse with RGB lighting.",
                images: "gamingMouse.jpg",
                brand: "Gamer4Ever",
                category: categories[0]._id,
                price: 1500,
                stock: 25
            },
            {
                name: "Mechanical Keyboard",
                description: "Mechanical keyboard with blue switches.",
                images: "keyboard.jpg",
                brand: "KeyTech",
                category: categories[0]._id,
                price: 3200,
                stock: 15
            },
            {
                name: "Node.js Guide",
                description: "Comprehensive guide to Node.js and Express.",
                images: "nodeBook.jpg",
                brand: "TechBooks",
                category: categories[1]._id,
                price: 450,
                stock: 30
            },
            {
                name: "MongoDB Basics",
                description: "Learn MongoDB from beginner to advanced level.",
                images: "mongodbBook.jpg",
                brand: "TechBooks",
                category: categories[1]._id,
                price: 550,
                stock: 20
            },
            {
                name: "Cotton T-Shirt",
                description: "Comfortable cotton t-shirt for everyday wear.",
                images: "shirt.jpg",
                brand: "FashionWear",
                category: categories[2]._id,
                price: 300,
                stock: 40
            },
            {
                name: "Blue Jeans",
                description: "Classic blue jeans made from premium denim.",
                images: "jeans.jpg",
                brand: "DenimCo",
                category: categories[2]._id,
                price: 800,
                stock: 18
            }
        ]);

        console.log(`Successfully added ${categories.length} categories.`);
        console.log(`Successfully added ${products.length} products.`);
    } catch (err) {
        console.error("Seeding failed:");
        console.error(err);
    } finally {
        await mongoose.disconnect();
        console.log("Disconnected from MongoDB.");
    }
}

seed();