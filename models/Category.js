const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Category name is required"],
        trim: true,
        lowercase: true,
        unique: [true, "Category already exists"]
    },
    description: {
        type: String,
        required: [true, "Category description is required"],
        trim: true
    },
    slug: {
        type: String,
        required: [true, "Category slug is required"],
        trim: true
    }
}, {timestamps: true});

const Category = mongoose.model("Category", categorySchema);
module.exports = Category;