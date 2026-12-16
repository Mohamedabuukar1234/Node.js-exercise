
const express = require('express');

const {
  getInfobooks,
  getBooks,
  createBooks,
  updateBooks,
  deletedBooks
} = require('../controles/books');

const router = express.Router();

// GET all books
router.get('/', getBooks);

// GET single book
router.get('/:id', getInfobooks);

// POST create book
router.post('/', createBooks);

// PUT update book
router.put('/:id', updateBooks);

// DELETE book
router.delete('/:id', deletedBooks);

module.exports = router;
