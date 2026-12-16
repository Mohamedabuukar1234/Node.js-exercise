
require("dotenv").config();

const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const cors = require('cors');

const bookRouter = require('./routes/books');

const app = express();

app.use(express.json());
app.use(morgan('combined'));
app.use(cors());

const PORT = process.env.PORT || 3000;

app.use('/books', bookRouter);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("😍 MongoDB Connected Successfully");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.log("🥲 Connection Error:", error.message);
  });
