const express = require("express");
const mongoSanitize = require("express-mongo-sanitize");
const app = express();
const productsRouter = require("./routes/productRoutes.js");
const categoriesRouter = require("./routes/categoryRoutes.js");
const {AppError} = require("./middleware/errorHandler.js");
const {sendError} = require("./utils/messages.js");

app.use(express.json());
app.use(mongoSanitize());

app.use("/api/products", productsRouter);
app.use("/api/categories", categoriesRouter);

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
    if (err.code === 11000) {
        return sendError(res, "Resource already exists", undefined, "fail", 409);
    }
    sendError(res, message, undefined, status, statusCode);
});

module.exports = app;