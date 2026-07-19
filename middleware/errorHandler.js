const asyncHandler = (fn) => (req, res, next) => 
    Promise.resolve(fn(req, res, next)).catch(next);

class AppError extends Error {
    constructor(message, statusCode, data = null) {
        super(message);
        this.statusCode = statusCode;
        this.data = data;
        this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
        this.isOperational = true;//marks the error as an expected one
        Error.captureStackTrace(this, this.constructor);
    }
}

//check if the request body is empty
function requireBody(req, res, next) {
    if (!req.body || Object.keys(req.body).length === 0) {
        return next(new AppError("Request body cannot be empty", 400));
    }
    next();
}

module.exports = {asyncHandler, AppError, requireBody};