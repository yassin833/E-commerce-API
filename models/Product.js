const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name field is required"],
        trim: true,
        minLength: [3, "Name is too short"]
    },
    description: {
        type: String,
        required: [true, "Description field is required"],
        minLength: [10, "Description is too short"],
        trim: true
    },
    image: {
        type: String, //path or URL
        required: [true, "Image for the product is required"],
        trim: true
    },
    brand: {
        type: String,
        minLength: [2, "Brand name is too short"],
        required: [true, "Brand name is required"],
        trim: true
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: [true, "Category is missing"]
    },
    price: {
        type: Number,
        min: [0, "Price can't be negative"],
        required: [true, "Price is required"],
        default: 0
    },
    countInStock: {
        type: Number,
        min: [0, "count can't be negative"],
        required: [true, "count of products available is required"],
        default: 0
    }
}, {timestamps: true});

const Product = mongoose.model("Product", productSchema);

module.exports = Product;