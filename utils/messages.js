const successMessage = (res, message, data = {}, status = "success", statusCode = 200) => 
    res.status(statusCode).json({status, message, data});
    //returns response

const sendError = (res, message, data = null, status, statusCode) =>
    res.status(statusCode).json({status, message, data});

module.exports = {successMessage, sendError};