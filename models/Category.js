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
        trim: true
    },
    slug: {
        type: String,
        required: [true, "Category slug is required"],
        trim: true
    }
}, {timestamps: true});

categorySchema.pre("save", function() {
    const slug = this.name.replace(/ +/g, "-");
    this.slug = slug;
});

const Category = mongoose.model("Category", categorySchema);
module.exports = Category;