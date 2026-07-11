const express = require("express");
const router = express.Router();
const {getCategories, getCategoryById, createCategory, updateCategory, deleteCategory}
= require("../controllers/categoryController.js");
const {asyncHandler, requireBody} = require("../middleware/errorHandler.js");

router.get("/", asyncHandler(getCategories));
router.get("/:id", asyncHandler(getCategoryById));
router.post("/", requireBody, asyncHandler(createCategory));
router.patch("/:id", requireBody, asyncHandler(updateCategory));
router.delete("/:id", asyncHandler(deleteCategory));

module.exports = router;