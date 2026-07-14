const Book = require("../models/bookmodel");
const Create = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (error) {
    console.error(error.stack);
    res.status(500).json({ message: "Error creating book" });
  }
};

const GetAllBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (error) {
    console.error(error.stack);
    res.status(500).json({ message: "Error fetching all books" });
  }
};
const GetSingleBookById = async (req, res) => {
  try {
    const id = req.params.id;
    const book = await Book.findById(id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.status(200).json(book);
  } catch (error) {
    console.error(error.stack);
    res.status(500).json({ message: "Error fetching single book" });
  }
};
const deleteBookById = async (req, res) => {
  try {
    const id = req.params.id;
    const book = await Book.findByIdAndDelete(id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.status(200).json({ message: "Book Deleted successfully" });
  } catch (error) {
    console.error(error.stack);
    res.status(500).json({ message: "Error deleting one book" });
  }
};
const updateBookById = async (req, res) => {
  try {
    const id = req.params.id;
    const book = await Book.findByIdAndUpdate(id, req.body, { new: true });
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.status(200).json(book);
  } catch (error) {
    console.error(error.stack);
    res.status(500).json({ message: "Error updating book" });
  }
};
module.exports = {
  Create,
  GetAllBooks,
  GetSingleBookById,
  deleteBookById,
  updateBookById,
};
