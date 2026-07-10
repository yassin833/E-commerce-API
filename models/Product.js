const mongoose = require("mongoose");
require("./Category.js");

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name field is required"],
        trim: true,
        lowercase: true,
        minLength: [3, "Name is too short"]
    },
    description: {
        type: String,
        required: [true, "Description field is required"],
        minLength: [10, "Description is too short"],
        trim: true
    },
    images: {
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
    stock: {
        type: Number,
        min: [0, "count can't be negative"],
        required: [true, "count of products available is required"],
        default: 0
    },
    inStock: {
        type: Boolean,
        required: [true, "Product's state must be marked (in stock/out of stock"],
        default: false
    }
}, {timestamps: true});

productSchema.pre("save", async function() {
    this.inStock = this.stock > 0;
});

const Product = mongoose.model("Product", productSchema);

module.exports = Product;