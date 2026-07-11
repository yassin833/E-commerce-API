const express = require("express");
const router = express.Router();
const {asyncHandler, requireBody} = require("../middleware/errorHandler.js");
const {checkout, getAllOrders, getOrderById, updateStatus}
= require("../controllers/orderController.js");

router.get("/", asyncHandler(getAllOrders));
router.get("/:id", asyncHandler(getOrderById));
router.post("/", requireBody, asyncHandler(checkout));
router.patch("/:id/status", requireBody, asyncHandler(updateStatus));

module.exports = router;