const express = require("express");
const router = express.Router();
const {asyncHandler} = require("../middleware/errorHandler.js");
const {checkout, getAllOrders, getOrderById, updateStatus}
= require("../controllers/orderController.js");

router.get("/", asyncHandler(getAllOrders));
router.get("/:id", asyncHandler(getOrderById));
router.post("/", asyncHandler(checkout));
router.patch("/:id/status", asyncHandler(updateStatus));

module.exports = router;