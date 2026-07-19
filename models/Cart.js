const mongoose = require("mongoose");
const { AppError } = require("../middleware/errorHandler");

const cartSchema = new mongoose.Schema({
    items: [
        {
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
        min: [0, "Price can't be negative"]
    }
    }
    ],
    totalPrice: {
        type: Number,
        min: [0, "Total price can't be negative"],
        default: 0
    }
}, {timestamps: true});

cartSchema.pre("save", function() {
    const quantityNotInteger = this.items.some(item => !Number.isInteger(item.quantity));
    if (quantityNotInteger) {
        throw new AppError("Quantity must be an integer", 400);
    }
    if (this.items.length !== 0) {
        this.totalPrice = this.items.reduce((total, item) => {
            return total + (item.price * item.quantity);
        }, 0);
        return;
    }
    this.totalPrice = 0;
});

const Cart = mongoose.model("Cart", cartSchema);
module.exports = Cart;