
const Book = require('../model/books');

// GET: All books
exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// GET: Single book
exports.getInfobooks = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).send("Book not found");
    }

    res.json(book);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// POST: Create book
exports.createBooks = async (req, res) => {
  try {
    const newBook = new Book(req.body);
    const saved = await newBook.save();

    res.status(201).json(saved);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// PUT: Update book
exports.updateBooks = async (req, res) => {
  const { id } = req.params;

  try {
    const updatedBook = await Book.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedBook) {
      return res.status(404).send("Book not found");
    }

    res.status(200).json(updatedBook);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// DELETE: Delete book
exports.deletedBooks = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedBook = await Book.findByIdAndDelete(id);

    if (!deletedBook) {
      return res.status(404).send("Book not found");
    }

    res.status(200).json({
      message: `Book ${id} deleted successfully`
    });
  } catch (err) {
    res.status(500).send(err.message);
  }
};
