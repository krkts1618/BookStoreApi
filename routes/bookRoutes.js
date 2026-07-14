const express = require("express");
const router = express.Router();
const {
  Create,
  GetAllBooks,
  GetSingleBookById,
  deleteBookById,
  updateBookById,
} = require("../controllers/bookController");
router.post("/", Create);
router
  .get("/", GetAllBooks)
  .get("/:id", GetSingleBookById)
  .delete("/:id", deleteBookById)
  .put("/:id", updateBookById);
module.exports = router;
