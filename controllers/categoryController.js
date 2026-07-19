const Category = require("../models/Category.js");
const {successMessage} = require("../utils/messages.js");
const {AppError} = require("../middleware/errorHandler.js");

async function getCategories(req, res) {
    const categories = await Category.find();
    return successMessage(res, "Categories retrieved successfully", categories, undefined, 200);
}

async function getCategoryById(req, res, next) {
    const category = await Category.findById(req.params.id);
    if (!category) {
        return next(new AppError("Category not found", 404));
    }
    return successMessage(res, "Category retrieved successfully", category, undefined, 200);
}

async function createCategory(req, res, next) {
    //although unique is set to true, a db error would be thrown instead of an app error
    const existingCategory = await Category.findOne({
        name: req.body.name
    });
    if (existingCategory) {
        return next(new AppError("Category already exists", 409));
    }
    //ensures that the pre save function works
    const {name, description} = req.body;
    const slug = name.toLowerCase().trim().replace(/ +/g, "-");
    const newCategory = new Category({
        name,
        description,
        slug
    });
    await newCategory.save();
    return successMessage(res, "Category was successfully created", newCategory, undefined, 201);
}

async function updateCategory(req, res, next) {
    const id = req.params.id;
    const update = {...req.body};

    if (update.name) {
        update.slug = update.name.toLowerCase().trim().replace(/ +/g, "-");
    }
    const categoryToUpdate = await Category.findByIdAndUpdate(id, update, {
        new: true, runValidators: true
    });
    if (!categoryToUpdate) {
        return next(new AppError("Category not found", 404));
    }
    return successMessage(res, "Category updated successfully", categoryToUpdate, undefined, 200);
}

async function deleteCategory(req, res, next) {
    const id = req.params.id
    const categoryToDelete = await Category.findByIdAndDelete(id);
    if (!categoryToDelete) {
        return next(new AppError("Category not found", 404));
    }
    return successMessage(res, "Category successfully deleted", categoryToDelete, undefined, 200);
}

module.exports = {
    getCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
}