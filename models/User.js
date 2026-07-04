const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema({
    street: {
        type: String,
        required: [true, "Street name is required"],
        trim: true
    },
    city: {
        type: String,
        required: [true, "City name is required"],
        trim: true
    },
    zipCode: {
        type: String,
        required: [true, "Zip code is required"],
        trim: true,
        match: [/^\d{5}$/, "Invalid zip code"]
    }
})

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: [true, "First name is required"],
        trim: true
    },
    lastName: {
        type: String,
        required: [true, "Last name is required"],
        trim: true
    },
    email: {
        type: String,
        required: [true, "email is required"],
        trim: true,
        unique: true,
        match: [/^\x21-\x7E]+@[\x21-\x7E]+\.[\x21-\x7E]+$/, "Please enter a valid email address"]
        //regex
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minLength: [8, "Password must be at least 8 characters"],
        select: false //Password's never accessible to queries
    },
    isActive: {
        type: Boolean,
        default: true
    },
    address: [addressSchema]
}, {timestamps: true});

const User = mongoose.model("User", userSchema);
module.exports = {User, addressSchema};