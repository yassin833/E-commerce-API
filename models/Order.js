const mongoose = require("mongoose");
const addressSchema = require("./User").addressSchema;

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "User data is required"]
    },
    deliveryAddress: [addressSchema],
    transactionId: {
        type: String,//paying through apps like Paymob
        required: [true, "Payment intent id is required"]
    },
    paymentStatus: {
        type: String,
        enum: ["pending", "paid", "failed", "refunded"],
        default: "pending"
    },
    orderStatus: {
        type: String,
        enum: ["processing", "shipped", "delivered", "canceled"],
        default: "processing"
    },
    subTotal: {
        type: Number, //total before taxes or tips, etc...
        required: [true, "Sub total is required"],
        min: [0, "Sub total can't be negative"]
    },
    deliveryPrice: {
        type: Number,
        required: [true, "Delivery price is required"],
        min: [0, "delivery price can't be negative"],
        default: 0
    },
    totalPrice: {
        type: Number,
        required: [true, "Total price is required"],
        min: [0, "Total price can't be negative"]
    }
}, {timestamps: true});

const Order = mongoose.model("Order", orderSchema);
module.exports = Order;