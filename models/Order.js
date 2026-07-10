const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    orderNumber: {
        type: mongoose.Schema.Types.ObjectId,
        required: [true, "Order number is required"],
        unique: true,
        min: [1, "Order number cannot be less than 1"]
    },
    items: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product",
                required: [true, "products in cart are required"]
            },
            name: {
                type: String,
                required: [true, "Product name is required"]
            },
            price: {
                type: Number,
                required: [true, "Price is required"],
                min: [0, "Price cannot be negative"],
                default: 0
            },
            quantity: {
                type: Number,
                required: [true, "Quantity of product is required"],
                min: [1, "Quantity cannot be zero"]
            }
        }
    ],
    totalPrice: {
        type: Number,
        ref: "Cart",
        required: [true, "Total price is required"],
        min: [0, "Total price cannot be negative"]
    },
    status: {
        type: String,
        enum: [
            "pending",
            "processing",
            "shipped",
            "delivered",
            "cancelled"
        ],
        default: "pending"
    },
    shippingAddress: {
        type: String,
        required: [true, "Shipping address is required"],
        trim: true
    }
}, {timestamps: true});

const Order = mongoose.model("Order", orderSchema);
module.exports = Order;