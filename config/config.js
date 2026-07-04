const mongoose = require("mongoose");

exports.connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB successfully");
    } catch(err) {
        console.error("Failed to connect!");
        process.exit(1);
    }
}