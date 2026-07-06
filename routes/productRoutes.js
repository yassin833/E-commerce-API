const express = require("express");
const router = express.Router();
const {getProducts, getProductById, createProduct, updateProduct, deleteProduct}
= require("../controllers/productController.js");
const {asyncHandler} = require("../middleware/errorHandler.js");

router.get("/", asyncHandler(getProducts));
router.get("/:id", asyncHandler(getProductById));
router.post("/", asyncHandler(createProduct));
router.patch("/:id", asyncHandler(updateProduct));
router.delete("/:id", asyncHandler(deleteProduct));

module.exports = router;