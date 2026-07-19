const express = require("express");
const app = express();
const productsRouter = require("./routes/productRoutes.js");
const categoriesRouter = require("./routes/categoryRoutes.js");
const cartsRouter = require("./routes/cartRoutes.js");
const ordersRouter = require("./routes/orderRoutes.js");
const {AppError} = require("./middleware/errorHandler.js");
const {sendError} = require("./utils/messages.js");

app.use(express.json());

app.use("/api/products", productsRouter);
app.use("/api/categories", categoriesRouter);
app.use("/api/cart", cartsRouter);
app.use("/api/orders", ordersRouter);

//404 handler
app.use((req, res, next) => {
    next(new AppError("Route not found", 404));
});

//central error handler
app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal server error";
    const status = err.status || "error";
    if (err.name === "ValidationError") {
        return sendError(res, message, undefined, "fail", 400);
    }
    else if (err.name === "CastError") {
        return sendError(res, "Invalid Id format", undefined, "fail", 400);
    }
    else if (err.code === 11000) {
        return sendError(res, "Resource already exists", undefined, "fail", 409);
    }
    console.log(err.stack);
    sendError(res, message, err.data, status, statusCode);
});

module.exports = app;