const express = require("express");
const router = express.Router();
const {getProducts, getProductById, createProduct, updateProduct, deleteProduct}
= require("../controllers/productController.js");
const {asyncHandler, requireBody} = require("../middleware/errorHandler.js");

router.get("/", asyncHandler(getProducts));
router.get("/:id", asyncHandler(getProductById));
router.post("/", requireBody, asyncHandler(createProduct));
router.patch("/:id", requireBody, asyncHandler(updateProduct));
router.delete("/:id", asyncHandler(deleteProduct));

module.exports = router;