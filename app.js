const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const Book = require('./models/Book');

const app = express();
const PORT = 3000;

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/MovieProject')
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log(err));

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));

// Show all Movie
app.get('/', async (req, res) => {
  const books = await Book.find();
  res.render('index', { books });
});

// Add Movie form
app.get('/add', (req, res) => {
  res.render('add');
});

// Add Movie (POST)
app.post('/add', async (req, res) => {
  const { title, Year, description, image } = req.body;
  const newBook = new Book({ title, Year, description, image });
  await newBook.save();
  res.redirect('/');
});

// Edit Movie form
app.get('/edit/:id', async (req, res) => {
  const book = await Book.findById(req.params.id);
  res.render('edit', { book });
});

// Update Movie
app.post('/edit/:id', async (req, res) => {
  const { title, Year,  description, image } = req.body;
  await Book.findByIdAndUpdate(req.params.id, { title, Year,  description, image });
  res.redirect('/');
});

// Delete Movie
app.get('/delete/:id', async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.redirect('/');
});

app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
