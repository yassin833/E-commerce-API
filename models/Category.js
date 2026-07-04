const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Category name is required"],
        enum: ["gaming", "sports", "furniture", "kitchen"],
        trim: true
    }
}, {timestamps: true});

const Category = mongoose.model("Category", categorySchema);
mongoose.exports = Category;