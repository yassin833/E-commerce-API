require("dotenv").config();
const PORT = process.env.PORT || 3000;
const mongoose = require("mongoose");
const {connectDB} = require("./db/connectDB.js");
const app = require("./app.js");

const startServer = async () => {
    await connectDB();
    
    const server = app.listen(PORT, () => console.log("server is running"));

    async function gracefulShutdown(signal) {
        console.log(`\n${signal} received. Shutting down gracefully...`);
        server.close(async () => {
            try {
                await mongoose.connection.close();
                console.log("MongoDB connection closed.");
                process.exit(0);
            } catch (err) {
                console.error("Error during shutdown:", err);
                process.exit(1);
            }
        });
    }
    process.on("SIGINT", () => gracefulShutdown("SIGINT"));
    process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
}

startServer();