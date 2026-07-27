const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    title: String,
    author: String,
    genre: String,
    price: Number,
    year: Number,
    rating: Number,
    language: { type: String, default: 'English' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Book', bookSchema);
