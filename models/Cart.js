const mongoose = require("mongoose");

const cartItemSchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: [true, "products in cart are required"]
    },
    quantity: {
        type: Number,
        required: [true, "Quantity of products in cart is required"],
        min : [1, "Product quantity in cart cannot be LESS than 1"]
    },
    price: {
        type: Number,
        required: [true, "Price after changes is required"],
        min: [0, "Price can't be negative"]
    }
});

const cartSchema = new mongoose.Schema({
    items: [cartItemSchema],
    totalPrice: {
        type: Number,
        required: [true, "total price of the cart is required"],
        default: 0
    }
}, {timestamps: true});

cartSchema.pre("save", function(next) {
    cartSchema.totalPrice = cartSchema.items.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
    next();
});

const Cart = mongoose.model("Cart", cartSchema);
module.exports = Cart;