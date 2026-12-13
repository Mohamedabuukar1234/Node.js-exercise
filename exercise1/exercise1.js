
const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let books = [
  { id: 1, title: 'Atomic Habits', author: 'James Clear' },
  { id: 2, title: 'Deep Work', author: 'Cal Newport' }
];

// GET ALL BOOKS
app.get('/', (req, res) => {
  res.json(books);
});

// GET BOOK BY ID
app.get('/books/:id', (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));

  if (!book) {
    return res.status(404).send("Book not found");
  }

  res.json(book);
});

// POST - ADD BOOK
app.post('/books', (req, res) => {
  const userData = req.body;

  const newBooks = {
    id: books.length + 1,
    title: userData.title,
    author: userData.author
  };

  books.push(newBooks);

  res.status(201).json(newBooks);
});

// PUT - UPDATE BOOK
app.put('/books/:id', (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));

  if (!book) {
    return res.status(404).send("Book not found");
  }

  book.title = req.body.title;
  book.author = req.body.author;

  res.json(book);
});

// DELETE BOOK
app.delete('/books/:id', (req, res) => {
  const id = Number(req.params.id);

  const book = books.find(b => b.id === id);

  if (!book) {
    return res.status(404).send("Book not found");
  }

  books = books.filter(b => b.id !== id);

  res.json({ message: "Book deleted successfully" });
});

// SERVER
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});

