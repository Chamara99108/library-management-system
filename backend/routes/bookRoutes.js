const express = require("express");
const router = express.Router();

const Book = require("../models/Book");


// GET all books
router.get("/", async (req, res) => {
  const books = await Book.find();

  res.json(books);
});


// ADD book
router.post("/", async (req, res) => {
  const book = await Book.create(req.body);

  res.json(book);
});


// UPDATE book
router.put("/:id", async (req, res) => {
  const updatedBook = await Book.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
    }
  );

  res.json(updatedBook);
});


// DELETE book
router.delete("/:id", async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);

  res.json({
    message: "Book deleted",
  });
});

module.exports = router;