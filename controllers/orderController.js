const Order = require("../models/Order.js");
const Cart = require("../models/Cart.js");
const {successMessage} = require("../utils/messages.js");
const {AppError} = require("../middleware/errorHandler.js");
const mongoose = require("mongoose");

async function checkout(req, res, next) {
    const cart = await Cart.findOne().populate("items.product");
    if (!cart || cart.items.length === 0) {
        return next(new AppError("No products to checkout", 400));
    }
    console.log(JSON.stringify(cart.items, null, 2));
    const rawNotInStockList = cart.items.filter(item =>{
        if (!item.product) return true;
        //check if the quantity in stock is available before checkout
        return item.product.stock < item.quantity
    });
    if (rawNotInStockList.length !== 0) {
        const notInStockList = [];
        rawNotInStockList.forEach((item) => {
            const productName = item.product.name;
            notInStockList.push({
                name: productName
            });
        });
        return next(new AppError("Products not available", 400, notInStockList));
        }
    const order = new Order();
    for (const item of cart.items) {
        order.items.push({
            product: item.product,
            name: item.product.name,
            price: item.product.price,
            quantity: item.quantity
        });
        item.product.stock -= item.quantity;
        await item.product.save();
    }
    order.totalPrice = cart.totalPrice;
    order.orderNumber = new mongoose.Types.ObjectId();
    order.shippingAddress = req.body.shippingAddress;
    cart.items = [];
    await Promise.all([
        cart.save(),
        order.save()
    ]);
    return successMessage(res, "Checkout was successful", order, undefined, 201);
}

async function getAllOrders(req, res, next) {
    const orders = await Order.find().populate("items.product", "name price");
    //find returns an empty array not null
    if (orders.length === 0) {
        return next(new AppError("No orders found", 404));
    }
    return successMessage(res, "Orders were found", orders, undefined, 200);
}

async function getOrderById(req, res, next) {
    const orderId = req.params.id;
    const order = await Order.findById(orderId).populate("items.product", "name price");
    if (!order) {
        return next(new AppError("Order not found", 404));
    }
    return successMessage(res, "Order was found", order, undefined, 200);
}

async function updateStatus(req, res, next) {
    const orderId = req.params.id;
    const status = req.body.status;
    const order = await Order.findByIdAndUpdate(
        orderId,
        {status},
        {new: true, runValidators: true}
    );
    if (!order) {
        return next(new AppError("Order not found", 404));
    }
    return successMessage(res, "Status updated successfully", order, undefined, 200);
}

module.exports = {
    checkout,
    getAllOrders,
    getOrderById,
    updateStatus
}