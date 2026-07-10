const Cart = require("../models/Cart.js");
const Product = require("../models/Product.js");
const {successMessage} = require("../utils/messages.js");
const {AppError} = require("../middleware/errorHandler.js");

async function addToCart(req, res, next) {
    const {product, quantity} = req.body;
    let cart = await Cart.findOne();
    if (!cart) {
        cart = new Cart();
    }
    const productToAdd = await Product.findById(product);
    if (!productToAdd) {
        return next(new AppError("Product not found", 404));
    }
    if (productToAdd.inStock) {
        const existingItem = cart.items.find(item => 
            item.product.equals(product)
        );
        //if client requests a quantity more than the available
        if (quantity > productToAdd.stock) {
            return next(new AppError("Quantity not available", 409));
        }
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.items.push({
                product: productToAdd._id,
                quantity,
                price: productToAdd.price
            });
        }
        await cart.save();
    } else {
        return next(new AppError("Product is out of stock", 409));
    }
    return successMessage(res, "Product was added to cart successfully", cart, undefined, 201);
}

async function getCart(req, res, next) {
    const cart = await Cart.findOne();
    if (!cart) {
        return next(new AppError("Cart not found", 404));
    }
    return successMessage(res, "Cart was retrieved successfully", cart, undefined, 200);
}

async function updateCart(req, res, next) {
    const {productId} = req.params;
    const {quantity} = req.body;
    const product = await Product.findById(productId);
    if (!product) {
        return next(new AppError("Product not found", 404));
    }
    const cartToUpdate = await Cart.findOne().populate("items.product", "name");
    if (!cartToUpdate) {
        return next(new AppError("No cart was found", 404));
    }
    const itemToUpdate = cartToUpdate.items.find(item => 
        item.product._id.equals(productId)
    );
    if (!itemToUpdate) {
        return next(new AppError("Item not found in cart", 404));
    }
     if (quantity > product.stock) {
        return next(new AppError("Quantity not available", 409));
    }
    if (quantity === 0) {
        cartToUpdate.items.pull(itemToUpdate._id);
        await cartToUpdate.save();
        console.log(cartToUpdate);
        return successMessage(res, "Item deleted from cart successfully", cartToUpdate, undefined, 200);
    } else {
        itemToUpdate.quantity = quantity;
    }
    await cartToUpdate.save();
    return successMessage(res, "Cart updated successfully", cartToUpdate, undefined, 200);
}

async function deleteItem(req, res, next) {
    const {productId} = req.params;
    const cart = await Cart.findOne();
    if (!cart) {
        return next(new AppError("Cart not found", 404));
    }
    const itemExists = cart.items.some(item =>
        item.product.equals(productId)
    );
    if (!itemExists) {
        return next(new AppError("Product not found", 404));
    }
    cart.items.pull({product: productId});
    await cart.save();
    return successMessage(res, "Product was deleted from cart successfully", cart, undefined, 200);
}

async function clearCart(req, res, next) {
    const cart = await Cart.findOne();
    if (!cart) {
        return next(new AppError("Cart not found", 404));
    }
    cart.items = [];
    await cart.save();
    return successMessage(res, "Cart was cleared successfully", cart, undefined, 200);
}

module.exports = {
    addToCart,
    getCart,
    updateCart,
    deleteItem,
    clearCart
}