const Product = require("../models/Product.js");
const Category = require("../models/Category.js");
const Cart = require("../models/Cart.js");
const {successMessage} = require("../utils/messages.js");
const {AppError} = require("../middleware/errorHandler.js");

async function getProducts(req, res, next) {
    //if the query value is NaN
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.max(1, parseInt(req.query.limit, 10) || 10);
    const safeLimit = Math.min(limit, 100);
    const skip = (page - 1) * safeLimit;

    if (page < 1 || limit < 1) {
        return next(new AppError("Invalid pagination values", 400));
    }

    const {minPrice, maxPrice, inStock, category, search} = req.query;
    const filter = {};
    if (minPrice) {
        filter.price = {
            ...filter.price,
            $gte: Number(minPrice)
        }
    }
    if (maxPrice) {
        filter.price = {
            ...filter.price,
            $lte: Number(maxPrice)
        }
    }
    if (inStock) {
        filter.inStock = inStock === "true";
    }
    if (category) {
        filter.category = category;
    }
    if (search) {
        filter.$or = [
            {name: {$regex: search, $options: "i"}},
            {description: {$regex: search, $options: "i"}}
        ];
    }

    //Pagination
    //totalProducts refers to the number of documents
    const [products, totalProducts] = await Promise.all([
        Product.find(filter)
        .skip(skip)
        .limit(limit)
        .sort({createdAt: -1})
        .populate("category", "name"),
        Product.countDocuments()
    ]);
    //calculate total pages that will be sent
    const totalPages = Math.ceil(totalProducts / limit);
    return successMessage(res, "Products retrieved successfully", {
        products,
        pagination: {
            totalProducts,
            totalPages,
            currentPage: page,
            limit
        }
    }, undefined, 200)
}

async function getProductById(req, res, next) {
    const product = await Product.findById(req.params.id)
    .populate("category", "name description");
    if (!product) {
        return next(new AppError("Product not found", 404));
    }
    return successMessage(res, "Product found!", product, undefined, 200);
}

async function createProduct(req, res, next) {
    const { name, description, images, brand, category, price, stock } = req.body;
    const categoryFound = await Category.findById(category);
    if (!categoryFound) {
        return next(new AppError("Category doesn't exist", 404));
    }
    if (!Number.isInteger(stock)) {
        return next(new AppError("stock count has to be an integer", 400));
    }
    const newProduct = new Product({
        name,
        description,
        images,
        brand,
        category,
        price,
        stock,
        inStock: stock > 0
    });
    await newProduct.save();
    return successMessage(res, "Product was successfully created", newProduct, undefined, 201);
}

async function updateProduct(req, res, next) {
    const id = req.params.id;
    const update = req.body;

    const productToUpdate = await Product.findById(id);
    if (!productToUpdate) {
        return next(new AppError("Product not found", 404));
    }

    Object.assign(productToUpdate, update);
    productToUpdate.inStock = productToUpdate.stock > 0;
    await productToUpdate.save();
    return successMessage(res, "Product is updated successfully", productToUpdate, undefined, 200);
    //Using Object.assign() and save() ensures pre('save') middleware runs.
    //findByIdAndUpdate() does not trigger save middleware.
}

async function deleteProduct(req, res, next) {
    const productId = req.params.id;
    const productToDelete = await Product.findByIdAndDelete(productId);
    if (!productToDelete) {
        return next(new AppError("Product not found", 404));
    }
    //this deletes the cart items from the cart after the product had been deleted
    await Cart.updateMany(
        { "items.product": productId },
        { $pull: { items: { product: productId } } }
    );
    return successMessage(res, "Product deleted successfully", productToDelete, undefined, 200);
}

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
}