const express = require("express");
const router = express.Router();
const {addToCart, getCart, updateCart, deleteItem, clearCart} = require("../controllers/cartController.js");
const {asyncHandler, requireBody} = require("../middleware/errorHandler.js");

router.get("/", asyncHandler(getCart));
router.post("/items", requireBody, asyncHandler(addToCart));
router.patch("/items/:productId", requireBody, asyncHandler(updateCart));
router.delete("/items/:productId", asyncHandler(deleteItem));
router.delete("/", asyncHandler(clearCart));

module.exports = router;